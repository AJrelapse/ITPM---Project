import React, { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import "../styles/imageUpload.css";

const TomatoresultDisplay = () => {
const location = useLocation();
const canvasRef = useRef(null);
const imgRef = useRef(null);

const { image, detections } = location.state || {};

useEffect(() => {
if (!image || !detections) return;


const img = imgRef.current;
const canvas = canvasRef.current;
const ctx = canvas.getContext("2d");

img.onload = () => {
  canvas.width = img.width;
  canvas.height = img.height;

  ctx.drawImage(img, 0, 0);

  detections.forEach((det) => {
    const [x1, y1, x2, y2] = det.bbox;

    ctx.strokeStyle = "red";
    ctx.lineWidth = 3;
    ctx.strokeRect(x1, y1, x2 - x1, y2 - y1);

    ctx.fillStyle = "red";
    ctx.font = "16px Arial";
    ctx.fillText(
      `${det.class} ${(det.confidence * 100).toFixed(1)}%`,
      x1,
      y1 > 20 ? y1 - 5 : y1 + 15
    );
  });
};


}, [image, detections]);

return ( <div className="form-wrapper"> <div className="form-container"> <h1>PREDICTIONS</h1>
    <div style={{ position: "relative" }}>
      <img
        ref={imgRef}
        src={image}
        alt="result"
        style={{ display: "none" }}
      />
      <canvas ref={canvasRef} style={{ maxWidth: "100%" }} />
    </div>

    <div style={{ marginTop: 20 }}>
      {detections?.map((d, i) => (
        <div key={i}>
          • {d.class} — {(d.confidence * 100).toFixed(1)}%
        </div>
      ))}
    </div>
  </div>
</div>

);
};

export default TomatoresultDisplay;
