# CloudWeatherOps Architecture

```text
                    +----------------------+
                    |        User          |
                    +----------+-----------+
                               |
                               |
                               ▼
                    +----------------------+
                    |   React Frontend     |
                    | (Tailwind CSS, Axios)|
                    +----------+-----------+
                               |
                               |
                               ▼
                    +----------------------+
                    |     WeatherAPI       |
                    +----------------------+

               Development & Deployment

     +-------------------------------------------+
     |              GitHub Repository            |
     +-------------------+-----------------------+
                         |
                         ▼
              GitHub Actions (CI)
                         |
                         ▼
                Docker Image Build
                         |
                         ▼
               Docker Container
                         |
                         ▼
             Kubernetes (Minikube)
                         |
                         ▼
                  End User Browser

                (Future Deployment)

                     AWS S3
                        │
                        ▼
                  CloudFront CDN
                        │
                        ▼
                     End Users
```