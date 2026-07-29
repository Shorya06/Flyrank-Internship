# FlyRank AI — Backend Engineering Internship Workspace

[![FlyRank AI](https://img.shields.io/badge/Company-FlyRank--AI-blueviolet?style=for-the-badge)](https://flyrank.ai/)
[![Role](https://img.shields.io/badge/Role-Backend--Engineering--Intern-orange?style=for-the-badge)](https://github.com/Shorya06)
[![Stack](https://img.shields.io/badge/Stack-Node.js%20%7C%20Express%20%7C%20Postgres%20%7C%20Docker%20%7C%20Supabase-blue?style=for-the-badge)](#tech-stack)

Welcome to my backend development workspace during my internship at **FlyRank AI**. 

**FlyRank AI** is an AI-native execution engine that automates the content lifecycle (keyword discovery, production, publishing, indexation, and continuous optimization) to help brands grow organic search traffic. As a **Backend Engineering Intern**, I focused on building and scaling backend systems, creating API architectures, managing database migrations, containerizing applications, and integrating cloud authentication services.

This repository compiles my work across the progression of weekly stages of the backend internship.

---

## 📅 Internship Progression & Weekly Stages

The workspace is organized into weekly folders containing the deliverables and code for each stage:

```text
FlyRank-main/
├── Week2/                        # Stage 1: Basic REST API & OpenAPI docs
├── Week3/                        # Stage 2: SQLite database integration
├── Week3_Containerize your stack/ # Stage 3: Dockerization & PostgreSQL orchestration
└── Week4/                        # Stage 4: Authentication via Supabase
```

### 1. [Week 2: REST API & OpenAPI spec](file:///c:/Users/hp/Desktop/FlyRank-main/Week2)
* **Goal**: Build a RESTful API to manage in-memory items and document it.
* **Key Achievements**:
  * Designed structured CRUD endpoints using Express.js.
  * Configured interactive API documentation using **OpenAPI 3.0** and **Swagger UI**.
  * Handled JSON request/response bodies and robust error handling.

### 2. [Week 3: SQLite Database Integration](file:///c:/Users/hp/Desktop/FlyRank-main/Week3)
* **Goal**: Shift from ephemeral in-memory storage to persistent local database storage.
* **Key Achievements**:
  * Designed SQLite database schemas for tasks.
  * Implemented a structured **Repository Pattern** (`taskRepo.js`) to decouple database access from route controllers.
  * Implemented auto-creation and seeding of tables on server startup.

### 3. [Week 3 (Containerize): Docker & PostgreSQL Orchestration](file:///c:/Users/hp/Desktop/FlyRank-main/Week3_Containerize%20your%20stack)
* **Goal**: Containerize the backend application stack and migrate from SQLite to PostgreSQL.
* **Key Achievements**:
  * Wrote an optimized, multi-stage-like `Dockerfile` using alpine variants.
  * Structured a `compose.yaml` to orchestrate both the Node.js API container and a PostgreSQL database container.
  * Implemented persistent database storage using Docker Volumes.
  * Built database connection retries and environment configuration via `.env` injection.

### 4. [Week 4: Supabase Authentication Integration](file:///c:/Users/hp/Desktop/FlyRank-main/Week4)
* **Goal**: Implement identity management and secure backend routes.
* **Key Achievements**:
  * Integrated **Supabase Auth** client SDK into Express.
  * Developed secure user management endpoints: `/auth/signup` and `/auth/login`.
  * Managed env-driven API keys and credentials for production-ready cloud database integration.

---

## 🛠️ Tech Stack & Tools

* **Runtime**: [Node.js (v20+)](https://nodejs.org/)
* **Framework**: [Express.js](https://expressjs.com/)
* **Databases**: [SQLite](https://www.sqlite.org/) (Local development), [PostgreSQL](https://www.postgresql.org/) (Containerized production), [Supabase](https://supabase.com/) (Cloud Auth & Database)
* **Containerization**: [Docker](https://www.docker.com/) & [Docker Compose](https://docs.docker.com/compose/)
* **API Documentation**: [Swagger / OpenAPI 3.0](https://swagger.io/)

---

## 🚀 Getting Started

To run any of the stages locally, navigate into its respective folder:

### Run Week 2 (REST API):
```bash
cd Week2
npm install
npm start
# Server starts on http://localhost:3000
# OpenAPI Docs: http://localhost:3000/api-docs
```

### Run Week 3 (SQLite):
```bash
cd Week3
npm install
npm start
# Server starts on http://localhost:3000
# OpenAPI Docs: http://localhost:3000/docs
```

### Run Week 3 (Containerized Stack):
Ensure Docker Desktop is running:
```bash
cd "Week3_Containerize your stack"
docker compose up --build
# Stack orchestrates Express & PostgreSQL containers
```

### Run Week 4 (Supabase Auth):
Create a `.env` file containing your Supabase URL and Key:
```env
SUPERBASE_URl=https://your-supabase-project.supabase.co
SUPERBASE_KEY=your-supabase-anon-key
PORT=3000
```
Then start the server:
```bash
cd Week4
npm install
npm start
```

---

## 🙋‍♂️ About Me
* **Name**: Shorya Tripathi
* **Role**: Backend Engineering Intern at **FlyRank AI**
* **GitHub**: [@Shorya06](https://github.com/Shorya06)

*This repository showcases my engineering growth and commits during the FlyRank AI internship program.*
