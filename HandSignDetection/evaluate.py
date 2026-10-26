import numpy as np
from sklearn.metrics import confusion_matrix, classification_report
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing.image import ImageDataGenerator
from tensorflow.keras.applications.mobilenet_v2 import preprocess_input

IMG_SIZE = 224
DATA_DIR = r"C:\Users\Nandini Kulkarni\PycharmProjects\HandSignDetection\Data"

datagen = ImageDataGenerator(validation_split=0.15, preprocessing_function=preprocess_input)
val_gen = datagen.flow_from_directory(
    DATA_DIR, target_size=(IMG_SIZE, IMG_SIZE), batch_size=32,
    class_mode="categorical", subset="validation", shuffle=False
)

model = load_model("keras_model.h5")
preds = model.predict(val_gen)
y_pred = np.argmax(preds, axis=1)
y_true = val_gen.classes
labels = sorted(val_gen.class_indices, key=val_gen.class_indices.get)

print(classification_report(y_true, y_pred, target_names=labels))

# Optional: raw confusion matrix, useful if you want to inspect which classes
# get confused with which (rows = true label, columns = predicted label)
cm = confusion_matrix(y_true, y_pred)
print("\nConfusion matrix shape:", cm.shape)
print("(Row = true class, Column = predicted class, in label order above)")
import pandas as pd
cm_df = pd.DataFrame(cm, index=labels, columns=labels)
# for each weak class, show what it's most often confused with
for cls in ["Z", "9", "K", "1", "5", "I"]:
    row = cm_df.loc[cls].drop(cls).sort_values(ascending=False)
    print(f"\n{cls} most confused with:\n{row.head(3)}")