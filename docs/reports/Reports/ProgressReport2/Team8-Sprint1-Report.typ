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
          text(size: 8pt, fill: rgb("#666666"), weight: "bold")[FitStart — Status Report · Sprint \#1],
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

// ─── Reusable helpers ───────────────────────────────────────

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

#let person-badge(name) = {
  let color = if name == "Aldridge" { sjsu-blue } else { sjsu-gold }
  box(
    inset: (x: 6pt, y: 2pt),
    radius: 8pt,
    fill: color.lighten(88%),
    stroke: 0.5pt + color.lighten(50%),
  )[#text(size: 6.5pt, weight: "bold", fill: color)[#name]]
}

// ─── Heading styles (so outline() picks them up) ────────────
#set heading(numbering: none)

#show heading.where(level: 1): it => {
  v(0.8em)
  block(
    width: 100%,
    inset: (left: 12pt, y: 6pt, right: 0pt),
    stroke: (left: 4pt + sjsu-gold),
    fill: gradient.linear(sjsu-blue.lighten(95%), white, angle: 0deg),
    radius: (right: 4pt),
  )[
    #text(size: 13pt, weight: "bold", fill: sjsu-blue)[#it.body]
  ]
  v(0.3em)
}

#show heading.where(level: 2): it => {
  v(0.8em)
  block(
    width: 100%,
    inset: (left: 12pt, y: 6pt, right: 0pt),
    stroke: (left: 4pt + sjsu-gold.lighten(20%)),
    fill: gradient.linear(sjsu-gold.lighten(93%), white, angle: 0deg),
    radius: (right: 4pt),
  )[
    #text(size: 12pt, weight: "bold", fill: sjsu-dark)[#it.body]
  ]
  v(0.3em)
}

// ═══════════════════════════════════════════════════════════
// TITLE BLOCK
// ═══════════════════════════════════════════════════════════

#block(
  width: 100%,
  inset: (x: 0pt, y: 0pt),
  radius: 10pt,
  clip: true,
)[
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
      #text(size: 24pt, weight: "bold", fill: white)[Status Report — Sprint \#1]
      #v(0.2em)
      #text(size: 12pt, fill: white.darken(15%))[FitStart — A Fitness Onboarding Platform]
    ]
  ]
  #block(width: 100%, height: 4pt, fill: gradient.linear(sjsu-gold, sjsu-gold.lighten(40%), sjsu-gold, angle: 0deg))[]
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
        #text(size: 9pt, weight: "bold", fill: sjsu-dark)[Sprint \#1]
      ],
      block(
        inset: (x: 10pt, y: 8pt),
        radius: 6pt,
        fill: white,
        width: 100%,
        stroke: 0.6pt + sjsu-blue.lighten(70%),
      )[
        #text(size: 7pt, fill: sjsu-blue, weight: "bold")[DATE] \
        #text(size: 9pt, weight: "bold", fill: sjsu-dark)[March 15, 2026]
      ],
    )
    #v(0.3em)
    #align(center)[#text(size: 7.5pt, fill: rgb("#999999"))[San José State University]]
  ]
]
#v(0.3em)

// ═══════════════════════════════════════════════════════════
// TABLE OF CONTENTS
// ═══════════════════════════════════════════════════════════

