import React from "react";
import "../styles/imageUpload.css";

const PotatoresultDisplay = ({ result }) => {
  if (!result) {
    return <h2>No prediction data received.</h2>;
  }

  return (
    <div className="form-wrapper">
      <div className="form-container">
        <form className="form">

          <div className="form-group">
            <h1>PREDICTIONS</h1>
          </div>

          <div className="form-group">
            <h3>
              The potato plant has <b>{result.class}</b>
            </h3>

            <p>
              Confidence:{" "}
              <b>{(result.confidence * 100).toFixed(2)}%</b>
            </p>
          </div>

        </form>
      </div>
    </div>
  );
};

export default PotatoresultDisplay;
