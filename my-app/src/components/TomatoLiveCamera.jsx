import React, { useRef, useState, useEffect } from "react";
import Webcam from "react-webcam";
import "../styles/imageUpload.css";

const TomatoLiveCamera = () => {
  const webcamRef = useRef(null);
  const canvasRef = useRef(null);

  const [running, setRunning] = useState(false);
  const [selectedDisease, setSelectedDisease] = useState("all");

  const diseaseList = [
    { id: 0, name: "Tomato Early blight leaf" },
    { id: 1, name: "Tomato Septoria leaf spot" },
    { id: 2, name: "Tomato leaf" },
    { id: 3, name: "Tomato leaf bacterial spot" },
    { id: 4, name: "Tomato leaf late blight" },
    { id: 5, name: "Tomato leaf mosaic virus" },
    { id: 6, name: "Tomato leaf yellow virus" },
    { id: 7, name: "Tomato mold leaf" },
  ];

  const sendFrame = async (blob) => {
    const formData = new FormData();
    formData.append("file", blob);

    try {
      const response = await fetch("http://localhost:8000/detect", {
        method: "POST",
        body: formData,
      });

      const data = await response.json();

      // Filter here before drawing
      let detections = data.detections;

      if (selectedDisease !== "all") {
        detections = detections.filter(
          (det) => det.class_id === Number(selectedDisease)
        );
      }

      drawBoxes(detections);
    } catch (err) {
      console.error("Detection error:", err);
    }
  };

  useEffect(() => {
    if (!running) return;

    const interval = setInterval(async () => {
      if (!webcamRef.current) return;

      const screenshot = webcamRef.current.getScreenshot();
      if (!screenshot) return;

      const res = await fetch(screenshot);
      const blob = await res.blob();

      sendFrame(blob);
    }, 700);

    return () => clearInterval(interval);
  }, [running, selectedDisease]);

  const drawBoxes = (detections) => {
    const canvas = canvasRef.current;
    const video = webcamRef.current?.video;

    if (!canvas || !video) return;
    if (video.readyState !== 4) return;

    const ctx = canvas.getContext("2d");

    const videoWidth = video.videoWidth;
    const videoHeight = video.videoHeight;

    canvas.width = videoWidth;
    canvas.height = videoHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    detections.forEach((det) => {
      const [x1, y1, x2, y2] = det.bbox;

      ctx.strokeStyle = "#00ff88";
      ctx.lineWidth = 3;
      ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);

      ctx.fillStyle = "#00ff88";
      ctx.font = "18px Arial";

      ctx.fillText(
        `${det.class} ${(det.confidence * 100).toFixed(1)}%`,
        x1,
        y1 > 20 ? y1 - 6 : y1 + 20
      );
    });
  };

  return (
    <div className="form-wrapper">
      <div
        className="form-container"
        style={{ width: "900px", maxWidth: "95vw" }}
      >
        <h1 style={{ textAlign: "center" }}>Live Tomato Detection</h1>

        {/* Dropdown */}
        <div style={{ marginBottom: 20, textAlign: "center" }}>
          <select
            value={selectedDisease}
            onChange={(e) => setSelectedDisease(e.target.value)}
            style={{
              padding: "10px",
              borderRadius: "8px",
              fontSize: "16px",
            }}
          >
            <option value="all">Show All Diseases</option>

            {diseaseList.map((disease) => (
              <option key={disease.id} value={disease.id}>
                {disease.name}
              </option>
            ))}
          </select>
        </div>

        <div style={{ position: "relative" }}>
          <Webcam
            ref={webcamRef}
            screenshotFormat="image/jpeg"
            videoConstraints={{ facingMode: "environment" }}
            style={{
              width: "100%",
              borderRadius: "12px",
            }}
          />

          <canvas
            ref={canvasRef}
            style={{
              position: "absolute",
              left: 0,
              top: 0,
              width: "100%",
              height: "100%",
              pointerEvents: "none",
            }}
          />
        </div>

        <div style={{ marginTop: 20, textAlign: "center" }}>
          {!running ? (
            <button
              className="form-submit-btn"
              onClick={() => setRunning(true)}
            >
              ▶ Start Live Detection
            </button>
          ) : (
            <button
              className="form-submit-btn"
              onClick={() => setRunning(false)}
              style={{ background: "#ff4b4b" }}
            >
              ⏹ Stop
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default TomatoLiveCamera;