#block(
  width: 100%,
  inset: (x: 16pt, y: 14pt),
  radius: 8pt,
  fill: rgb("#f8f9fb"),
  stroke: 0.6pt + rgb("#e0e3ea"),
)[
  #text(size: 9pt, fill: sjsu-blue, weight: "bold", tracking: 1.5pt)[CONTENTS]
  #v(0.4em)
  #{
    let toc-items = (
      ("1 · Team Information", label("team-info")),
      ("2 · Product Backlog", label("backlog")),
      ("3 · Completed Tasks", label("completed")),
      ("4 · Incomplete / Moved to Next Sprint", label("incomplete")),
      ("5 · Individual Contributions", label("contributions")),
      ("6 · What Went Well", label("went-well")),
      ("7 · Issues & What Didn't Go Well", label("issues")),
      ("8 · Changes for Next Sprint", label("changes")),
      ("9 · Scrum Meetings", label("scrums")),
    )
    let appendix-items = (
      ("A · Next Sprint Goals", label("next-goals")),
      ("B · Application Screenshots", label("screenshots")),
    )

    for (title, lbl) in toc-items {
      block(inset: (y: 2.5pt))[
        #link(lbl)[#text(size: 9.5pt, weight: "bold", fill: sjsu-dark)[#title]]
        #box(width: 1fr, repeat[#text(size: 7pt, fill: rgb("#ccc"))[ · ]])
        #context link(lbl)[#text(size: 9pt, fill: sjsu-blue, weight: "bold")[#counter(page).at(lbl).first()]]
      ]
    }
    v(4pt)
    text(size: 7.5pt, fill: rgb("#aaa"), weight: "bold", tracking: 1pt)[APPENDIX]
    v(2pt)
    for (title, lbl) in appendix-items {
      block(inset: (left: 12pt, y: 2pt))[
        #link(lbl)[#text(size: 8.5pt, fill: rgb("#666"))[#title]]
        #box(width: 1fr, repeat[#text(size: 7pt, fill: rgb("#ddd"))[ · ]])
        #context link(lbl)[#text(size: 8.5pt, fill: sjsu-gold)[#counter(page).at(lbl).first()]]
      ]
    }
  }
]

// ═══════════════════════════════════════════════════════════
// 1. TEAM INFO
// ═══════════════════════════════════════════════════════════

= 1 · Team Information <team-info>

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
// 2. PRODUCT BACKLOG
// ═══════════════════════════════════════════════════════════

= 2 · Product Backlog <backlog>

#info-card(accent: sjsu-blue)[
  #text(size: 9pt, fill: rgb("#888888"), weight: "bold")[SHARED TASK TRACKER] \
  #v(0.2em)
  #text(size: 10pt)[Our product backlog is tracked in a shared Google Sheet. Each row has the task description, who it's assigned to, start date, and target completion date.] \
  #v(0.2em)
  #text(size: 9pt, fill: sjsu-blue)[#link("https://docs.google.com/spreadsheets/d/16zcPqdBljSJae5Ncn2yBx9_FSsy8GwGdfPJa3KwrHiQ/edit?usp=sharing")[View Product Backlog on Google Sheets ↗]]
]

// ═══════════════════════════════════════════════════════════
// 3. COMPLETED TASKS
// ═══════════════════════════════════════════════════════════

= 3 · Completed Tasks <completed>

#text(size: 10pt, fill: rgb("#555555"))[Everything we finished during Sprint \#1 (March 2 – 15). We broke features into smaller pieces so both members had clear assignments.]

#v(0.4em)

