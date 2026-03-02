// ─── Page & Font Setup ──────────────────────────────────────
#set page(
  paper: "us-letter",
  margin: (top: 1.2in, bottom: 1in, left: 0.9in, right: 0.9in),
  header: context {
    if counter(page).get().first() > 1 [
      #block(
        width: 100%,
        inset: (x: 0pt, y: 0pt),
      )[
        #grid(
          columns: (auto, 1fr, auto),
          align: (left, center, right),
          gutter: 8pt,
          block(width: 3pt, height: 12pt, fill: rgb("#E5A823"), radius: 1pt)[],
          text(size: 8pt, fill: rgb("#666666"), weight: "bold")[FitStart — Progress Report \#1],
          text(size: 7.5pt, fill: rgb("#888888"))[CS 161 | San José State University],
        )
        #v(-0.1em)
        #line(length: 100%, stroke: (paint: gradient.linear(rgb("#0055A2"), rgb("#E5A823")), thickness: 0.8pt))
      ]
    ]
  },
  footer: context {
    set text(size: 8pt, fill: rgb("#999999"))
    align(center)[
      #box(inset: (x: 10pt, y: 3pt), radius: 8pt, fill: rgb("#f0f2f8"), stroke: 0.4pt + rgb("#ddd"))[
        #text(fill: rgb("#0055A2"), weight: "bold")[#counter(page).display()]
      ]
    ]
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
  v(0.8em)
  block(
    width: 100%,
    inset: (left: 12pt, y: 6pt, right: 0pt),
    stroke: (left: 4pt + sjsu-gold),
    fill: gradient.linear(sjsu-blue.lighten(95%), white, angle: 0deg),
    radius: (right: 4pt),
  )[
    #text(size: 13pt, weight: "bold", fill: sjsu-blue)[#title]
  ]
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

// Title banner with gradient
#block(
  width: 100%,
  inset: (x: 0pt, y: 0pt),
  radius: 10pt,
  clip: true,
)[
  // Dark blue banner
  #block(
    width: 100%,
    inset: (x: 24pt, top: 28pt, bottom: 16pt),
    fill: gradient.linear(sjsu-dark, sjsu-blue, angle: 0deg),
  )[
    #align(center)[
      #text(size: 10pt, weight: "bold", fill: sjsu-gold, tracking: 3pt)[TEAM 8]
      #v(0.1em)
      #line(length: 30%, stroke: 1.2pt + sjsu-gold.lighten(30%))
      #v(0.4em)
      #text(size: 24pt, weight: "bold", fill: white)[Progress Report \#1]
      #v(0.2em)
      #text(size: 12pt, fill: white.darken(15%))[FitStart — A Fitness Onboarding Platform]
    ]
  ]
  // Gold accent strip
  #block(width: 100%, height: 4pt, fill: gradient.linear(sjsu-gold, sjsu-gold.lighten(40%), sjsu-gold, angle: 0deg))[]
  // Info cards row
  #block(
    width: 100%,
    inset: (x: 16pt, top: 12pt, bottom: 14pt),
    fill: rgb("#f8f9fb"),
  )[
    #grid(
      columns: (1fr, 1fr, 1fr),
      gutter: 12pt,
      block(
        inset: (x: 10pt, y: 8pt),
        radius: 6pt,
        fill: white,
        width: 100%,
        stroke: 0.6pt + sjsu-blue.lighten(70%),
      )[
        #text(size: 7pt, fill: sjsu-blue, weight: "bold")[COURSE] \
        #text(size: 9pt, weight: "bold", fill: sjsu-dark)[CS 161 — Spring 2026]
      ],
      block(
        inset: (x: 10pt, y: 8pt),
        radius: 6pt,
        fill: white,
        width: 100%,
        stroke: 0.6pt + sjsu-gold.lighten(50%),
      )[
        #text(size: 7pt, fill: rgb("#b8860b"), weight: "bold")[SPRINT] \
        #text(size: 9pt, weight: "bold", fill: sjsu-dark)[Sprint \#1 — Week 5]
      ],
      block(
        inset: (x: 10pt, y: 8pt),
        radius: 6pt,
        fill: white,
        width: 100%,
        stroke: 0.6pt + sjsu-blue.lighten(70%),
      )[
        #text(size: 7pt, fill: sjsu-blue, weight: "bold")[DATE] \
        #text(size: 9pt, weight: "bold", fill: sjsu-dark)[March 1, 2026]
      ],
    )
    #v(0.3em)
    #align(center)[#text(size: 7.5pt, fill: rgb("#999999"))[San José State University]]
  ]
]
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

