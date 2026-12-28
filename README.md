# Projet SD

A distributed platform made of a React frontend and three Django services (users, orders, payments), running with Docker Compose behind an Nginx API gateway.

1. What is Nginx and why we used it

Nginx is a web server and reverse proxy. In this project it sits in front of all containers as the only entry point on port 8080:

- Routes API requests to the right service (/api/users/ to users:8001, /api/orders/ to orders:8002, /api/payments/ to payments:8003).
- Keeps backend containers hidden inside the Docker network so their ports are not exposed directly.
- Blocks external access to internal routes (/internal/ returns 403 Forbidden).
- Serves the built React app and redirects frontend routes (/products, /orders, /payments, /login) to index.html.
- Provides a /health route to check that the gateway is up.

2. Services

- gateway: Nginx + React build (port 80, exposed on 8080)
- users: user management and auth (Django, port 8001)
- orders: order handling, calls payments internally (Django, port 8002)
- payments: payment processing and history (Django, port 8003)

3. How to run

Make sure Docker and Docker Compose are installed, then run from the project root:

    docker compose up --build

Open http://localhost:8080 in your browser (or http://localhost:8080/health for the health check).

To stop everything:

    docker compose down
