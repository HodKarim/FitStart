// ─── Page & Font Setup ──────────────────────────────────────
#set page(
  paper: "us-letter",
  margin: (top: 1.2in, bottom: 1in, left: 0.9in, right: 0.9in),
  header: context {
    if counter(page).get().first() > 1 [
      #set text(size: 8pt, fill: rgb("#666666"))
      #grid(
        columns: (1fr, 1fr),
        align: (left, right),
        [*StartStrong* — Progress Report \#1],
        [CS 161 | San José State University],
      )
      #line(length: 100%, stroke: 0.4pt + rgb("#cccccc"))
    ]
  },
  footer: context {
    set text(size: 8pt, fill: rgb("#999999"))
    align(center)[#counter(page).display()]
  },
)

#set text(font: "Segoe UI", size: 10.5pt, fill: rgb("#333333"))
#set par(leading: 0.7em, justify: true)

// ─── SJSU Colors ────────────────────────────────────────────
#let sjsu-blue = rgb("#0055A2")
#let sjsu-gold = rgb("#E5A823")
#let sjsu-dark = rgb("#002f59")
#let light-blue = rgb("#e8f0fa")
#let light-gold = rgb("#fdf6e3")

// ─── Reusable Components ────────────────────────────────────

#let section-heading(title) = {
  v(0.6em)
  text(size: 13pt, weight: "bold", fill: sjsu-blue)[#title]
  v(-0.3em)
  line(length: 100%, stroke: 1.5pt + sjsu-gold)
  v(0.3em)
}

#let info-card(body, accent: sjsu-blue) = {
  block(
    width: 100%,
    inset: (x: 14pt, y: 10pt),
    radius: 6pt,
    stroke: 0.8pt + accent.lighten(60%),
    fill: accent.lighten(92%),
  )[#body]
}

#let status-badge(label, color) = {
  box(
    inset: (x: 8pt, y: 3pt),
    radius: 10pt,
    fill: color.lighten(80%),
    stroke: 0.6pt + color.lighten(40%),
  )[#text(size: 7.5pt, weight: "bold", fill: color)[#label]]
}

// ═══════════════════════════════════════════════════════════
// TITLE BLOCK
// ═══════════════════════════════════════════════════════════

#align(center)[
  #block(
    width: 100%,
    inset: (x: 0pt, y: 20pt),
  )[
    #text(size: 10pt, weight: "bold", fill: sjsu-gold, tracking: 2pt)[TEAM 8]
    #v(-0.2em)
    #line(length: 40%, stroke: 1pt + sjsu-gold)
    #v(0.3em)
    #text(size: 22pt, weight: "bold", fill: sjsu-blue)[Progress Report \#1]
    #v(0.1em)
    #text(size: 12pt, fill: rgb("#555555"))[StartStrong — A Fitness Onboarding Platform]
    #v(0.8em)

    #grid(
      columns: (1fr, 1fr, 1fr),
      gutter: 12pt,
      block(
        inset: 8pt,
        radius: 6pt,
        fill: light-blue,
        width: 100%,
      )[
        #text(size: 7pt, fill: rgb("#888888"), weight: "bold")[COURSE] \
        #text(size: 9pt, weight: "bold", fill: sjsu-dark)[CS 161 — Spring 2026]
      ],
      block(
        inset: 8pt,
        radius: 6pt,
        fill: light-gold,
        width: 100%,
      )[
        #text(size: 7pt, fill: rgb("#888888"), weight: "bold")[SPRINT] \
        #text(size: 9pt, weight: "bold", fill: sjsu-dark)[Sprint \#1 — Week 5]
      ],
      block(
        inset: 8pt,
        radius: 6pt,
        fill: light-blue,
        width: 100%,
      )[
        #text(size: 7pt, fill: rgb("#888888"), weight: "bold")[SUBMITTED] \
        #text(size: 9pt, weight: "bold", fill: sjsu-dark)[March 2, 2026]
      ],
    )

    #v(0.6em)
    #text(size: 7pt, fill: rgb("#999999"))[San José State University · College of Engineering]
  ]
]

#line(length: 100%, stroke: 1.5pt + sjsu-gold)
#v(0.3em)

// ═══════════════════════════════════════════════════════════
// 1. TEAM INFO
// ═══════════════════════════════════════════════════════════

#section-heading("1 · Team Information")

#grid(
  columns: (1fr, 1fr),
  gutter: 12pt,
  info-card(accent: sjsu-blue)[
    #text(size: 8pt, fill: rgb("#888888"), weight: "bold")[TEAM LEAD] \
    #text(size: 11pt, weight: "bold")[Aldridge Fonseca] \
    #text(size: 9pt, fill: rgb("#666666"))[Full-stack development, project architecture, UI design]
  ],
  info-card(accent: sjsu-gold)[
    #text(size: 8pt, fill: rgb("#888888"), weight: "bold")[TEAM MEMBER] \
    #text(size: 11pt, weight: "bold")[Hodo Abdulkarim] \
    #text(size: 9pt, fill: rgb("#666666"))[3D visualization module, user research]
  ],
)