#text(size: 10pt, fill: rgb("#555555"))[Here is what the team got done during Week 5 (Sprint \#1).]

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
      fill: if calc.rem(i, 2) == 0 { sjsu-blue.lighten(97%) } else { white },
      stroke: (left: 3pt + rgb("#16a34a"), rest: 0.4pt + rgb("#e8eaee")),
    )[
      #grid(
        columns: (auto, 1fr, auto),
        gutter: 10pt,
        align: (center, left, center),
        block(
          width: 24pt,
          height: 24pt,
          radius: 12pt,
          fill: sjsu-blue,
          inset: 0pt,
        )[#align(center + horizon)[#text(size: 9pt, weight: "bold", fill: white)[#{i + 1}]]],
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
    radius: 6pt,
    clip: true,
    stroke: 0.6pt + sjsu-blue.lighten(60%),
  )[
    #block(width: 100%, height: 4pt, fill: sjsu-blue)[]
    #block(inset: 14pt)[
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
    ]
  ],

  // Hodo
  block(
    width: 100%,
    radius: 6pt,
    clip: true,
    stroke: 0.6pt + sjsu-gold.lighten(40%),
  )[
    #block(width: 100%, height: 4pt, fill: sjsu-gold)[]
    #block(inset: 14pt)[
      #text(size: 8pt, fill: rgb("#b8860b"), weight: "bold", tracking: 1pt)[HODO ABDULKARIM]
      #v(0.3em)
      #set text(size: 9.5pt)
      - Researched and got a detailed 3D human muscle anatomy asset
      - Imported the model into Blender and split major muscle groups into separate meshes
      - Renamed and organized the muscle objects so they can be highlighted dynamically in Unity
      - Optimized the mesh structure for WebGL performance and Unity integration
    ]
  ],
)

// ═══════════════════════════════════════════════════════════
// 4. SCRUM MEETINGS
// ═══════════════════════════════════════════════════════════

#section-heading("4 · Scrum Meetings")

#text(size: 10pt, fill: rgb("#555555"))[A total of *5 scrum meetings* have taken place so far — 2 in person and 3 virtual.]

#v(0.4em)

