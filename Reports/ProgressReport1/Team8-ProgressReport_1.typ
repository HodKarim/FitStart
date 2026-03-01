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
        [*FitStart* — Progress Report \#1],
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
    #text(size: 12pt, fill: rgb("#555555"))[FitStart — A Fitness Onboarding Platform]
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
        #text(size: 7pt, fill: rgb("#888888"), weight: "bold")[DATE] \
        #text(size: 9pt, weight: "bold", fill: sjsu-dark)[March 1, 2026]
      ],
    )

    #v(0.6em)
    #text(size: 7pt, fill: rgb("#999999"))[San José State University]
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
    #text(size: 11pt, weight: "bold")[Aldridge Fonseca]
  ],
  info-card(accent: sjsu-gold)[
    #text(size: 8pt, fill: rgb("#888888"), weight: "bold")[TEAM MEMBER] \
    #text(size: 11pt, weight: "bold")[Hodo Abdulkarim]
  ],
)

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

#text(size: 10pt, fill: rgb("#555555"))[A total of *5 scrum meetings* have taken place so far — 3 in person and 2 virtual.]

#v(0.4em)

#{
  let meetings = (
    ("Meeting 1", "In Person", "Selected the project topic. Discussed fitness app ideas and agreed on FitStart as the product concept."),
    ("Meeting 2", "In Person", "Finalized the PRD. Reviewed the feature list, user flows, and success metrics for the document."),
    ("Meeting 3", "Virtual", "Decided to add 3D muscle visualization. Explored WebGL options and planned how the model would integrate with the dashboard."),
    ("Meeting 4", "Virtual", "Defined the three development tracks and divided the work. Assigned Track 1 (Auth + Dashboard) and Track 2 (Plan Generation) to Aldridge, Track 3 (3D Model) to Hodo."),
    ("Meeting 5", "In Person", "Discussed sprint progress and integration strategy. Reviewed how the 3D model would receive data from the backend via the muscleGroups prop."),
  )

  for (i, mtg) in meetings.enumerate() {
    let (title, mode, desc) = mtg
    let is-virtual = mode == "Virtual"
    block(
      width: 100%,
      inset: (x: 12pt, y: 8pt),
      radius: 5pt,
      fill: if is-virtual { light-gold } else { rgb("#f8f9fb") },
      stroke: 0.4pt + if is-virtual { sjsu-gold.lighten(60%) } else { rgb("#e8eaee") },
    )[
      #grid(
        columns: (auto, 1fr, auto),
        gutter: 10pt,
        align: (center, left, center),
        text(size: 10pt, weight: "bold", fill: sjsu-blue)[#{i + 1}],
        [
          #text(size: 10pt, weight: "bold")[#title] \
          #text(size: 9pt, fill: rgb("#555555"))[#desc]
        ],
        status-badge(mode, if is-virtual { sjsu-gold } else { sjsu-blue }),
      )
    ]
    v(2pt)
  }
}

// ═══════════════════════════════════════════════════════════
// 5. ROADBLOCKS
// ═══════════════════════════════════════════════════════════

#section-heading("5 · Roadblocks & Blocking Issues")

#{
  let blocks = (
    ("Learning curve with new frameworks", "React, Express, and Docker were new to the team. Initial setup and understanding the ecosystem slowed early development."),
    ("Coordinating team schedules", "Finding overlapping free time for in-person meetings was difficult due to different class schedules."),
    ("3D muscle model integration", "Identifying a WebGL library that works well with React has been time-consuming. The integration path is still being explored."),
    ("Docker environment differences", "Build behavior varied between team members' machines, causing inconsistent container startup and dependency issues."),
    ("Responsive UI design", "Making the interface work across different screen sizes required more iteration than originally planned."),
    ("API contract definition", "The data format between frontend and backend went through multiple revisions before both sides aligned."),
    ("Mongoose schema design", "No prior experience with Mongoose led to schema restructuring after the initial attempt did not support nested plan data well."),
    ("Limited fitness domain knowledge", "Creating realistic exercise routines and calorie targets required research, since neither team member has a fitness background."),
    ("Time constraints from coursework", "Other classes and assignments reduced the number of hours available for the project each week."),
    ("Scope creep", "The team kept wanting to add features beyond the MVP. This was addressed by locking the feature list after the PRD was finalized."),
  )

  for (i, blk) in blocks.enumerate() {
    let (title, desc) = blk
    block(
      width: 100%,
      inset: (x: 12pt, y: 8pt),
      radius: 5pt,
      fill: if calc.rem(i, 2) == 0 { rgb("#fef2f2") } else { rgb("#fff7ed") },
      stroke: 0.4pt + rgb("#fca5a5"),
    )[
      #grid(
        columns: (auto, 1fr),
        gutter: 10pt,
        align: (center, left),
        text(size: 10pt, weight: "bold", fill: rgb("#dc2626"))[#{i + 1}.],
        [
          #text(size: 10pt, weight: "bold")[#title] \\
          #text(size: 9pt, fill: rgb("#555555"))[#desc]
        ],
      )
    ]
    v(2pt)
  }
}

