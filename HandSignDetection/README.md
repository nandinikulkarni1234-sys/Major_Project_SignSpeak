# SignSpeak

SignSpeak is a hand sign recognition project aimed at recognizing
Indian Sign Language (ISL) hand gestures and converting them into
meaningful text.

The project uses computer vision and machine learning techniques
to detect hand landmarks from images and video. The current phase
focuses on project setup, dataset collection and organization,
hand landmark extraction, preprocessing preparation, and initial
model development.

## Project Objective

The main objective of SignSpeak is to develop a system that can
recognize hand signs and convert them into meaningful text,
helping improve communication accessibility for people who use
sign language.

## Technologies Used

- Python
- OpenCV
- MediaPipe
- TensorFlow / Keras
- NumPy

## Current Progress

The project is currently in the initial development phase.

- Defined the problem statement and project objectives.
- Studied existing sign language and hand gesture recognition
  approaches.
- Set up the Python development environment.
- Implemented the initial project structure.
- Explored real-time video input using OpenCV.
- Integrated MediaPipe for hand landmark detection.
- Started collecting and organizing ISL hand sign data.
- Implemented class-wise dataset checking and organization.
- Started hand landmark extraction and preprocessing preparation.
- Studied CNN-based approaches for hand sign classification.
- Prepared the initial model development structure using
  TensorFlow / Keras.
- Created the GitHub repository for project development.

Further stages such as model training, evaluation, recognition
improvements, real-time integration and application development
will be carried out progressively.

## Project Structure

```text
SignSpeak/
│
├── app.py
├── check_classes.py
├── datacollection.py
├── ExtractLandmark....py
├── train_model.py
├── common.py
├── requirements.txt
├── README.md
└── .gitignore