#{
  let items = (
    ("Notification schema + indexes", "Set up the Notification model in Mongoose. Added TTL and compound indexes so lookups stay fast.", "Aldridge"),
    ("Notification API routes", "Five Express endpoints — fetch all, unread count, generate, mark as read, and dismiss.", "Aldridge"),
    ("Notification generator service", "Checks for missed calorie logs, skipped exercises, streak milestones, and overdue weekly check-ins.", "Aldridge"),
    ("Notification bell component", "Bell icon in the navbar that polls every 60s, shows an unread count, and shakes when new ones come in.", "Aldridge"),
    ("Notification panel UI", "Dropdown panel with All / Unread filtering, bulk mark-read, dismiss, and pagination.", "Aldridge"),
    ("Notification item rendering", "Each type has its own icon and color. Shows relative timestamps and you can dismiss on hover.", "Aldridge"),
    ("Accountability Partner models", "Two new Mongoose schemas (AccountabilityPartner, Nudge) with indexes for quick lookups.", "Aldridge"),
    ("Accountability Partner routes", "Six endpoints: join, get current partner, send nudge, received nudges, sent nudges, and leave.", "Aldridge"),
    ("Auto-pairing logic", "When someone joins, they auto-match with whoever's already waiting. Handles odd user counts gracefully.", "Aldridge"),
    ("Nudge modal with reactions", "Modal with 10 reactions ranging from encouraging to tough love, plus an optional custom message.", "Aldridge"),
    ("Nudge history component", "Tabbed list of received and sent nudges with emoji badges and relative timestamps.", "Aldridge"),
    ("Dashboard integration", "Plugged the partner card into the dashboard next to the existing stat and calorie widgets.", "Aldridge"),
    ("Seed script updates", "Added partnership pairings, 11 sample nudges (all 10 types), and partner notifications to the seeder.", "Aldridge"),
    ("Partner nudge notifications", "When you nudge your partner they get a notification in their bell automatically.", "Aldridge"),
    ("Muscle group planning", "Studied major muscle groups and anatomy structure to decide how the model should be segmented in a way that stays accurate but beginner-friendly.", "Hodo"),
    ("3D mesh separation", "Separated the original full-body mesh into individual muscle group objects in Blender using edit mode tools.", "Hodo"),
    ("Geometry cleanup", "Cleaned up overlapping vertices, disconnected geometry, and other artifacts created during the separation process.", "Hodo"),
    ("Scene organization", "Renamed and organized muscle objects in the Blender scene hierarchy to make later frontend mapping easier.", "Hodo"),
    ("3D model export testing", "Tested export formats such as glTF and FBX to evaluate compatibility with browser-based rendering.", "Hodo"),
  )

  for (i, item) in items.enumerate() {
    let (title, desc, person) = item
    block(
      width: 100%,
      inset: (x: 12pt, y: 7pt),
      radius: 5pt,
      fill: if calc.rem(i, 2) == 0 { sjsu-blue.lighten(97%) } else { white },
      stroke: (left: 3pt + rgb("#16a34a"), rest: 0.4pt + rgb("#e8eaee")),
    )[
      #grid(
        columns: (auto, 1fr, auto, auto),
        gutter: 8pt,
        align: (center, left, center, center),
        block(
          width: 22pt,
          height: 22pt,
          radius: 11pt,
          fill: sjsu-blue,
          inset: 0pt,
        )[#align(center + horizon)[#text(size: 8pt, weight: "bold", fill: white)[#{i + 1}]]],
        [
          #text(size: 9.5pt, weight: "bold")[#title] \
          #text(size: 8.5pt, fill: rgb("#777777"))[#desc]
        ],
        person-badge(person),
        status-badge("DONE", rgb("#16a34a")),
      )
    ]
    v(2pt)
  }
}

// ═══════════════════════════════════════════════════════════
// 4. INCOMPLETE TASKS
// ═══════════════════════════════════════════════════════════

= 4 · Incomplete / Moved to Next Sprint <incomplete>

#text(size: 10pt, fill: rgb("#555555"))[These were on the board for Sprint \#1 but didn't get done. Carrying them into Sprint \#2.]

#v(0.4em)

#{
  let items = (
    ("3D model browser integration", "The Blender model was completed and separated into muscle groups, but browser integration was not finished. React Three Fiber setup and rendering in the React frontend still need to be implemented.", "Hodo"),
    ("Unit & integration tests", "We wanted to get features out first so tests didn't happen this sprint. Need to make this a priority next time.", "Both"),
  )

  for (i, item) in items.enumerate() {
    let (title, desc, person) = item
    block(
      width: 100%,
      inset: (x: 12pt, y: 8pt),
      radius: 5pt,
      fill: rgb("#fffbeb"),
      stroke: (left: 3pt + rgb("#f59e0b"), rest: 0.4pt + rgb("#fde68a")),
    )[
      #grid(
        columns: (auto, 1fr, auto, auto),
        gutter: 8pt,
        align: (center, left, center, center),
        block(
          width: 24pt,
          height: 24pt,
          radius: 12pt,
          fill: rgb("#f59e0b"),
          inset: 0pt,
        )[#align(center + horizon)[#text(size: 9pt, weight: "bold", fill: white)[#{i + 1}]]],
        [
          #text(size: 10pt, weight: "bold")[#title] \
          #text(size: 9pt, fill: rgb("#777777"))[#desc]
        ],
        person-badge(person),
        status-badge("MOVED", rgb("#f59e0b")),
      )
    ]
    v(2pt)
  }
}