#v(0.4em)

#info-card(accent: sjsu-blue)[
  #grid(
    columns: (1fr, 1fr, 1fr),
    gutter: 8pt,
    [#text(size: 8pt, fill: rgb("#888888"), weight: "bold")[PROJECT NAME] \
     #text(size: 10pt, weight: "bold")[StartStrong (FitStart)]],
    [#text(size: 8pt, fill: rgb("#888888"), weight: "bold")[TECH STACK] \
     #text(size: 10pt)[React · Express · MongoDB]],
    [#text(size: 8pt, fill: rgb("#888888"), weight: "bold")[INFRASTRUCTURE] \
     #text(size: 10pt)[Docker Compose (3 containers)]],
  )
]

// ═══════════════════════════════════════════════════════════
// 2. COMPLETED OBJECTIVES
// ═══════════════════════════════════════════════════════════

#section-heading("2 · Completed Objectives")

#text(size: 10pt, fill: rgb("#555555"))[The following objectives were completed during Week 5 (Sprint \#1).]

#v(0.4em)

#{
  let items = (
    ("Project scaffolding and Docker setup", "All three services (client, server, database) run with a single command.", "Done"),
    ("Backend API implementation", "Auth, plan generation, daily logging, stats, and user routes are functional.", "Done"),
    ("Frontend application shell", "React app with routing, auth context, and all page components.", "Done"),
    ("SJSU brand integration", "Updated the color palette to SJSU blue and gold across the entire UI.", "Done"),
    ("UI/UX redesign", "Redesigned login, register, onboarding, dashboard, stats, and settings pages.", "Done"),
    ("Data visualization", "Added weight trend, calorie history, muscle distribution, weekly performance, and activity heatmap charts.", "Done"),
    ("Seed data for demos", "Created 3 demo users with realistic progress data for report screenshots.", "Done"),
    ("PRD document", "Finalized the Product Requirements Document for the project.", "Done"),
  )

  for (i, item) in items.enumerate() {
    let (title, desc, status) = item
    block(
      width: 100%,
      inset: (x: 12pt, y: 8pt),
      radius: 5pt,
      fill: if calc.rem(i, 2) == 0 { rgb("#f8f9fb") } else { white },
      stroke: if calc.rem(i, 2) == 0 { 0.4pt + rgb("#e8eaee") } else { 0.4pt + rgb("#f0f0f0") },
    )[
      #grid(
        columns: (auto, 1fr, auto),
        gutter: 10pt,
        align: (center, left, center),
        text(size: 10pt, weight: "bold", fill: sjsu-blue)[#{i + 1}.],
        [
          #text(size: 10pt, weight: "bold")[#title] \
          #text(size: 9pt, fill: rgb("#777777"))[#desc]
        ],
        status-badge("DONE", rgb("#16a34a")),
      )
    ]
    v(2pt)
  }
}

// ═══════════════════════════════════════════════════════════
// 3. INDIVIDUAL CONTRIBUTIONS
// ═══════════════════════════════════════════════════════════

#section-heading("3 · Individual Contributions")

#grid(
  columns: (1fr, 1fr),
  gutter: 12pt,

  // Aldridge
  block(
    width: 100%,
    inset: 14pt,
    radius: 6pt,
    stroke: 1pt + sjsu-blue.lighten(50%),
    fill: sjsu-blue.lighten(95%),
  )[
    #text(size: 8pt, fill: sjsu-blue, weight: "bold", tracking: 1pt)[ALDRIDGE FONSECA — LEAD]
    #v(0.3em)
    #set text(size: 9.5pt)
    - Set up Docker Compose with three containers
    - Built the Express API (auth, plan, log, stats routes)
    - Defined MongoDB schemas (User, FitnessPlan, DailyLog, WeeklyCheckIn)
    - Created the React frontend with all page components
    - Designed the UI with SJSU brand colors
    - Implemented six chart visualizations using Recharts
    - Wrote the seed script with demo user data
    - Authored the PRD document
  ],

  // Hodo
  block(
    width: 100%,
    inset: 14pt,
    radius: 6pt,
    stroke: 1pt + sjsu-gold.lighten(40%),
    fill: sjsu-gold.lighten(90%),
  )[
    #text(size: 8pt, fill: rgb("#b8860b"), weight: "bold", tracking: 1pt)[HODO ABDULKARIM]
    #v(0.3em)
    #set text(size: 9.5pt)
    - _TBD — will be added after discussion with Hodo_
    #v(3em)
  ],
)

