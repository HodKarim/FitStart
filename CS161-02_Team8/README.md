# CS161-02 Team 8 Submission

Project: FitStart
Team: Team 8 - Aldridge Fonseca and Hodo Abdulkarim

FitStart is a beginner-focused fitness web app that creates a personalized 4-week plan, helps users log workouts and calories, shows progress charts, includes a 3D muscle explorer, and supports accountability partners.

## Folder contents

- Source: Full source code for the project, including the app README with setup instructions and project diagrams.
- Presentation: Final demo presentation and the earlier project presentation.
- Documentation: Final PDF files plus standalone SVG project diagrams.

## GitHub repo

Clean repo URL: [https://github.com/aldridge-fonseca/CS161-02-Team08-FitStart](https://github.com/aldridge-fonseca/CS161-02-Team08-FitStart)

## Running the app

From the Source folder, run:

```bash
docker compose up --build
```

Frontend: <http://localhost:5173>
Backend health check: <http://localhost:3000/api/health>

## Demo accounts

After starting the app, seed the database with:

```bash
docker compose exec server node src/seed.js
```

Then use:

- `demo1@gmail.com` / `123456`
- `demo2@gmail.com` / `123456`
- `demo3@gmail.com` / `123456`
