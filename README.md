# ☁️ CloudWeatherOps

A Cloud-Native Weather Application built with **React**, **Tailwind CSS**, **Docker**, **GitHub Actions**, and **Kubernetes**. The application provides real-time weather information using the WeatherAPI and demonstrates modern Cloud & DevOps practices.

---

## 📌 Project Overview

CloudWeatherOps is a weather dashboard that allows users to search for weather information from anywhere in the world. The project is containerized with Docker, automated using GitHub Actions, and deployed locally on Kubernetes using Minikube.

---

## ✨ Features

- 🌍 Search weather by city
- 📍 Get weather using current location
- 🔍 Autocomplete city search
- 🌙 Light/Dark mode
- 🌡️ Real-time weather information
- 💧 Humidity
- 💨 Wind Speed
- 🌡️ Feels Like Temperature
- ☁️ Cloud Percentage
- 📊 Pressure
- 👁️ Visibility
- ☀️ UV Index
- 🧭 Wind Direction
- 📱 Responsive UI

---

## 🛠️ Tech Stack

### Frontend
- React
- Vite
- Tailwind CSS
- Axios

### API
- WeatherAPI

### DevOps
- Docker
- Docker Compose
- Git
- GitHub
- GitHub Actions (CI)
- Kubernetes (Minikube)

---

## 📂 Project Structure

```
cloud-weather-ops/
│
├── public/
├── src/
│   ├── components/
│   ├── context/
│   ├── pages/
│   ├── services/
│   └── assets/
│
├── kubernetes/
│   ├── deployment.yaml
│   └── service.yaml
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── Dockerfile
├── docker-compose.yml
├── package.json
├── vite.config.js
└── README.md
```

---

## 🚀 Installation

### Clone Repository

```bash
git clone https://github.com/TandelVishwa/CloudWeatherOps.git
```

```bash
cd CloudWeatherOps
```

---

### Install Dependencies

```bash
npm install
```

---

### Create Environment File

Create a `.env` file.

```env
VITE_WEATHER_API_KEY=YOUR_API_KEY
```

---

### Run Locally

```bash
npm run dev
```

---

## 🐳 Docker

### Build Image

```bash
docker build -t cloudweatherops .
```

### Run Container

```bash
docker run -d -p 8080:80 cloudweatherops
```

---

## 🐳 Docker Compose

Start

```bash
docker compose up -d
```

Stop

```bash
docker compose down
```

---

## ☸️ Kubernetes

Start Minikube

```bash
minikube start --driver=docker
```

Load Docker Image

```bash
minikube image load cloudweatherops:latest
```

Deploy

```bash
kubectl apply -f kubernetes/deployment.yaml
```

```bash
kubectl apply -f kubernetes/service.yaml
```

Check Pods

```bash
kubectl get pods
```

Open Application

```bash
minikube service cloudweatherops-service
```

---

## ⚙️ GitHub Actions (CI)

Every push to the **main** branch automatically:

- Installs dependencies
- Builds the React application
- Builds the Docker image

Workflow file:

```
.github/workflows/ci.yml
```

---

## 📸 Screenshots

Add screenshots here.

Example:

```
assets/screenshots/home.png

assets/screenshots/search.png

assets/screenshots/kubernetes.png
```

---

## 📈 Future Improvements

- AWS S3 Deployment
- AWS CloudFront
- Automatic AWS Deployment using GitHub Actions
- Weather Forecast
- Favorite Cities
- Progressive Web App (PWA)

---

## 👨‍💻 Author

**Tandel Vishwa**

GitHub:
https://github.com/TandelVishwa

LinkedIn:
(Add your LinkedIn URL here)

---

## 📜 License

This project is licensed under the MIT License.

---

## ⭐ Project Version

**Current Version:** `v1.0.0`

---

## 🙏 Acknowledgements

- WeatherAPI
- React
- Tailwind CSS
- Docker
- Kubernetes
- GitHub Actions