// ═══════════════════════════════════════════════════════════
// 4. SCRUM MEETINGS
// ═══════════════════════════════════════════════════════════

#section-heading("4 · Scrum Meetings")

#info-card(accent: sjsu-blue)[
  #text(size: 9pt, fill: rgb("#555555"))[_TBD — meeting count and details will be added._]
]

// ═══════════════════════════════════════════════════════════
// 5. ROADBLOCKS
// ═══════════════════════════════════════════════════════════

#section-heading("5 · Roadblocks & Blocking Issues")

#info-card(accent: rgb("#dc2626"))[
  #text(size: 9pt, fill: rgb("#555555"))[_TBD — blocking issues will be documented here._]
]

// ═══════════════════════════════════════════════════════════
// 6. TECH OVERVIEW
// ═══════════════════════════════════════════════════════════

#section-heading("6 · Technical Architecture")

#text(size: 10pt, fill: rgb("#555555"))[The application uses a three-tier architecture, all containerized with Docker Compose.]

#v(0.3em)

#grid(
  columns: (1fr, 1fr, 1fr),
  gutter: 10pt,
  block(
    width: 100%,
    inset: 12pt,
    radius: 6pt,
    fill: sjsu-blue.lighten(93%),
    stroke: 0.6pt + sjsu-blue.lighten(60%),
  )[
    #align(center)[
      #text(size: 8pt, fill: sjsu-blue, weight: "bold")[FRONTEND]
      #v(0.2em)
      #text(size: 9pt)[React 18 + Vite]
      #text(size: 9pt)[TailwindCSS]
      #text(size: 9pt)[Recharts]
      #v(0.1em)
      #text(size: 8pt, fill: rgb("#999"))[Port 5173]
    ]
  ],
  block(
    width: 100%,
    inset: 12pt,
    radius: 6pt,
    fill: sjsu-gold.lighten(90%),
    stroke: 0.6pt + sjsu-gold.lighten(40%),
  )[
    #align(center)[
      #text(size: 8pt, fill: rgb("#b8860b"), weight: "bold")[BACKEND]
      #v(0.2em)
      #text(size: 9pt)[Node.js + Express]
      #text(size: 9pt)[JWT Auth]
      #text(size: 9pt)[REST API]
      #v(0.1em)
      #text(size: 8pt, fill: rgb("#999"))[Port 3000]
    ]
  ],
  block(
    width: 100%,
    inset: 12pt,
    radius: 6pt,
    fill: rgb("#f0fdf4"),
    stroke: 0.6pt + rgb("#86efac"),
  )[
    #align(center)[
      #text(size: 8pt, fill: rgb("#16a34a"), weight: "bold")[DATABASE]
      #v(0.2em)
      #text(size: 9pt)[MongoDB 7]
      #text(size: 9pt)[Mongoose ODM]
      #text(size: 9pt)[4 Collections]
      #v(0.1em)
      #text(size: 8pt, fill: rgb("#999"))[Port 27017]
    ]
  ],
)

// ═══════════════════════════════════════════════════════════
// 7. NEXT SPRINT
// ═══════════════════════════════════════════════════════════

#section-heading("7 · Next Sprint Goals")

#text(size: 10pt, fill: rgb("#555555"))[Planned work for Sprint \#2.]

#v(0.3em)

#{
  let goals = (
    ("Accountability Partners", "Users can pair up and view each other's streaks.", "High"),
    ("3D Muscle Visualization", "Integrate an interactive model that highlights muscle groups.", "High"),
    ("Notification Module", "On-page reminders for missed logs and exercises.", "Medium"),
    ("Unit & Integration Tests", "Add test coverage for core API routes.", "Medium"),
    ("Deployment Pipeline", "Prepare the project for final demo presentation.", "Low"),
  )

  for (i, goal) in goals.enumerate() {
    let (title, desc, priority) = goal
    let pcolor = if priority == "High" { rgb("#dc2626") } else if priority == "Medium" { sjsu-gold } else { rgb("#6b7280") }
    block(
      width: 100%,
      inset: (x: 12pt, y: 7pt),
      radius: 5pt,
      fill: if calc.rem(i, 2) == 0 { rgb("#f8f9fb") } else { white },
      stroke: 0.4pt + rgb("#e8eaee"),
    )[
      #grid(
        columns: (1fr, auto),
        gutter: 8pt,
        [
          #text(size: 10pt, weight: "bold")[#title] \
          #text(size: 9pt, fill: rgb("#777777"))[#desc]
        ],
        status-badge(priority, pcolor),
      )
    ]
    v(2pt)
  }
}

#v(1em)
#align(center)[
  #line(length: 30%, stroke: 0.8pt + sjsu-gold)
  #v(0.2em)
  #text(size: 8pt, fill: rgb("#aaaaaa"))[Team 8 · StartStrong · CS 161 Spring 2026 · San José State University]
]
