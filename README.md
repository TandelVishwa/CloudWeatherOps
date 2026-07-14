# ☁️ CloudWeatherOps

A Cloud-Native Weather Application built using **React**, **Tailwind CSS**, **Docker**, **GitHub Actions**, and **Kubernetes**. This project demonstrates modern frontend development along with Cloud & DevOps practices including containerization, CI, and Kubernetes deployment.

---

## 🚀 Project Overview

CloudWeatherOps is a weather application that allows users to search weather information for any city across the world. It provides real-time weather details using WeatherAPI and is containerized with Docker, automated using GitHub Actions, and deployed locally on Kubernetes using Minikube.

---

# ✨ Features

- 🌍 Search weather by city
- 📍 Get weather using current location
- 🔍 Autocomplete location search
- 🌙 Light / Dark Mode
- 🌡️ Current Temperature
- 💧 Humidity
- 💨 Wind Speed
- 🌡️ Feels Like Temperature
- ☁️ Cloud Percentage
- 📊 Pressure
- 👁️ Visibility
- ☀️ UV Index
- 🧭 Wind Direction
- 📱 Fully Responsive UI

---

# 🛠️ Technologies Used

## Frontend

- React
- Vite
- Tailwind CSS
- Axios

## API

- WeatherAPI

## DevOps

- Docker
- Docker Compose
- Git
- GitHub
- GitHub Actions (CI)
- Kubernetes (Minikube)

---

# 📁 Project Structure

```text
cloud-weather-ops/
│
├── .github/
│   └── workflows/
│       └── ci.yml
│
├── kubernetes/
│   ├── deployment.yaml
│   └── service.yaml
│
├── src/
│   ├── assets/
│   │   └── screenshots/
│   ├── components/
│   ├── pages/
│   ├── services/
│   └── context/
│
├── public/
├── Dockerfile
├── docker-compose.yml
├── package.json
├── vite.config.js
├── README.md
└── ARCHITECTURE.md
```

---

# ⚙️ Installation

## Clone Repository

```bash
git clone https://github.com/TandelVishwa/CloudWeatherOps.git
```

```bash
cd CloudWeatherOps
```

---

## Install Dependencies

```bash
npm install
```

---

## Create Environment File

Create a `.env` file.

```env
VITE_WEATHER_API_KEY=YOUR_API_KEY
```

---

## Run Development Server

```bash
npm run dev
```

---

# 🐳 Docker

## Build Docker Image

```bash
docker build -t cloudweatherops .
```

## Run Docker Container

```bash
docker run -d -p 8080:80 cloudweatherops
```

---

# 🐳 Docker Compose

Start Application

```bash
docker compose up -d
```

Stop Application

```bash
docker compose down
```

---

# ☸️ Kubernetes

Start Minikube

```bash
minikube start --driver=docker
```

Load Docker Image

```bash
minikube image load cloudweatherops:latest
```

Deploy Application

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

Check Services

```bash
kubectl get services
```

Open Application

```bash
minikube service cloudweatherops-service
```

---

# ⚙️ GitHub Actions (CI)

Every push to the **main** branch automatically:

- Install project dependencies
- Build React application
- Build Docker image
- Verify successful build

Workflow File

```text
.github/workflows/ci.yml
```

---

# 📸 Screenshots

## 🏠 Home Page

![Home Page](src/assets/screenshots/HomePage.png)

---

## 🔍 Search Location

![Search Location](src/assets/screenshots/SearchLocation.png)

---

## 📍 Location Permission

![Location Permission](src/assets/screenshots/LocationPermission.png)

---

## 🌤️ Weather Result

![Weather Result](src/assets/screenshots/Results.png)

---

## 🌙 Light Mode

![Light Mode](src/assets/screenshots/Lightmode.png)

---

## ☸️ Kubernetes Running

![Kubernetes Running](src/assets/screenshots/KubernetesRunning.png)

---

# 🏗️ Architecture

```text
                   User
                     │
                     ▼
          React + Tailwind CSS
                     │
                     ▼
              WeatherAPI
                     │
                     ▼
               Docker Image
                     │
                     ▼
            Docker Container
                     │
                     ▼
      GitHub Repository (Source Code)
                     │
                     ▼
        GitHub Actions (CI Pipeline)
                     │
                     ▼
       Kubernetes (Minikube Cluster)
                     │
                     ▼
                End User Browser

             Future Deployment
                    AWS S3
                       │
                       ▼
                CloudFront CDN
```

---

# 📈 Future Enhancements

- AWS S3 Deployment
- CloudFront Integration
- Automatic Deployment using GitHub Actions
- Weather Forecast (7 Days)
- Favorite Cities
- Progressive Web App (PWA)

---

# 📌 Version

Current Version

```text
v1.0.0
```

---

# 👨‍💻 Author

**Tandel Vishwa**

### GitHub

https://github.com/TandelVishwa

### LinkedIn

(Add your LinkedIn Profile URL)

---

# 📜 License

This project is licensed under the **MIT License**.

---

# 🙏 Acknowledgements

- React
- Tailwind CSS
- WeatherAPI
- Docker
- Kubernetes
- GitHub Actions