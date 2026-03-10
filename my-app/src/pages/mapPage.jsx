import React from "react";
import "../styles/map.css";
import MapChart from "../components/mapIndia";
import Navbar from "../components/navbar";

function MapPage() {
  return (
    <div className="map-wrapper">

      {/* NAVBAR */}
      <div className="navbar-fixed">
        <Navbar />
      </div>
      {/* PAGE CONTENT */}
      <div className="map-content">
        <h1 className="page-title">India Disease Heatmap</h1>
        <MapChart />
      </div>

    </div>
  );
}

export default MapPage;
