import tensorflow as tf
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras import layers, models, Input, Model
from tensorflow.keras.callbacks import EarlyStopping, ReduceLROnPlateau, ModelCheckpoint
from sklearn.utils.class_weight import compute_class_weight
import numpy as np

IMG_SIZE = 224
EMBED_DIM = 128
DEST_DIR = r"C:\Users\Nandini Kulkarni\PycharmProjects\HandSignDetection\Data"

datagen = ImageDataGenerator(
    validation_split=0.15,
    rotation_range=15,
    zoom_range=0.15,
    width_shift_range=0.1,
    height_shift_range=0.1,
    brightness_range=[0.8, 1.2],
    preprocessing_function=preprocess_input
)
train_gen = datagen.flow_from_directory(
    DEST_DIR, target_size=(IMG_SIZE, IMG_SIZE), batch_size=32,
    class_mode="categorical", subset="training", shuffle=True
)
val_gen = datagen.flow_from_directory(
    DEST_DIR, target_size=(IMG_SIZE, IMG_SIZE), batch_size=32,
    class_mode="categorical", subset="validation", shuffle=False
)

NUM_CLASSES = train_gen.num_classes
print("Classes found:", NUM_CLASSES)

labels_data = train_gen.classes
weights = compute_class_weight("balanced", classes=np.unique(labels_data), y=labels_data)
class_weight = dict(enumerate(weights))


# ============================================================
# ARCFACE LAYER
# ============================================================

class ArcFace(layers.Layer):
    def __init__(self, num_classes, margin=0.5, scale=30.0, **kwargs):
        super().__init__(**kwargs)
        self.num_classes = num_classes
        self.margin = margin
        self.scale = scale

    def build(self, input_shape):
        embed_dim = input_shape[0][-1]
        self.W = self.add_weight(
            name="arcface_weights",
            shape=(embed_dim, self.num_classes),
            initializer="glorot_uniform",
            trainable=True
        )

    def call(self, inputs):
        embeddings, labels = inputs
        # embeddings already L2-normalized upstream
        W_norm = tf.nn.l2_normalize(self.W, axis=0)
        cos_theta = tf.matmul(embeddings, W_norm)
        cos_theta = tf.clip_by_value(cos_theta, -1.0 + 1e-7, 1.0 - 1e-7)

        theta = tf.acos(cos_theta)
        target_logits = tf.cos(theta + self.margin)

        one_hot = tf.cast(labels, tf.float32)
        logits = one_hot * target_logits + (1.0 - one_hot) * cos_theta
        logits *= self.scale
        return logits


# ============================================================
# GENERATOR WRAPPER — ArcFace needs the label as a model input
# ============================================================

def arcface_wrapper(gen):
    for x, y in gen:
        yield (x, y), y


# ============================================================
# MODEL
# ============================================================

base_model = MobileNetV2(input_shape=(IMG_SIZE, IMG_SIZE, 3), include_top=False, weights="imagenet")
base_model.trainable = False

img_input = Input(shape=(IMG_SIZE, IMG_SIZE, 3))
label_input = Input(shape=(NUM_CLASSES,))

x = base_model(img_input)
x = layers.GlobalAveragePooling2D()(x)
x = layers.Dense(256, activation="relu")(x)
x = layers.Dropout(0.4)(x)
x = layers.Dense(EMBED_DIM)(x)
embedding = layers.Lambda(lambda e: tf.math.l2_normalize(e, axis=1), name="embedding")(x)

arcface_logits = ArcFace(NUM_CLASSES)([embedding, label_input])
output = layers.Softmax()(arcface_logits)

model = Model(inputs=[img_input, label_input], outputs=output)

# Separate embedding-only model — THIS is what you save for inference
embedding_model = Model(inputs=img_input, outputs=embedding)

model.compile(optimizer=tf.keras.optimizers.Adam(1e-3),
              loss="categorical_crossentropy", metrics=["accuracy"])

callbacks = [
    EarlyStopping(patience=5, restore_best_weights=True, monitor="val_accuracy"),
    ReduceLROnPlateau(factor=0.3, patience=3, monitor="val_loss"),
    ModelCheckpoint("best_stage1.h5", save_best_only=True, monitor="val_accuracy",
                     save_weights_only=True)
]

print("=== STAGE 1: training head ===")
model.fit(
    arcface_wrapper(train_gen),
    steps_per_epoch=len(train_gen),
    validation_data=arcface_wrapper(val_gen),
    validation_steps=len(val_gen),
    epochs=20,
    callbacks=callbacks,
    class_weight=class_weight
)

print("=== STAGE 2: fine-tuning ===")
base_model.trainable = True
for layer in base_model.layers[:-30]:
    layer.trainable = False

model.compile(optimizer=tf.keras.optimizers.Adam(1e-5),
              loss="categorical_crossentropy", metrics=["accuracy"])
callbacks[2] = ModelCheckpoint("best_stage2.h5", save_best_only=True, monitor="val_accuracy",
                                save_weights_only=True)

model.fit(
    arcface_wrapper(train_gen),
    steps_per_epoch=len(train_gen),
    validation_data=arcface_wrapper(val_gen),
    validation_steps=len(val_gen),
    epochs=15,
    callbacks=callbacks,
    class_weight=class_weight
)

# Save ONLY the embedding model — this is what your Streamlit app loads
embedding_model.save("keras_model.h5")

labels = sorted(train_gen.class_indices, key=train_gen.class_indices.get)
with open("labels.txt", "w") as f:
    for i, label in enumerate(labels):
        f.write(f"{i} {label}\n")

print("DONE. Saved embedding model (keras_model.h5) and labels.txt")


# ============================================================
# BUILD PROTOTYPES — one averaged embedding vector per class
# ============================================================

print("=== Building class prototypes ===")

proto_gen = datagen.flow_from_directory(
    DEST_DIR, target_size=(IMG_SIZE, IMG_SIZE), batch_size=32,
    class_mode="categorical", subset="training", shuffle=False
)

all_embeddings = []
all_labels = []

for i in range(len(proto_gen)):
    x_batch, y_batch = proto_gen[i]
    emb_batch = embedding_model.predict(x_batch, verbose=0)
    all_embeddings.append(emb_batch)
    all_labels.append(np.argmax(y_batch, axis=1))

all_embeddings = np.concatenate(all_embeddings, axis=0)
all_labels = np.concatenate(all_labels, axis=0)

prototypes = np.zeros((NUM_CLASSES, EMBED_DIM))
for c in range(NUM_CLASSES):
    class_embeds = all_embeddings[all_labels == c]
    proto = class_embeds.mean(axis=0)
    proto = proto / np.linalg.norm(proto)  # re-normalize after averaging
    prototypes[c] = proto

np.save("prototypes.npy", prototypes)
print("Saved prototypes.npy with shape", prototypes.shape)