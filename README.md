# FitStart

A fitness onboarding web app for beginners. Generates personalized workout plans based on user goals, tracks daily activity and calories, and visualizes progress over time.

**Team 8** — Aldridge Fonseca, Hodo Abdulkarim | CS 161 Spring 2026 | SJSU

## Quick Start

The app lives in the `app/` folder. From the project root, run:

```bash
cd app
docker compose up --build
```

- **Frontend:** http://localhost:5173
- **Backend API:** http://localhost:3000/api/health
- **MongoDB:** localhost:27017

## Useful Commands

All commands run from the `app/` folder.

**Seed the database**

```bash
docker compose exec server node src/seed.js
```

**Restart the backend**

```bash
docker compose restart server
```

**View server logs**

```bash
docker compose logs -f server
```

## Demo Accounts

Run the seed script first, then log in with any of these:

| Email | Password | Goal | Partner |
|---|---|---|---|
| demo1@gmail.com | 123456 | Lose Weight | Paired with Demo 2 |
| demo2@gmail.com | 123456 | Build Muscle | Paired with Demo 1 |
| demo3@gmail.com | 123456 | General Fitness | Pending, waiting for a partner |

To test partner matching, register a new account and click **Find My Partner**. It will match with Demo 3.

## Project Structure

```text
FitStart/
├── app/              Run the app from here
│   ├── client/       React frontend
│   ├── server/       Express backend API
│   └── docker-compose.yml
├── docs/             Course documentation
│   ├── diagrams/     Project diagrams
│   ├── proposal/     PRD
│   ├── reports/      Progress reports
│   ├── scripts/      Demo script
│   └── references/   Assignment docs
├── presentations/    Presentation files
│   ├── final-demo/
│   └── earlier-presentations/
├── submissions/      Final course submission
│   └── CS161-02_Team8/
├── archive/          Old backups and clean copy
│   ├── old-zips/
│   └── clean-repo-copy/
└── README.md
```

## Tech Stack

- **Frontend:** React 18, Vite, TailwindCSS, Recharts
- **Backend:** Node.js, Express, Mongoose
- **Database:** MongoDB 7
- **Auth:** JWT, bcrypt
- **Infrastructure:** Docker Compose