// ═══════════════════════════════════════════════════════════
// 6. NEXT SPRINT
// ═══════════════════════════════════════════════════════════

#section-heading("6 · Next Sprint Goals")

#text(size: 10pt, fill: rgb("#555555"))[Planned work for Sprint \#2.]

#v(0.3em)

#{
  let goals = (
    ("Accountability Partners", "Users can pair up and view each other's streaks.", "High"),
    ("3D Muscle Visualization", "Integrate an interactive model that highlights muscle groups.", "High"),
    ("Notification Module", "On-page reminders for missed logs and exercises.", "Medium"),
    ("Unit & Integration Tests", "Add test coverage for core API routes.", "Medium"),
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

// ═══════════════════════════════════════════════════════════
// 7. TECHNICAL ARCHITECTURE
// ═══════════════════════════════════════════════════════════

#section-heading("7 · Technical Architecture")

#text(size: 10pt, fill: rgb("#555555"))[FitStart uses a three-tier architecture. All services are containerized with Docker Compose and communicate over an internal network.]

#v(0.3em)

// Tech stack summary
#info-card(accent: sjsu-blue)[
  #grid(
    columns: (1fr, 1fr),
    gutter: 12pt,
    [
      #text(size: 8pt, fill: rgb("#888888"), weight: "bold")[FRONTEND TECHNOLOGIES] \
      #set text(size: 9.5pt)
      - *React 18* — component-based UI framework
      - *Vite* — fast build tool and dev server
      - *TailwindCSS* — utility-first CSS framework
      - *Recharts* — data visualization library
      - *Axios* — HTTP client with JWT interceptors
    ],
    [
      #text(size: 8pt, fill: rgb("#888888"), weight: "bold")[BACKEND TECHNOLOGIES] \
      #set text(size: 9.5pt)
      - *Node.js + Express* — REST API server
      - *MongoDB 7* — document database
      - *Mongoose* — ODM for schema validation
      - *bcrypt* — password hashing
      - *jsonwebtoken* — JWT-based authentication
    ],
  )
]

#v(0.5em)

// Architecture Diagram
#align(center)[
  #block(
    width: 95%,
    inset: 16pt,
    radius: 8pt,
    fill: rgb("#f8f9fb"),
    stroke: 0.6pt + rgb("#e0e2e6"),
  )[
    #align(center)[
      #text(size: 8pt, fill: rgb("#999999"), weight: "bold", tracking: 1pt)[SYSTEM ARCHITECTURE]
      #v(0.6em)

      // Browser
      #block(
        width: 60%,
        inset: 8pt,
        radius: 6pt,
        fill: rgb("#f0f0f0"),
        stroke: 0.6pt + rgb("#cccccc"),
      )[
        #align(center)[#text(size: 9pt, fill: rgb("#666666"), weight: "bold")[Browser (User)]]
      ]

      #v(0.2em)
      #text(size: 16pt, fill: rgb("#cccccc"))[▼]
      #v(0.2em)

      // Client container
      #block(
        width: 80%,
        inset: 10pt,
        radius: 6pt,
        fill: sjsu-blue.lighten(93%),
        stroke: 1pt + sjsu-blue.lighten(60%),
      )[
        #align(center)[
          #text(size: 8pt, fill: sjsu-blue, weight: "bold")[CLIENT CONTAINER · Port 5173]
          #v(0.2em)
          #grid(
            columns: (1fr, 1fr, 1fr),
            gutter: 6pt,
            block(inset: 4pt, radius: 4pt, fill: white, stroke: 0.4pt + rgb("#ddd"))[#align(center)[#text(size: 8pt)[React 18]]],
            block(inset: 4pt, radius: 4pt, fill: white, stroke: 0.4pt + rgb("#ddd"))[#align(center)[#text(size: 8pt)[TailwindCSS]]],
            block(inset: 4pt, radius: 4pt, fill: white, stroke: 0.4pt + rgb("#ddd"))[#align(center)[#text(size: 8pt)[Recharts]]],
          )
        ]
      ]

      #v(0.2em)
      #text(size: 10pt, fill: sjsu-gold, weight: "bold")[▼  REST API (JSON)  ▼]
      #v(0.2em)

      // Server container
      #block(
        width: 80%,
        inset: 10pt,
        radius: 6pt,
        fill: sjsu-gold.lighten(90%),
        stroke: 1pt + sjsu-gold.lighten(40%),
      )[
        #align(center)[
          #text(size: 8pt, fill: rgb("#b8860b"), weight: "bold")[SERVER CONTAINER · Port 3000]
          #v(0.2em)
          #grid(
            columns: (1fr, 1fr, 1fr),
            gutter: 6pt,
            block(inset: 4pt, radius: 4pt, fill: white, stroke: 0.4pt + rgb("#ddd"))[#align(center)[#text(size: 8pt)[Express]]],
            block(inset: 4pt, radius: 4pt, fill: white, stroke: 0.4pt + rgb("#ddd"))[#align(center)[#text(size: 8pt)[JWT Auth]]],
            block(inset: 4pt, radius: 4pt, fill: white, stroke: 0.4pt + rgb("#ddd"))[#align(center)[#text(size: 8pt)[Mongoose]]],
          )
        ]
      ]

      #v(0.2em)
      #text(size: 10pt, fill: rgb("#16a34a"), weight: "bold")[▼  Mongoose ODM  ▼]
      #v(0.2em)

      // Database container
      #block(
        width: 80%,
        inset: 10pt,
        radius: 6pt,
        fill: rgb("#f0fdf4"),
        stroke: 1pt + rgb("#86efac"),
      )[
        #align(center)[
          #text(size: 8pt, fill: rgb("#16a34a"), weight: "bold")[DATABASE CONTAINER · Port 27017]
          #v(0.2em)
          #grid(
            columns: (1fr, 1fr, 1fr, 1fr),
            gutter: 6pt,
            block(inset: 4pt, radius: 4pt, fill: white, stroke: 0.4pt + rgb("#ddd"))[#align(center)[#text(size: 7pt)[Users]]],
            block(inset: 4pt, radius: 4pt, fill: white, stroke: 0.4pt + rgb("#ddd"))[#align(center)[#text(size: 7pt)[Plans]]],
            block(inset: 4pt, radius: 4pt, fill: white, stroke: 0.4pt + rgb("#ddd"))[#align(center)[#text(size: 7pt)[DailyLogs]]],
            block(inset: 4pt, radius: 4pt, fill: white, stroke: 0.4pt + rgb("#ddd"))[#align(center)[#text(size: 7pt)[CheckIns]]],
          )
        ]
      ]
    ]
  ]
]

