# Student Management (Spring Boot + React, Dockerized)

Full-stack student records app: Spring Boot 3.4 (Java 17) + MySQL 8.4 backend, React 19 + Vite + Tailwind frontend served by Nginx.

## Run everything with Docker (no Java/Node/MySQL install needed)

Prerequisite: Docker Desktop is running.

```powershell
docker compose up --build -d
```

- Web app: http://localhost:5173
- Backend API directly: http://localhost:8080/students
- Stop: `docker compose down`
- Stop and wipe the database: `docker compose down -v`

Default host ports are 5173 (frontend) and 8080 (backend); override them in `.env` (see `.env.example`) if needed.

The frontend container's Nginx serves the built React app and reverse-proxies `/students` to the `backend` container, so the browser only talks to one origin (no CORS needed).

## Services

| Service | Image | Host port | Notes |
| --- | --- | --- | --- |
| `frontend` | `student-frontend:local` (nginx:1.27-alpine) | 5173 | Built with node:22-alpine |
| `backend` | `student-backend:local` (eclipse-temurin:17-jre-alpine) | 8080 | Built and tested with maven:3.9-eclipse-temurin-17 |
| `db` | `mysql:8.4` | internal only | Data persisted in volume `student-db-data` |

## API

| Method | Path | Description |
| --- | --- | --- |
| GET | `/students` | List all students |
| GET | `/students/student/{id}` | Get one student |
| POST | `/students` | Create a student |
| PUT | `/students/update/{id}` | Update a student |
| DELETE | `/students/delete/{id}` | Delete a student |

Student JSON: `{ "firstName": "...", "lastName": "...", "email": "...", "department": "..." }`.
Email must be valid and unique; validation errors return HTTP 400 with per-field messages, missing students return 404.

## Local development without Docker (optional)

- Backend: `./mvnw spring-boot:run` in `backend/` (needs JDK 17 and MySQL at `localhost:3306/student`; defaults are `root`/`tiger`, override with `SPRING_DATASOURCE_URL`, `SPRING_DATASOURCE_USERNAME`, `SPRING_DATASOURCE_PASSWORD`).
- Frontend: `npm install` then `npm run dev` in `frontend/` (Vite proxies `/students` to `http://localhost:8080`).
- Tests: `./mvnw test` uses an in-memory H2 database, so no MySQL is required.