// ═══════════════════════════════════════════════════════════
// 5. INDIVIDUAL CONTRIBUTIONS
// ═══════════════════════════════════════════════════════════

= 5 · Individual Contributions <contributions>

#grid(
  columns: (1fr, 1fr),
  gutter: 12pt,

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
      - Built the notification system end-to-end (backend + frontend)
      - Wrote the notification generator (streak, calorie, exercise detection)
      - Built the Accountability Partner feature from scratch
      - Made the nudge modal with 10 reaction types and custom messages
      - Wrote the auto-pairing logic for partner matching
      - Updated the seed script with demo partnerships and nudges
      - Wired the partner card and nudge history into the dashboard
    ]
  ],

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
    - Studied major muscle groups to determine how to segment the model accurately
    - Simplified the muscle grouping to keep the visualization non-intimidating and beginner-friendly
    - Separated the male and female meshes into individual muscle group objects
    - Cleaned up overlapping vertices and disconnected geometry after separation
    - Renamed and organized muscle objects in the Blender scene hierarchy
    - Tested glTF and FBX export formats for future web integration
    - Researched React Three Fiber as a rendering approach for the frontend
    ]
  ],
)

// ═══════════════════════════════════════════════════════════
// 6. WHAT WENT WELL
// ═══════════════════════════════════════════════════════════

= 6 · What Went Well <went-well>

#block(
  width: 100%,
  inset: (x: 14pt, y: 12pt),
  radius: 6pt,
  fill: rgb("#f0fdf4"),
  stroke: 1pt + rgb("#86efac"),
)[
  #grid(
    columns: (auto, 1fr),
    gutter: 12pt,
    align: (center, left),
    block(
      width: 28pt,
      height: 28pt,
      radius: 14pt,
      fill: rgb("#16a34a"),
      inset: 0pt,
    )[#align(center + horizon)[#text(size: 11pt, weight: "bold", fill: white)[1]]],
    [
      #text(size: 10.5pt, weight: "bold")[Got the entire notification system done in one sprint] \
      #text(size: 9.5pt, fill: rgb("#555555"))[Five notification types on the backend, a clean panel on the frontend with filtering and badges, and the seed script made testing a breeze. Went from nothing to fully working pretty fast.]
    ],
  )
]

#v(6pt)

#block(
  width: 100%,
  inset: (x: 14pt, y: 12pt),
  radius: 6pt,
  fill: rgb("#f0fdf4"),
  stroke: 1pt + rgb("#86efac"),
)[
  #grid(
    columns: (auto, 1fr),
    gutter: 12pt,
    align: (center, left),
    block(
      width: 28pt,
      height: 28pt,
      radius: 14pt,
      fill: rgb("#16a34a"),
      inset: 0pt,
    )[#align(center + horizon)[#text(size: 11pt, weight: "bold", fill: white)[2]]],
    [
      #text(size: 10.5pt, weight: "bold")[Accountability Partner feature clicked into place quickly] \
      #text(size: 9.5pt, fill: rgb("#555555"))[The partner matching, nudge reactions, and dashboard card all came together without too many headaches. Building backend first then frontend kept things way less messy.]
    ],
  )
]

#v(6pt)

#block(
  width: 100%,
  inset: (x: 14pt, y: 12pt),
  radius: 6pt,
  fill: rgb("#f0fdf4"),
  stroke: 1pt + rgb("#86efac"),
)[
  #grid(
    columns: (auto, 1fr),
    gutter: 12pt,
    align: (center, left),
    block(
      width: 28pt,
      height: 28pt,
      radius: 14pt,
      fill: rgb("#16a34a"),
      inset: 0pt,
    )[#align(center + horizon)[#text(size: 11pt, weight: "bold", fill: white)[3]]],
    [
      #text(size: 10.5pt, weight: "bold")[Regular scrum meetings kept us on the same page] \
      #text(size: 9.5pt, fill: rgb("#555555"))[Five meetings across the sprint was enough to catch problems early. The in-person one on March 9 was the most useful — we caught some UI bugs and reshuffled priorities on the spot.]
    ],
  )
]

