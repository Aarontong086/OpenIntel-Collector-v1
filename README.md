# OpenIntel Collector

OpenIntel Collector is a personal, locally deployed open-source intelligence collection and material management system for public sources.

This repository is currently in the MVP foundation stage. The first milestone only prepares the project skeleton:

- Frontend: Next.js, TypeScript, Tailwind CSS
- Backend: FastAPI
- Database: PostgreSQL
- Cache and task broker: Redis
- Deployment: Docker Compose

## Development Commands

Frontend:

```bash
cd frontend
npm install
npm run dev
```

Backend:

```bash
cd backend
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
uvicorn app.main:app --reload
```

Docker dependencies:

```bash
docker compose up -d postgres redis
```

## MVP Rule

Each development task should be small and explicit. Frontend pages should use mock data first. Backend work should begin with basic CRUD before adding collection, AI analysis, or reporting complexity.
