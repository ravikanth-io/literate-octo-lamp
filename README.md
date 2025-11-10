# Intelligent NTT - Full Stack Scaffold

## What you have
- Backend (FastAPI) in /backend
- Frontend (Next.js) in /frontend
- docker-compose.yml for local containerized run

## Quick local run (without Docker)
### Backend
```
cd backend
pip install -r requirements.txt
uvicorn main:app --reload --port 8000
```
### Frontend
```
cd frontend
npm install
npm run dev
```

## Run with Docker (recommended)
```
docker compose up --build
```

## Deploy
- Frontend: Vercel (connect /frontend folder)
- Backend: Render / Railway / Fly.io using the backend Dockerfile