#{
  let meetings = (
    ("Meeting 1", "In Person", "We picked our project topic. Talked through a few fitness app ideas and landed on FitStart."),
    ("Meeting 2", "In Person", "Wrapped up the PRD. Went over the feature list, user flows, and success metrics together."),
    ("Meeting 3", "Virtual", "Decided to add a 3D muscle visualization feature. Looked into WebGL options and talked about how it would fit into the dashboard."),
    ("Meeting 4", "Virtual", "Laid out the three development tracks and split up the work. Track 1 (Auth + Dashboard + Data Visualization) went to Aldridge, Track 2 (Fitness Plan Generation) is shared between Aldridge and Hodo, and Track 3 (3D Muscle Model) went to Hodo."),
    ("Meeting 5", "Virtual", "Checked in on sprint progress and how to connect the 3D model. Went over how the model would get data from the backend through the muscleGroups prop."),
  )

  for (i, mtg) in meetings.enumerate() {
    let (title, mode, desc) = mtg
    let is-virtual = mode == "Virtual"
    block(
      width: 100%,
      inset: (x: 12pt, y: 8pt),
      radius: 5pt,
      fill: if is-virtual { light-gold } else { light-blue },
      stroke: (left: 3pt + if is-virtual { sjsu-gold } else { sjsu-blue }, rest: 0.4pt + if is-virtual { sjsu-gold.lighten(60%) } else { sjsu-blue.lighten(70%) }),
    )[
      #grid(
        columns: (auto, 1fr, auto),
        gutter: 10pt,
        align: (center, left, center),
        block(
          width: 24pt,
          height: 24pt,
          radius: 12pt,
          fill: if is-virtual { sjsu-gold } else { sjsu-blue },
          inset: 0pt,
        )[#align(center + horizon)[#text(size: 9pt, weight: "bold", fill: white)[#{i + 1}]]],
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

#block(
  width: 100%,
  inset: (x: 14pt, y: 12pt),
  radius: 6pt,
  fill: rgb("#fef2f2"),
  stroke: 1pt + rgb("#fca5a5"),
)[
  #grid(
    columns: (auto, 1fr),
    gutter: 12pt,
    align: (center, left),
    block(
      width: 28pt,
      height: 28pt,
      radius: 14pt,
      fill: rgb("#dc2626"),
      inset: 0pt,
    )[#align(center + horizon)[#text(size: 11pt, weight: "bold", fill: white)[1]]],
    [
      #text(size: 10.5pt, weight: "bold")[3D Muscle Model Integration] \
      #text(size: 9.5pt, fill: rgb("#555555"))[We are still figuring out how to get the 3D muscle group visualization working inside the React frontend. Finding a WebGL library that works well as a React component has been tricky. We have been looking into Three.js and React Three Fiber but have not settled on an approach yet.]
    ],
  )
]

#v(6pt)

#block(
  width: 100%,
  inset: (x: 14pt, y: 12pt),
  radius: 6pt,
  fill: rgb("#fef2f2"),
  stroke: 1pt + rgb("#fca5a5"),
)[
  #grid(
    columns: (auto, 1fr),
    gutter: 12pt,
    align: (center, left),
    block(
      width: 28pt,
      height: 28pt,
      radius: 14pt,
      fill: rgb("#dc2626"),
      inset: 0pt,
    )[#align(center + horizon)[#text(size: 11pt, weight: "bold", fill: white)[2]]],
    [
      #text(size: 10.5pt, weight: "bold")[3D Model Performance Concerns] \
      #text(size: 9.5pt, fill: rgb("#555555"))[The muscle anatomy model has a high polygon count, and putting it into a WebGL build could slow down page loads and use a lot of memory. We are worried this might make the app laggy on lower-end devices, so we will need to look into mesh optimization and lazy loading.]
    ],
  )
]

// ═══════════════════════════════════════════════════════════
// 6. NEXT SPRINT
// ═══════════════════════════════════════════════════════════

#section-heading("6 · Next Sprint Goals")

#text(size: 10pt, fill: rgb("#555555"))[What we plan to work on next in Sprint \#2.]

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
      inset: (x: 12pt, y: 8pt),
      radius: 5pt,
      fill: if calc.rem(i, 2) == 0 { rgb("#f8f9fb") } else { white },
      stroke: (left: 3pt + pcolor, rest: 0.4pt + rgb("#e8eaee")),
    )[
      #grid(
        columns: (auto, 1fr, auto),
        gutter: 10pt,
        align: (center, left, center),
        block(
          width: 24pt,
          height: 24pt,
          radius: 12pt,
          fill: pcolor.lighten(80%),
          inset: 0pt,
        )[#align(center + horizon)[#text(size: 9pt, weight: "bold", fill: pcolor)[#{i + 1}]]],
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

#text(size: 10pt, fill: rgb("#555555"))[FitStart runs on a three-tier setup. Everything is containerized with Docker Compose and the containers talk to each other on a shared network.]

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

// ─── Architecture Diagram ─────────────────────────────────

// Helper for a connection arrow with label
#let arrow-down(label, color) = {
  align(center)[
    #block(width: 2pt, height: 10pt, fill: color)
    #block(
      inset: (x: 10pt, y: 3pt),
      radius: 10pt,
      fill: color.lighten(85%),
      stroke: 0.6pt + color.lighten(40%),
    )[#text(size: 7pt, weight: "bold", fill: color)[#label]]
    #block(width: 2pt, height: 10pt, fill: color)
  ]
}

// Helper for a tech pill
#let tech-pill(name, color) = {
  box(
    inset: (x: 7pt, y: 4pt),
    radius: 4pt,
    fill: white,
    stroke: 0.5pt + color.lighten(50%),
  )[#text(size: 7.5pt, weight: "bold", fill: color)[#name]]
}

#align(center)[
  #block(
    width: 100%,
    inset: (x: 16pt, y: 18pt),
    radius: 10pt,
    fill: gradient.linear(rgb("#f8f9fc"), rgb("#f0f2f8"), angle: 180deg),
    stroke: 0.8pt + rgb("#d0d4de"),
  )[
    #align(center)[
      #text(size: 8pt, fill: rgb("#888888"), weight: "bold", tracking: 2pt)[SYSTEM ARCHITECTURE — DOCKER COMPOSE]
      #v(0.8em)

      // ── User Layer ──
      #block(
        width: 50%,
        inset: (x: 12pt, y: 8pt),
        radius: 20pt,
        fill: rgb("#f5f5f5"),
        stroke: 1pt + rgb("#cccccc"),
      )[
        #align(center)[
          #text(size: 14pt)[🌐]
          #h(6pt)
          #text(size: 9pt, weight: "bold", fill: rgb("#555555"))[Web Browser]
        ]
      ]

      #arrow-down("HTTP :5173", rgb("#888888"))

      // ── Docker boundary ──
      #block(
        width: 100%,
        inset: (x: 12pt, top: 10pt, bottom: 14pt),
        radius: 10pt,
        stroke: (paint: sjsu-blue.lighten(50%), thickness: 1.5pt, dash: "dashed"),
        fill: sjsu-blue.lighten(97%),
      )[
        #align(right)[#text(size: 7pt, fill: sjsu-blue.lighten(30%), weight: "bold")[docker-compose.yml]]
        #v(-0.2em)

        // ── Frontend Container ──
        #block(
          width: 100%,
          inset: (x: 14pt, y: 10pt),
          radius: 8pt,
          fill: sjsu-blue.lighten(92%),
          stroke: 1.2pt + sjsu-blue.lighten(50%),
        )[
          #grid(
            columns: (auto, 1fr),
            gutter: 12pt,
            align: (center + horizon, left),
            text(size: 18pt)[⚛],
            [
              #text(size: 8pt, fill: sjsu-blue, weight: "bold", tracking: 1pt)[CLIENT CONTAINER]
              #h(6pt)
              #box(inset: (x: 5pt, y: 2pt), radius: 8pt, fill: sjsu-blue.lighten(80%))[#text(size: 6.5pt, fill: sjsu-dark, weight: "bold")[:5173]]
              #v(0.3em)
              #tech-pill("React 18", sjsu-blue)
              #h(4pt)
              #tech-pill("Vite", sjsu-blue)
              #h(4pt)
              #tech-pill("TailwindCSS", sjsu-blue)
              #h(4pt)
              #tech-pill("Recharts", sjsu-blue)
              #h(4pt)
              #tech-pill("Axios", sjsu-blue)
            ],
          )
        ]

        #arrow-down("REST API · JSON", sjsu-gold)

        // ── Backend Container ──
        #block(
          width: 100%,
          inset: (x: 14pt, y: 10pt),
          radius: 8pt,
          fill: sjsu-gold.lighten(90%),
          stroke: 1.2pt + sjsu-gold.lighten(40%),
        )[
          #grid(
            columns: (auto, 1fr),
            gutter: 12pt,
            align: (center + horizon, left),
            text(size: 18pt)[🖥],
            [
              #text(size: 8pt, fill: rgb("#b8860b"), weight: "bold", tracking: 1pt)[SERVER CONTAINER]
              #h(6pt)
              #box(inset: (x: 5pt, y: 2pt), radius: 8pt, fill: sjsu-gold.lighten(75%))[#text(size: 6.5pt, fill: rgb("#7a5a00"), weight: "bold")[:3000]]
              #v(0.3em)
              #tech-pill("Express", rgb("#b8860b"))
              #h(4pt)
              #tech-pill("JWT Auth", rgb("#b8860b"))
              #h(4pt)
              #tech-pill("bcrypt", rgb("#b8860b"))
              #h(4pt)
              #tech-pill("Mongoose", rgb("#b8860b"))
              #v(0.3em)
              #text(size: 7.5pt, fill: rgb("#999999"))[Routes: #text(fill: rgb("#666"))[/auth · /plan · /log · /stats · /users · /exercises]]
            ],
          )
        ]

        #arrow-down("Mongoose ODM", rgb("#16a34a"))

        // ── Database Container ──
        #block(
          width: 100%,
          inset: (x: 14pt, y: 10pt),
          radius: 8pt,
          fill: rgb("#f0fdf4"),
          stroke: 1.2pt + rgb("#86efac"),
        )[
          #grid(
            columns: (auto, 1fr),
            gutter: 12pt,
            align: (center + horizon, left),
            text(size: 18pt)[🗄],
            [
              #text(size: 8pt, fill: rgb("#16a34a"), weight: "bold", tracking: 1pt)[DATABASE CONTAINER]
              #h(6pt)
              #box(inset: (x: 5pt, y: 2pt), radius: 8pt, fill: rgb("#dcfce7"))[#text(size: 6.5pt, fill: rgb("#166534"), weight: "bold")[:27017]]
              #v(0.3em)
              #tech-pill("MongoDB 7", rgb("#16a34a"))
              #h(8pt)
              #text(size: 7.5pt, fill: rgb("#999999"))[Collections: #text(fill: rgb("#666"))[Users · FitnessPlans · DailyLogs · WeeklyCheckIns]]
            ],
          )
        ]
      ]
    ]
  ]
]

