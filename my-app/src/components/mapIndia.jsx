import React, { useState } from "react";
import DatamapsIndia from "react-datamaps-india";
import "../styles/map.css";
import MyFormComponent from "./mapForm";

const MapChart = () => {
  const [regionData, setRegionData] = useState({});

  const handleFormData = (data) => {
    const { state, acres } = data;

    setRegionData((prev) => ({
      ...prev,
      [state]: {
        value: prev[state]
          ? prev[state].value + acres
          : acres,
      },
    }));
  };

  return (
    <div className="map-page">

      <div className="map-dashboard">

        {/* FORM */}
        <div className="map-form-card">
          <h2>Disease Outbreak Entry</h2>
          <MyFormComponent onSubmitData={handleFormData} />
        </div>

        {/* MAP */}
        <div className="map-visual-card">
          <div className="map-inner">

            <DatamapsIndia
  regionData={regionData}

  hoverComponent={({ value, region }) => {
    return (
      <div
        style={{
          background: "linear-gradient(135deg,#1b5e20,#43a047)",
          color: "white",
          padding: "8px 12px",
          borderRadius: "8px",
          fontSize: "13px",
          boxShadow: "0 6px 18px rgba(0,0,0,0.25)",
          whiteSpace: "nowrap"
        }}
      >
        <strong>{region}</strong><br />
        {value?.value || 0} Acres Affected
      </div>
    );
  }}

  mapLayout={{
    legendTitle: "Affected Acres",
    startColor: "#FFE0B2",
    endColor: "#E65100",
    noDataColor: "#f5f5f5",
    borderColor: "#8D8D8D",
    hoverBorderColor: "#000",
    hoverColor: "#4CAF50",
    height: 500,
  }}
/>


          </div>
        </div>

      </div>
    </div>
  );
};

export default MapChart;
