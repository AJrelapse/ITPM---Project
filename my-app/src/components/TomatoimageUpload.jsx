import React, { useState } from "react";
import "../styles/imageUpload.css";
import { useNavigate } from "react-router-dom";

const UploadAndDisplayImage = () => {
  const navigate = useNavigate();

  const [selectedImage, setSelectedImage] = useState(null);
  const [loading, setLoading] = useState(false);

  const sendToBackend = async (blobOrFile) => {
    const formData = new FormData();
    formData.append("file", blobOrFile, "capture.jpg");

    try {
      setLoading(true);

      const response = await fetch("http://localhost:8000/detect", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      navigate("/tomatoresultPage", {
        state: {
          image: URL.createObjectURL(blobOrFile),
          detections: data.detections,
        },
      });
    } catch (error) {
      console.error("Error during detection:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleUpload = async () => {
    if (!selectedImage) return;
    await sendToBackend(selectedImage);
  };

  return (
    <div className="form-wrapper">
      <div className="form-container">
        <h2 style={{ textAlign: "center" }}>
          Tomato Disease Detection
        </h2>

        {/* 🔘 Mode buttons */}
        <div style={{ display: "flex", gap: 10, marginBottom: 20 }}>
          <button
            type="button"
            className="form-submit-btn"
            onClick={() => navigate("/live-tomato")}
          >
            🎥 Live Camera
          </button>
        </div>

        <form className="form">
          <div className="form-group">
            <label htmlFor="upload">Upload Image</label>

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

          <div className="form-group">
            <input
              type="file"
              id="upload"
              className="upload-input"
              onChange={(e) => setSelectedImage(e.target.files[0])}
            />
          </div>

          <button
            className="form-submit-btn"
            type="button"
            onClick={handleUpload}
            disabled={loading}
          >
            {loading ? "Detecting..." : "Submit"}
          </button>
        </form>
      </div>
    </div>
  );
};

export default UploadAndDisplayImage;