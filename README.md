# AI-Powered Medical Image Analysis System

## 🏥 Project Overview
This project is an industry-oriented AI system designed to analyze medical images (specifically Chest X-rays) to detect diseases like Pneumonia. It serves as a comprehensive "Proof of Work" for students looking to showcase their skills in Computer Vision, Deep Learning, and Health-Tech.

Demo : [Link](https://ai.studio/apps/08edf67b-44a7-49d6-b743-ed0f60467486?fullscreenApplet=true)

### 🚀 Key Features
- **Automated Diagnosis**: Detects Pneumonia from X-ray images with high confidence.
- **Image Preprocessing**: Handles resizing, normalization, and grayscale conversion.
- **Deep Learning Architecture**: Uses a Convolutional Neural Network (CNN) optimized for medical imaging.
- **Web Integration**: Features a Flask-based API (and a React dashboard) for real-time doctor assistance.

---

## 🛠️ Tech Stack
- **Language**: Python 3.x
- **Computer Vision**: OpenCV
- **Deep Learning**: TensorFlow / Keras
- **Data Analysis**: NumPy, Pandas
- **Visualization**: Matplotlib, Seaborn
- **Deployment**: Flask (Backend), React (Frontend)

---

## 📂 Folder Structure
```
AI-Medical-Image-Analysis/
├── data/               # Dataset (Chest X-ray images)
├── notebooks/          # Jupyter Notebooks for experimentation
├── src/                # Source code for the web application
├── python_scripts/     # Core AI scripts (Preprocessing, Training, API)
├── models/             # Saved .h5 model files
├── outputs/            # Evaluation results (Graphs, Confusion Matrix)
├── README.md           # Project documentation
└── requirements.txt    # Python dependencies
```

---

## ⚙️ Installation & Setup

### 1. Clone the Repository
```bash
git clone https://github.com/your-username/AI-Medical-Image-Analysis.git
cd AI-Medical-Image-Analysis
```

### 2. Create a Virtual Environment
**Windows:**
```bash
python -m venv venv
venv\Scripts\activate
```
**Mac/Linux:**
```bash
python3 -m venv venv
source venv/bin/activate
```

### 3. Install Dependencies
```bash
pip install -r requirements.txt
```

---

## 🧠 Model Architecture
The system uses a **Convolutional Neural Network (CNN)** with the following layers:
1. **Conv2D + MaxPooling**: Extracts spatial features from the X-ray.
2. **Dropout**: Prevents overfitting by randomly deactivating neurons.
3. **Flatten**: Converts 2D features into a 1D vector.
4. **Dense (Sigmoid)**: Outputs a probability between 0 (Normal) and 1 (Pneumonia).

---

## 📊 Performance Metrics
- **Accuracy**: ~92% (on test dataset)
- **Inference Time**: < 2 seconds per image
- **Industry Relevance**: Reduces diagnostic turnaround time from hours to seconds.

---

## 🤝 Contributing
Contributions are welcome! Please open an issue or submit a pull request for any improvements.

---
*Developed for educational purposes to showcase AI implementation in Healthcare.*