#v(0.3em)
#align(center)[#text(size: 8.5pt, fill: rgb("#999999"), style: "italic")[Figure 1 — Here's how our system works: Docker Compose runs all three containers on a shared network. The client sends API calls to the server, which then reads from and writes to MongoDB.]]

// ═══════════════════════════════════════════════════════════
// 8. APPLICATION SCREENSHOTS
// ═══════════════════════════════════════════════════════════

#pagebreak()

#section-heading("8 · Application Screenshots")

#text(size: 10pt, fill: rgb("#555555"))[Screenshots from the running app. Each one shows a different page or feature.]

#v(0.5em)

// Screenshot helper
#let screenshot-card(title, desc, path, accent: sjsu-blue) = {
  block(
    width: 100%,
    radius: 8pt,
    clip: true,
    stroke: 0.6pt + accent.lighten(60%),
  )[
    #block(
      width: 100%,
      inset: (x: 12pt, y: 6pt),
      fill: accent.lighten(90%),
    )[
      #grid(
        columns: (auto, 1fr),
        gutter: 8pt,
        align: (center, left),
        block(width: 8pt, height: 8pt, radius: 4pt, fill: accent)[],
        [#text(size: 9.5pt, weight: "bold", fill: accent)[#title] #text(size: 9pt, fill: rgb("#666666"))[ — #desc]],
      )
    ]
    #block(inset: 8pt, width: 100%)[
      #align(center)[#image(path, width: 92%)]
    ]
  ]
}

#screenshot-card("Login Page", "Entry point with SJSU-branded split-panel layout", "../../landing page.png")

#v(0.6em)

#screenshot-card("Registration Page", "New users create an account before onboarding", "../../sign up.png", accent: sjsu-gold)

#v(0.6em)

#screenshot-card("Dashboard — Overview", "Daily workout plan, stat cards, calorie tracker, and targeted muscles", "../../alex 1.png")

#v(0.6em)

#screenshot-card("Dashboard — Visualizations", "Weekly calorie bar chart and muscle group distribution pie chart", "../../alex 2.png", accent: sjsu-gold)

#v(1.5em)
#block(
  width: 100%,
  inset: (x: 0pt, y: 12pt),
  radius: 8pt,
  fill: gradient.linear(sjsu-dark, sjsu-blue, angle: 0deg),
)[
  #align(center)[
    #text(size: 8.5pt, fill: sjsu-gold, weight: "bold", tracking: 1pt)[Team 8 · FitStart]
    #v(0.1em)
    #text(size: 7.5pt, fill: white.darken(20%))[CS 161 Spring 2026 · San José State University]
  ]
]
