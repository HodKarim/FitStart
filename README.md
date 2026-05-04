# FitStart

A fitness onboarding web app for beginners. Generates personalized workout plans based on user goals, tracks daily activity and calories, and visualizes progress over time.

**Team 8** — Aldridge Fonseca, Hodo Abdulkarim | CS 161 Spring 2026 | SJSU

## Tech Stack

- **Frontend:** React 18, Vite, TailwindCSS, Recharts
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB 7
- **Infrastructure:** Docker Compose

## Quick Start

```bash
docker-compose up --build
```

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3000/api/health
- **MongoDB:** localhost:27017

## Useful Commands

All commands run from the project root (`FitStart/`).

**Seed the database** (wipes everything and creates demo users):
```bash
docker compose exec server node src/seed.js
```

**Restart a single container** (e.g. after backend changes):
```bash
docker compose restart server
```

**Rebuild everything from scratch:**
```bash
docker compose up --build
```

**View server logs:**
```bash
docker compose logs -f server
```

**Open a Mongo shell:**
```bash
docker compose exec mongo mongosh fitstart
```

## Demo Accounts

Run the seed script first, then log in with any of these:

| Email | Password | Goal | Partner |
|---|---|---|---|
| demo1@gmail.com | 123456 | Lose Weight | Paired with Demo 2 |
| demo2@gmail.com | 123456 | Build Muscle | Paired with Demo 1 |
| demo3@gmail.com | 123456 | General Fitness | Pending (in queue) |

To test the partner matching flow, register a new account and click "Find My Partner" — it will match with Demo 3.

## Project Structure

```
FitStart/
├── client/          # React frontend (Vite)
├── server/          # Express backend API
├── docker-compose.yml
├── plan.md          # Technical plan
└── Reference/       # PRD and assignment docs
```

