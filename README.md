# Farming Community Support Platform

An AI-powered agriculture platform designed to assist farmers with **plant disease detection, yield prediction, outbreak monitoring, and weather alerts**.  
The platform leverages **machine learning, computer vision (YOLO), and real-time data** to help farmers make informed decisions and improve crop productivity.

---

# Overview

The **Farming Community Support Platform** empowers the farming community by integrating modern technologies such as **Machine Learning, Computer Vision, and real-time monitoring**.

Farmers can:

- Detect plant diseases using **image upload or live camera detection**
- Predict crop yield using ML models
- Monitor disease outbreaks across regions
- Receive weather alerts and forecasts
- Visualize disease spread through an interactive map

The system becomes more accurate over time through **crowd-sourced disease reports from farmers**.

---

# Key Features

---

## Home Dashboard

The home dashboard acts as the central hub of the platform where farmers can access all tools including disease detection, yield prediction, weather alerts, and outbreak monitoring.

![Home Dashboard](docs/images/home.png)

---

## Plant Disease Detection (YOLO Live Detection)

The platform uses **YOLO (You Only Look Once)** object detection for **real-time plant disease detection**.

Farmers can:

- Upload plant leaf images
- Use **live camera detection**
- Get instant disease predictions
- See bounding boxes highlighting infected areas
- Receive confidence scores for detected diseases

Currently supported plants include:

- Tomato
- Potato
- Pepper

As more data is collected, the model will expand to support more crops.

![YOLO Detection](docs/images/yolo-live-detection.png)

---

## Yield Prediction

The system predicts crop yield using machine learning models trained on agricultural datasets.

Prediction factors include:

- Crop type
- Annual rainfall
- Fertilizer usage
- Pesticide usage
- Area of cultivation

This helps farmers estimate crop productivity and make better agricultural decisions.

---

## Real-Time Disease Outbreak Monitoring

The platform continuously monitors disease reports submitted by farmers.

Features include:

- Crowd-sourced disease reporting
- Detection of regional outbreaks
- Email alerts for farmers in affected areas
- Data aggregation for identifying disease trends

---

## Interactive Disease Outbreak Map

An interactive map visualizes **disease outbreak intensity across different states in India**.

Farmers can:

- View disease hotspots
- Track spread of plant diseases
- Identify high-risk agricultural regions

![Disease Map](docs/images/disease-map.png)

---

## Weather Alerts & Forecast

The platform integrates weather APIs to provide **real-time weather information and alerts**.

Farmers receive updates about:

- Temperature
- Rainfall
- Weather forecasts
- Extreme weather alerts

These alerts help farmers protect crops from unexpected climate conditions.

![Weather Alerts](docs/images/weather-alerts.png)

---

# Tech Stack

## Machine Learning

- **Python**
- **YOLO (Ultralytics)** – Real-time plant disease detection
- **TensorFlow** – Disease classification models
- **XGBoost** – Yield prediction models
- **FastAPI** – Serving ML models as APIs

---

## Frontend

- **React.js**
- **HTML / CSS**
- **React Router**
- **Axios**

---

## Backend

- **Node.js**
- **Express.js**
- **TypeScript**
- **JWT Authentication**
- **Magic Link Password Reset**

---

## Database

- **MongoDB**

Used for storing:

- User accounts
- Disease reports
- Crop prediction data
- Location-based outbreak information

---

## DevOps

- **Docker**

Used for containerizing:

- Backend server
- ML model services
- Frontend application

---

# Project Structure

```
devjams-project
│
├── backend
├── ml
├── my-app
├── weather-forcast-API
├── README.md
│
└── docs
    └── images
        ├── home.png
        ├── yolo-live-detection.png
        ├── yield-prediction.png
        ├── disease-map.png
        └── weather-alerts.png
```

All screenshots used in the README should be placed inside **docs/images/**.

---

# Getting Started

## Prerequisites

Make sure the following are installed:

- Docker
- Node.js
- Python 3.9+
- MongoDB

---

# Installation

## 1. Clone the Repository

```bash
git clone https://github.com/your-username/farming-platform.git

cd farming-platform
```

---

## 2️. Backend Setup

```bash
cd backend
npm install
```

---

## 3️. Frontend Setup

```bash
cd my-app
npm install
```

---

## 4️. Machine Learning Setup

```bash
cd ml
pip install -r requirements.txt
```

---

## 5️. Run with Docker

```bash
docker-compose up
```

This will start:

- Backend API
- ML model services
- Frontend application

---

# Future Improvements

Planned enhancements include:

- Support for more plant species
- Mobile application for farmers
- Satellite-based crop monitoring
- Automated pesticide and fertilizer recommendation
- Community discussion platform for farmers

---

# Contributing

Contributions are welcome!

To contribute:

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Submit a pull request