// ═══════════════════════════════════════════════════════════
// 7. ISSUES
// ═══════════════════════════════════════════════════════════

= 7 · Issues & What Didn't Go Well <issues>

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
      #text(size: 10.5pt, weight: "bold")[3D model browser integration is still unfinished] \
      #text(size: 9.5pt, fill: rgb("#555555"))[The Blender modeling work is done, but we still have not completed rendering the muscle model in the browser. The main blocker is deciding and implementing the frontend rendering workflow with React Three Fiber.]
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
      #text(size: 10.5pt, weight: "bold")[Didn't write any tests] \
      #text(size: 9.5pt, fill: rgb("#555555"))[We wanted to get features working first so tests got put on the back burner. Manual testing was fine for now but we know that's not gonna cut it long-term.]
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
    )[#align(center + horizon)[#text(size: 11pt, weight: "bold", fill: white)[3]]],
    [
      #text(size: 10.5pt, weight: "bold")[Hard to find time for in-person meetings] \
      #text(size: 9.5pt, fill: rgb("#555555"))[Our class schedules only lined up once, so we could only do one face-to-face session. Virtual calls work but it's way harder to debug stuff together over a screen share.]
    ],
  )
]

// ═══════════════════════════════════════════════════════════
// 8. CHANGES FOR NEXT SPRINT
// ═══════════════════════════════════════════════════════════

= 8 · Changes for Next Sprint <changes>

#text(size: 10pt, fill: rgb("#555555"))[Things we're going to do differently in Sprint \#2.]

#v(0.4em)

#{
  let changes = (
    ("Lock in the 3D model approach by end of week 1", "Pick one (React Three Fiber or Unity WebGL) and stop going back and forth. We've wasted too much time undecided.", sjsu-blue),
    ("Write tests as we build, not after", "Add basic route tests alongside each new feature instead of saving them all for the end.", sjsu-gold),
    ("Try to meet in person at least twice", "The face-to-face session was way more productive so we want to make that happen more often.", sjsu-blue),
  )

  for (i, item) in changes.enumerate() {
    let (title, desc, accent) = item
    block(
      width: 100%,
      inset: (x: 12pt, y: 8pt),
      radius: 5pt,
      fill: accent.lighten(95%),
      stroke: (left: 3pt + accent, rest: 0.4pt + accent.lighten(70%)),
    )[
      #grid(
        columns: (auto, 1fr),
        gutter: 10pt,
        align: (center, left),
        block(
          width: 24pt,
          height: 24pt,
          radius: 12pt,
          fill: accent,
          inset: 0pt,
        )[#align(center + horizon)[#text(size: 9pt, weight: "bold", fill: white)[#{i + 1}]]],
        [
          #text(size: 10pt, weight: "bold")[#title] \
          #text(size: 9pt, fill: rgb("#777777"))[#desc]
        ],
      )
    ]
    v(2pt)
  }
}

// ═══════════════════════════════════════════════════════════
// 9. SCRUM MEETINGS
// ═══════════════════════════════════════════════════════════

= 9 · Scrum Meetings <scrums>

#text(size: 10pt, fill: rgb("#555555"))[We held *5 scrum meetings* during Sprint \#1 — 1 in person and 4 virtual. Both team members (Aldridge and Hodo) attended every single meeting, so attendance was *100%* across the board.]

#v(0.4em)

