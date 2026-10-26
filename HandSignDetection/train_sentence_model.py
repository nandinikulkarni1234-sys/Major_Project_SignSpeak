import os
import glob
import json
import numpy as np

from sklearn.model_selection import train_test_split
from sklearn.preprocessing import LabelEncoder
from sklearn.metrics import classification_report, confusion_matrix

import tensorflow as tf
from tensorflow.keras.models import Sequential
from tensorflow.keras.layers import LSTM, Dense, Dropout, Masking
from tensorflow.keras.callbacks import EarlyStopping, ModelCheckpoint, ReduceLROnPlateau
from tensorflow.keras.optimizers import Adam

# ==========================
# CONFIGURATION
# ==========================

DATA_DIR = "SentenceLandmarks"
MODEL_DIR = "SentenceModel"

SEQUENCE_LENGTH = 30
FEATURES = 126

os.makedirs(MODEL_DIR, exist_ok=True)

np.random.seed(42)
tf.random.set_seed(42)

# ==========================
# LOAD DATA
# ==========================

X = []
labels = []

class_names = sorted([
    folder for folder in os.listdir(DATA_DIR)
    if os.path.isdir(os.path.join(DATA_DIR, folder))
])

print("\nClasses found:")
for c in class_names:
    print(" -", c)

print("\nLoading landmark sequences...\n")

for class_name in class_names:
    class_path = os.path.join(DATA_DIR, class_name)
    files = glob.glob(os.path.join(class_path, "*.npy"))
    print(f"{class_name}: {len(files)} samples")

    for file in files:
        sequence = np.load(file)
        if sequence.shape != (SEQUENCE_LENGTH, FEATURES):
            print(f"Skipping {file} because shape is {sequence.shape}")
            continue
        X.append(sequence)
        labels.append(class_name)

X = np.array(X, dtype=np.float32)

print("\nDataset shape:", X.shape)
print("Number of labels:", len(labels))

# ==========================
# ENCODE LABELS
# ==========================

encoder = LabelEncoder()
y = encoder.fit_transform(labels)
class_names = encoder.classes_.tolist()

print("\nEncoded classes:")
for i, name in enumerate(class_names):
    print(i, "=", name)

# ==========================
# TRAIN / TEST SPLIT
# ==========================

X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.20, random_state=42, stratify=y
)

np.save(os.path.join(MODEL_DIR, "X_test.npy"), X_test)
np.save(os.path.join(MODEL_DIR, "y_test.npy"), y_test)

print("\nTraining samples:", len(X_train))
print("Testing samples :", len(X_test))

# ==========================
# BUILD LSTM MODEL
# ==========================

model = Sequential([
    Masking(mask_value=0.0, input_shape=(SEQUENCE_LENGTH, FEATURES)),  # ignore zero-padded frames
    LSTM(128, return_sequences=True),
    Dropout(0.3),
    LSTM(64),
    Dropout(0.3),
    Dense(64, activation="relu"),
    Dropout(0.3),
    Dense(len(class_names), activation="softmax")
])

model.compile(
    optimizer=Adam(learning_rate=0.001),
    loss="sparse_categorical_crossentropy",
    metrics=["accuracy"]
)

model.summary()

# ==========================
# CALLBACKS
# ==========================

model_path = os.path.join(MODEL_DIR, "sentence_lstm_model.keras")

callbacks = [
    EarlyStopping(monitor="val_loss", patience=8, restore_best_weights=True),
    ModelCheckpoint(model_path, monitor="val_accuracy", save_best_only=True),
    ReduceLROnPlateau(monitor="val_loss", factor=0.5, patience=3, min_lr=0.00001)
]

# ==========================
# TRAIN
# ==========================

print("\nStarting training...\n")

history = model.fit(
    X_train, y_train,
    validation_split=0.20,
    epochs=50,
    batch_size=8,
    callbacks=callbacks,
    shuffle=True
)

# ==========================
# TEST
# ==========================

print("\nEvaluating on TEST data...\n")
test_loss, test_accuracy = model.evaluate(X_test, y_test, verbose=1)

print("\n==============================")
print("FINAL TEST RESULTS")
print("==============================")
print("Test Loss     :", test_loss)
print("Test Accuracy :", test_accuracy)

predictions = model.predict(X_test)
y_pred = np.argmax(predictions, axis=1)

print("\nClassification Report:\n")
report = classification_report(y_test, y_pred, target_names=class_names)
print(report)

cm = confusion_matrix(y_test, y_pred)
print("\nConfusion Matrix:")
print(cm)

# ==========================
# SAVE CLASS NAMES
# ==========================

class_file = os.path.join(MODEL_DIR, "class_names.json")
with open(class_file, "w") as f:
    json.dump(class_names, f, indent=4)

# ==========================
# SAVE RESULTS
# ==========================

result_file = os.path.join(MODEL_DIR, "test_results.txt")
with open(result_file, "w") as f:
    f.write("Sentence Landmark LSTM Results\n")
    f.write("===============================\n\n")
    f.write(f"Classes: {class_names}\n")
    f.write(f"Total samples: {len(X)}\n")
    f.write(f"Training samples: {len(X_train)}\n")
    f.write(f"Testing samples: {len(X_test)}\n\n")
    f.write(f"Test Loss: {test_loss}\n")
    f.write(f"Test Accuracy: {test_accuracy}\n\n")
    f.write("Classification Report:\n")
    f.write(report)
    f.write("\n\nConfusion Matrix:\n")
    f.write(str(cm))

print("\nTraining completed!")
print("\nModel saved at:", model_path)
print("Class names saved at:", class_file)
print("Results saved at:", result_file)