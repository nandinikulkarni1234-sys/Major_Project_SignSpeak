import tensorflow as tf
from tensorflow.keras.applications import MobileNetV2
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras import layers, models
from tensorflow.keras.callbacks import EarlyStopping, ReduceLROnPlateau, ModelCheckpoint
from sklearn.utils.class_weight import compute_class_weight
import numpy as np
IMG_SIZE = 224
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
base_model = MobileNetV2(input_shape=(IMG_SIZE, IMG_SIZE, 3), include_top=False, weights="imagenet")
base_model.trainable = False
model = models.Sequential([
    base_model,
    layers.GlobalAveragePooling2D(),
    layers.Dense(256, activation="relu"),
    layers.Dropout(0.4),
    layers.Dense(NUM_CLASSES, activation="softmax")
])
model.compile(optimizer=tf.keras.optimizers.Adam(1e-3),
              loss="categorical_crossentropy", metrics=["accuracy"])
callbacks = [
    EarlyStopping(patience=5, restore_best_weights=True, monitor="val_accuracy"),
    ReduceLROnPlateau(factor=0.3, patience=3, monitor="val_loss"),
    ModelCheckpoint("best_stage1.h5", save_best_only=True, monitor="val_accuracy")
]
print("=== STAGE 1: training head ===")
model.fit(train_gen, validation_data=val_gen, epochs=20, callbacks=callbacks, class_weight=class_weight)
print("=== STAGE 2: fine-tuning ===")
base_model.trainable = True
for layer in base_model.layers[:-30]:
    layer.trainable = False
model.compile(optimizer=tf.keras.optimizers.Adam(1e-5),
              loss="categorical_crossentropy", metrics=["accuracy"])
callbacks[2] = ModelCheckpoint("best_stage2.h5", save_best_only=True, monitor="val_accuracy")
model.fit(train_gen, validation_data=val_gen, epochs=15, callbacks=callbacks, class_weight=class_weight)
model.save("keras_model.h5")
labels = sorted(train_gen.class_indices, key=train_gen.class_indices.get)
with open("labels.txt", "w") as f:
    for i, label in enumerate(labels):
        f.write(f"{i} {label}\n")
print("DONE. Saved keras_model.h5 and labels.txt")
