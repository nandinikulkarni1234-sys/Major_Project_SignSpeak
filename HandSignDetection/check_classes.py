import os

DATA_DIR = r"C:\Users\Nandini Kulkarni\PycharmProjects\HandSignDetection\Data"

classes = sorted(os.listdir(DATA_DIR))
print("Total classes:", len(classes))
for c in classes:
    path = os.path.join(DATA_DIR, c)
    if os.path.isdir(path):
        print(c, len(os.listdir(path)))