#v(0.1em)
#align(center)[#text(size: 8.5pt, fill: rgb("#999999"), style: "italic")[Figure 1 — Docker Compose orchestrates all three containers on a shared network.]]

// ═══════════════════════════════════════════════════════════
// 8. APPLICATION SCREENSHOTS
// ═══════════════════════════════════════════════════════════

#pagebreak()

#section-heading("8 · Application Screenshots")

#text(size: 10pt, fill: rgb("#555555"))[Below are screenshots from the running application, showing key pages and features.]

#v(0.5em)

// Landing / Login page
#block(
  width: 100%,
  inset: 10pt,
  radius: 6pt,
  stroke: 0.6pt + rgb("#e0e2e6"),
  fill: rgb("#fafafa"),
)[
  #text(size: 9pt, weight: "bold", fill: sjsu-blue)[Login Page] — The entry point for users with SJSU-branded split-panel layout.
  #v(0.3em)
  #align(center)[#image("../../landing page.png", width: 90%)]
]

#v(0.6em)

// Sign Up page
#block(
  width: 100%,
  inset: 10pt,
  radius: 6pt,
  stroke: 0.6pt + rgb("#e0e2e6"),
  fill: rgb("#fafafa"),
)[
  #text(size: 9pt, weight: "bold", fill: sjsu-blue)[Registration Page] — New users create an account before proceeding to onboarding.
  #v(0.3em)
  #align(center)[#image("../../sign up.png", width: 90%)]
]

#v(0.6em)

// Dashboard 1
#block(
  width: 100%,
  inset: 10pt,
  radius: 6pt,
  stroke: 0.6pt + rgb("#e0e2e6"),
  fill: rgb("#fafafa"),
)[
  #text(size: 9pt, weight: "bold", fill: sjsu-blue)[Dashboard — Overview] — Shows the daily workout plan, stat cards, calorie tracker, and targeted muscles.
  #v(0.3em)
  #align(center)[#image("../../alex 1.png", width: 90%)]
]

#v(0.6em)

// Dashboard 2
#block(
  width: 100%,
  inset: 10pt,
  radius: 6pt,
  stroke: 0.6pt + rgb("#e0e2e6"),
  fill: rgb("#fafafa"),
)[
  #text(size: 9pt, weight: "bold", fill: sjsu-blue)[Dashboard — Visualizations] — Weekly calorie bar chart and muscle group distribution pie chart.
  #v(0.3em)
  #align(center)[#image("../../alex 2.png", width: 90%)]
]

#v(1em)
#align(center)[
  #line(length: 30%, stroke: 0.8pt + sjsu-gold)
  #v(0.2em)
  #text(size: 8pt, fill: rgb("#aaaaaa"))[Team 8 · FitStart · CS 161 Spring 2026 · San José State University]
]
