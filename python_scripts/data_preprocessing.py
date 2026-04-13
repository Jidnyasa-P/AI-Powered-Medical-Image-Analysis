import os
import cv2
import matplotlib.pyplot as plt

# Load image
# Replace with your actual image path
image_path = "data/sample_xray.jpeg" 
image = cv2.imread(image_path, cv2.IMREAD_GRAYSCALE)

if image is not None:
    # Resize to standard format
    image_resized = cv2.resize(image, (256, 256))
    
    # Show image
    plt.imshow(image_resized, cmap='gray')
    plt.title("Preprocessed X-Ray Image (256x256)")
    plt.axis('off')
    plt.show()
else:
    print("Image not found. Please check the path.")
