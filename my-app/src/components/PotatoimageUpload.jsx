import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/imageUpload.css";

// Functional component
const UploadAndDisplayImage = () => {
  const navigate = useNavigate();

  // State for selected image
  const [selectedImage, setSelectedImage] = useState(null);

  // Upload function
  const uploadImage = async () => {
    if (!selectedImage) {
      alert("Please select an image first!");
      return;
    }

    const formData = new FormData();
    formData.append("file", selectedImage);

    try {
      const response = await fetch(
        "http://localhost:3001/api/v1/disease/potato",
        {
          method: "POST",
          body: formData,
        }
      );

      if (!response.ok) {
        throw new Error(`HTTP error! status: ${response.status}`);
      }

      const data = await response.json();
      console.log("Upload successful:", data);

      return data;

    } catch (error) {
      console.error("Error during file upload:", error);
      alert("Upload failed. Check backend/ML server.");
    }
  };

  // Submit handler
  const handleSubmit = async (e) => {
    e.preventDefault();

    const data = await uploadImage();

    if (data) {
      navigate("/potatoresultPage", {
        state: { result: data },
      });
    }
  };

  return (
    <div className="form-wrapper">
      <div className="form-container">
        <form className="form">

          {/* Title */}
          <div className="form-group">
            <label htmlFor="upload">Upload Image</label>

            {/* Preview */}
            {selectedImage && (
              <div className="image-preview">
                <img
                  alt="preview"
                  width={"250px"}
                  src={URL.createObjectURL(selectedImage)}
                />
                <br />

                <button
                  type="button"
                  className="remove-btn"
                  onClick={() => setSelectedImage(null)}
                >
                  Remove
                </button>
              </div>
            )}
          </div>

          {/* File Input */}
          <div className="form-group">
            <input
              type="file"
              id="upload"
              className="upload-input"
              accept="image/*"
              onChange={(event) => {
                const file = event.target.files[0];
                console.log(file);
                setSelectedImage(file);
              }}
            />
          </div>

          {/* Submit Button */}
          <button
            className="form-submit-btn"
            type="submit"
            onClick={handleSubmit}
          >
            Submit
          </button>

        </form>
      </div>
    </div>
  );
};

export default UploadAndDisplayImage;