#{
  let meetings = (
    ("March 2", "Virtual", "Discord call", "Kicked off sprint 1. Split the work — Aldridge takes notifications and accountability partners, Hodo works on getting the 3D model web-ready.", "100%"),
    ("March 5", "Virtual", "Discord call", "Talked through notification system design. Decided on five notification types and how the generator should detect missed activity.", "100%"),
    ("March 7", "Virtual", "Discord call", "Quick check-in. Notification backend was mostly done, started on the frontend. Discussed how the partner pairing should work with odd numbers.", "100%"),
    ("March 9", "In Person", "SJSU", "Reviewed the notification UI together on one screen and tested the nudge modal. Decided to push unit tests to next sprint so we could focus on finishing features.", "100%"),
    ("March 15", "Virtual", "Discord call", "End-of-sprint review. Demoed notifications and the partner feature. Talked about what to tackle in sprint 2.", "100%"),
  )

  for (i, mtg) in meetings.enumerate() {
    let (date, mode, location, desc, attendance) = mtg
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
          #text(size: 10pt, weight: "bold")[#date] #h(6pt) #text(size: 8pt, fill: rgb("#999999"))[#location] \
          #text(size: 9pt, fill: rgb("#555555"))[#desc] \
          #text(size: 8pt, fill: rgb("#888888"))[Attendance: *#attendance* (2/2 members)]
        ],
        status-badge(mode, if is-virtual { sjsu-gold } else { sjsu-blue }),
      )
    ]
    v(2pt)
  }
}

// ═══════════════════════════════════════════════════════════
// APPENDIX
// ═══════════════════════════════════════════════════════════

#pagebreak()

#align(center)[
  #block(
    width: 60%,
    inset: (x: 0pt, y: 10pt),
    radius: 8pt,
    fill: gradient.linear(sjsu-dark, sjsu-blue, angle: 0deg),
  )[
    #text(size: 10pt, weight: "bold", fill: sjsu-gold, tracking: 2pt)[APPENDIX]
  ]
]

// ═══════════════════════════════════════════════════════════
// A. NEXT SPRINT GOALS
// ═══════════════════════════════════════════════════════════

== A · Next Sprint Goals <next-goals>

#text(size: 10pt, fill: rgb("#555555"))[What we're planning to work on in Sprint \#2.]

#v(0.3em)

#{
  let goals = (
    ("3D Muscle Visualization", "Get the interactive muscle model rendering in the browser and responding to exercise data.", "High"),
    ("Unit & Integration Tests", "Add test coverage for auth, plan, notification, and partner API routes.", "High"),
    ("Weekly Check-in Flow", "Build a UI for weekly weight updates so users can track their progress over time.", "Medium"),
    ("Stats Page Improvements", "More detailed analytics like workout frequency trends and goal progress charts.", "Medium"),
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
// B. APPLICATION SCREENSHOTS
// ═══════════════════════════════════════════════════════════

== B · Application Screenshots <screenshots>

#text(size: 10pt, fill: rgb("#555555"))[Screenshots from the running app showing the features we built this sprint.]

#v(0.5em)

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

#screenshot-card("Dashboard Header", "Nav bar with notification bell badge, user greeting, and stat cards for streak, weight, goal, and progress.", "dashboard-header.png")

#v(0.6em)

#screenshot-card("Notifications — All", "Dropdown panel showing all notifications including check-in reminders, calorie alerts, and exercise prompts.", "notifications-all.png", accent: sjsu-gold)

#v(0.6em)

#screenshot-card("Notifications — Unread Only", "Filtered to just unread notifications like the 14-day streak milestone and exercise reminder.", "notifications-unread.png")

#v(0.6em)

#screenshot-card("Notifications — Partner Nudges", "Nudge alerts from an accountability partner mixed in with other notification types.", "notifications-partner-nudge.png", accent: sjsu-gold)

#pagebreak()

#screenshot-card("Partner Card — Active", "Shows the paired partner, send nudge button, and received nudge history with different reaction types.", "partner-active-nudges.png")

#v(0.6em)

#screenshot-card("Nudge Modal", "10 reaction types from encouraging to tough love. User picked \"Don't slack!\" and added a custom message.", "nudge-modal.png", accent: sjsu-gold)

#v(0.6em)

#screenshot-card("Partner — Waiting", "What you see when you've joined the queue but nobody else is available yet.", "partner-pending.png")

#v(0.6em)

#screenshot-card("Partner — Join CTA", "The card shown to users who haven't opted into the accountability partner feature yet.", "partner-join-cta.png", accent: sjsu-gold)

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
