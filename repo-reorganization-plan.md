# FitStart Repo Reorganization Plan

This plan keeps the app easy to run while moving class deliverables, old reports, and submission artifacts into clear folders.

## Current situation

The root folder currently mixes app source code with course documents and final submission files.

Current root items include:

```text
FitStart/
├── client/
├── server/
├── docker-compose.yml
├── README.md
├── plan.md
├── demo-script.md
├── CS161-02_Team8/
├── New repo/
├── Presentations/
├── Reports/
├── Reference/
├── FitStart Presentation.pdf
├── PRD_compacter.pdf
├── client - Copy.zip
└── server.zip
```

## Recommended final structure

```text
FitStart/
├── app/
│   ├── client/
│   ├── server/
│   └── docker-compose.yml
├── docs/
│   ├── diagrams/
│   ├── proposal/
│   ├── reports/
│   ├── scripts/
│   └── references/
├── presentations/
│   ├── final-demo/
│   └── earlier-presentations/
├── submissions/
│   └── CS161-02_Team8/
├── archive/
│   ├── old-zips/
│   └── clean-repo-copy/
├── README.md
└── repo-reorganization-plan.md
```

## What should move where

### App source

Move the runnable app into `app/`:

```text
client/              -> app/client/
server/              -> app/server/
docker-compose.yml   -> app/docker-compose.yml
```

If you do this, update run instructions so commands are run from `app/` instead of the repo root.

### Documentation

Move class docs into `docs/`:

```text
plan.md                         -> docs/plan.md
demo-script.md                  -> docs/scripts/demo-script.md
PRD_compacter.pdf               -> docs/proposal/PRD_compacter.pdf
Reference/*                     -> docs/references/
Reports/*                       -> docs/reports/
```

Move any standalone diagrams into:

```text
docs/diagrams/
```

### Presentations

Move presentation files into `presentations/`:

```text
FitStart Presentation.pdf                 -> presentations/final-demo/FitStart Presentation.pdf
Presentations/Presentation1/cs 161.pdf    -> presentations/earlier-presentations/cs 161.pdf
```

After moving these, the old `Presentations/` folder can be removed if empty.

### Final submission package

Move the course submission folder into `submissions/`:

```text
CS161-02_Team8/ -> submissions/CS161-02_Team8/
```

This keeps the root clean but still preserves exactly what was submitted.

### Clean repo copy

Move the clean GitHub copy into archive:

```text
New repo/ -> archive/clean-repo-copy/
```

This is not needed for running the app anymore because the clean repo already exists online:

```text
https://github.com/aldridge-fonseca/CS161-02-Team08-FitStart
```

### Old zip files

Move old backup zips into archive:

```text
client - Copy.zip -> archive/old-zips/client - Copy.zip
server.zip        -> archive/old-zips/server.zip
```

Also check for duplicate zips inside submission folders and remove any that should not be there.

## README updates needed

Update the root `README.md` so it explains:

- What FitStart is
- Where the runnable app lives: `app/`
- How to run it:

```bash
cd app
docker compose up --build
```

- How to seed demo data:

```bash
docker compose exec server node src/seed.js
```

- Where course documents live:

```text
docs/
presentations/
submissions/
```

## Docker changes after moving app files

If `docker-compose.yml` moves into `app/`, it can stay mostly the same because `client/` and `server/` will still be beside it inside `app/`.

Expected paths from `app/docker-compose.yml`:

```yaml
server:
  build: ./server
client:
  build: ./client
```

So the compose file should continue working when run from the `app/` folder.

## Suggested cleanup order

- Create the new folders:

```text
app/
docs/
presentations/
submissions/
archive/
```

- Move source files into `app/`.
- Move reports, references, proposal, plan, and script into `docs/`.
- Move presentation PDFs into `presentations/`.
- Move `CS161-02_Team8/` into `submissions/`.
- Move `New repo/` and old zips into `archive/`.
- Update root `README.md`.
- Test the app from `app/`:

```bash
docker compose up --build
```

- Run the seed command:

```bash
docker compose exec server node src/seed.js
```

- Commit the reorganization.

## Files to avoid committing in the future

Add or keep these in `.gitignore`:

```text
node_modules/
dist/
.env
.env.local
*.log
.DS_Store
```

For class submission archives, only commit them if you intentionally want the final deliverable preserved in git.

## Personal files repo copy plan

For your separate personal-files repo, unzip the plan package there and use this same structure as a checklist. Suggested personal repo structure:

```text
personal-files/
└── cs161-fitstart/
    ├── docs/
    ├── presentations/
    ├── submissions/
    ├── archive/
    └── repo-reorganization-plan.md
```

Do not copy `node_modules`, build outputs, or old `.git` folders into the personal repo.

## Final recommendation

For this repo, keep the root focused on the app and move class/course artifacts into `docs`, `presentations`, `submissions`, and `archive`. This makes the project easier to maintain and avoids confusing the runnable source code with final-deliverable packaging files.
