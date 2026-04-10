// ─── Page & Font Setup ──────────────────────────────────────
#set page(
  paper: "us-letter",
  margin: (top: 0.7in, bottom: 0.72in, left: 0.68in, right: 0.68in),
  header: context {
    if counter(page).get().first() > 1 [
      #block(width: 100%)[
        #grid(
          columns: (auto, 1fr, auto),
          align: (left, center, right),
          gutter: 8pt,
          block(width: 3pt, height: 12pt, fill: rgb("#E5A823"), radius: 1pt)[],
          text(size: 8pt, fill: rgb("#666666"), weight: "bold")[FitStart — Sprint \#2 Summary Report],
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

#set text(font: "Segoe UI", size: 9.4pt, fill: rgb("#333333"))
#set par(leading: 0.49em, justify: true)

// ─── SJSU Colors ────────────────────────────────────────────
#let sjsu-blue = rgb("#0055A2")
#let sjsu-gold = rgb("#E5A823")
#let sjsu-dark = rgb("#002f59")
#let light-blue = rgb("#e8f0fa")
#let light-gold = rgb("#fdf6e3")

// ─── Reusable helpers ───────────────────────────────────────

#let info-card(body, accent: sjsu-blue) = {
  body
}

#let status-badge(label, color) = {
  text(size: 7.8pt, weight: "bold", fill: color)[(#label)]
}

#let highlight-item(n, title, desc, accent: sjsu-blue) = {
  [
    #text(size: 8.7pt, weight: "bold", fill: accent)[#n. #title] \
    #text(size: 8.2pt, fill: rgb("#555555"))[#desc]
  ]
}

// ─── Heading styles ─────────────────────────────────────────
#set heading(numbering: "1")

#show heading.where(level: 1): it => {
  v(0.12em)
  text(size: 10.8pt, weight: "bold", fill: sjsu-blue)[#counter(heading).display(it.numbering) · #it.body]
  v(0.03em)
}

#let section-subhead(label) = {
  text(size: 8.3pt, weight: "bold", fill: sjsu-dark, tracking: 0.5pt)[#label]
}

#text(size: 15.2pt, weight: "bold", fill: sjsu-dark)[Sprint \#2 Summary Report]
#text(size: 8.7pt, weight: "bold", fill: sjsu-blue)[Team 8]
#text(size: 8.5pt, fill: rgb("#555555"))[FitStart]
#text(size: 8.5pt, fill: rgb("#555555"))[CS 161 (Spring 2026)]
#text(size: 8.5pt, fill: rgb("#555555"))[Aldridge Fonseca (Lead)]
#text(size: 8.5pt, fill: rgb("#555555"))[Hodo Abdulkarim]
#v(0.08em)

// ═══════════════════════════════════════════════════════════
// 1. DELTA CHANGES
// ═══════════════════════════════════════════════════════════

= Delta Changes from Sprint #1 to Sprint #2 <delta>

#section-subhead[SPRINT SHIFT SUMMARY]
#v(0.12em)

#{
  let deltas = (
    ("Sprint window", "Sprint #2 ran from March 16 to April 5 and gave us a longer implementation window than the earlier setup-focused work. This sprint was used to turn prior preparation into working features."),
    ("Focus change", "Sprint #1 was mainly preparation and architecture, while Sprint #2 emphasized implementation and integration. The team spent more time finishing user-facing flows instead of planning groundwork."),
    ("3D track progression", "3D muscle work moved from Blender preparation into real browser integration and interaction in the frontend. This was the first sprint where model behavior became directly testable inside the app."),
    ("User-visible progress", "Analytics and tracking became more visible through expanded stats and progress-focused UI updates. Users can now see clearer trends instead of only raw log entries."),
  )

  for (i, item) in deltas.enumerate() {
    let (title, desc) = item
    highlight-item(i + 1, title, desc, accent: sjsu-blue)
    v(0.2pt)
  }
}

// ═══════════════════════════════════════════════════════════
// 2. TARGETS FOR SPRINT #2
// ═══════════════════════════════════════════════════════════

= What Was Targeted for Completion in Sprint #2 <targets>

#{
  let items = (
    ("React Three Fiber integration", "Integrate the 3D muscle model into the React frontend with a stable render pipeline. The goal was to make rendering reliable enough for repeated interaction testing."),
    ("Model loading in browser", "Load and render the .glb model in browser with consistent mesh availability. We specifically targeted predictable load behavior across different sessions."),
    ("Muscle interaction", "Enable click and hover interaction on individual muscle groups while keeping selection state consistent. This included validating mesh targeting and event handling behavior."),
    ("Visual highlighting", "Show clear highlight feedback for selected muscles so interactions are obvious to users. We targeted behavior that remains readable even during quick repeated clicks."),
    ("Data mapping", "Map selected muscle groups to tips and exercise recommendation data for users. This mapping was needed so the 3D view could drive practical workout guidance."),
    ("Starter muscle UI", "Build a basic UI panel for muscle details and exercise guidance next to the 3D model. The panel was meant to prove end-to-end information flow from selection to display."),
    ("Basic workout flow", "Support adding selected exercises into an early workout-plan flow. This created a bridge between 3D exploration and plan-building actions."),
    ("Stats expansion", "Continue analytics work for weight, calories, streaks, and weekly summary trends. We aimed to make progress tracking more visible and easier to interpret."),
  )

  for (i, it) in items.enumerate() {
    let (title, desc) = it
    highlight-item(i + 1, title, desc, accent: if calc.rem(i, 2) == 0 { sjsu-blue } else { sjsu-gold })
    v(0.4pt)
  }
}

// ═══════════════════════════════════════════════════════════
// 3. WENT WELL / DIDN'T GO WELL
// ═══════════════════════════════════════════════════════════

= What Went Well and What Didn't Go Well <well-and-not>

#section-subhead[WHAT WENT WELL]
#v(0.2em)

#{
  let wins = (
    ("Blender prep paid off", "Meshes were already separated and named consistently, which reduced integration friction. This let us spend more time on interaction quality instead of file cleanup."),
    ("React Three Fiber was effective", "After setup stabilization, rendering and interaction behaved reliably inside React. Once this clicked, iteration speed improved significantly for the 3D track."),
    ("3D-to-UI mapping worked", "Mesh-name mapping to muscle data made interaction flow and UI updates cleaner. It also reduced logic duplication across components."),
    ("Selection and highlight behavior landed", "Core selection and highlight logic was implemented and became usable for demos. Users can now see immediate feedback when interacting with muscles."),
    ("Stats progress was visible", "Stats routes and charts added clear user-facing progress during Sprint #2. The dashboard now better reflects daily and weekly effort."),
  )

  for (i, win) in wins.enumerate() {
    let (title, desc) = win
    highlight-item(i + 1, title, desc, accent: rgb("#16a34a"))
    v(0.4pt)
  }
}

#v(0.25em)
#section-subhead[WHAT DIDN'T GO WELL]
#v(0.2em)

#{
  let misses = (
    ("R3F setup took longer than expected", "Understanding the rendering pipeline and integration details required extra ramp-up time. This pushed some polish tasks later in the sprint."),
    ("Interaction debugging was heavy", "Mesh click and hover behavior required repeated debugging and validation. Small naming and targeting mismatches caused recurring edge cases."),
    ("Performance needed extra work", "Model complexity introduced optimization tradeoffs we had to manage. We had to balance visual detail against interaction smoothness."),
    ("State sync was complex", "Syncing 3D interaction with React state and UI was harder than standard frontend flows. Keeping model state and panel state aligned took additional passes."),
  )

  for (i, miss) in misses.enumerate() {
    let (title, desc) = miss
    highlight-item(i + 1, title, desc, accent: rgb("#dc2626"))
    v(0.4pt)
  }
}

// ═══════════════════════════════════════════════════════════
// 4. IMPROVEMENTS NEXT TIME
// ═══════════════════════════════════════════════════════════

= What Will the Team Do Next Time (Improvements) <improvements>

#section-subhead[IMPROVEMENT PLAN]
#v(0.2em)

#{
  let improvements = (
    ("Smaller integration milestones", "Break 3D work into tighter stages: render, interact, data mapping, then polish. This helps us catch blockers earlier instead of near sprint close."),
    ("Earlier model validation", "Test model imports and mesh interactivity in the first few days of the sprint. Early validation reduces rework risk in later feature steps."),
    ("Better debug checkpoints", "Add explicit checkpoints for mesh IDs, material updates, and UI-state synchronization. This gives us clearer pass/fail signals during implementation."),
    ("Earlier optimization window", "Reserve optimization time earlier rather than waiting until sprint end. That should reduce final-week pressure and bug carry-over."),
  )

  for (i, imp) in improvements.enumerate() {
    let (title, desc) = imp
    highlight-item(i + 1, title, desc, accent: sjsu-gold)
    v(0.4pt)
  }
}

// ═══════════════════════════════════════════════════════════
// 5. MEET-UP FREQUENCY
// ═══════════════════════════════════════════════════════════

= What Was the Frequency of Team Meet-Ups <meetups>

#section-subhead[MEET-UP SUMMARY]
#v(0.05em)
#text(size: 8.4pt, fill: rgb("#555555"))[We met every 2 to 3 days using a mix of virtual and in-person check-ins, with full attendance from both members.] 
#v(0.08em)

#table(
  columns: (14%, 14%, 12%, 48%, 12%),
  inset: (x: 4pt, y: 2.5pt),
  stroke: 0.4pt + rgb("#d7dce5"),
  align: (left, center, center, left, center),

  table.cell(fill: sjsu-blue)[#text(size: 8pt, weight: "bold", fill: white)[Date]],
  table.cell(fill: sjsu-blue)[#text(size: 8pt, weight: "bold", fill: white)[Mode]],
  table.cell(fill: sjsu-blue)[#text(size: 8pt, weight: "bold", fill: white)[Place]],
  table.cell(fill: sjsu-blue)[#text(size: 8pt, weight: "bold", fill: white)[Discussion]],
  table.cell(fill: sjsu-blue)[#text(size: 8pt, weight: "bold", fill: white)[Att.]],

  table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt)[Mar 16]], table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt, fill: sjsu-gold, weight: "bold")[Virtual]], table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt)[Discord]], table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt)[Kickoff and task breakdown for 3D integration and stats.]], table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt)[100%]],
  table.cell()[#text(size: 7.9pt)[Mar 18]], table.cell()[#text(size: 7.9pt, fill: sjsu-gold, weight: "bold")[Virtual]], table.cell()[#text(size: 7.9pt)[Discord]], table.cell()[#text(size: 7.9pt)[Checked model loading progress and interaction milestones.]], table.cell()[#text(size: 7.9pt)[100%]],
  table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt)[Mar 21]], table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt, fill: sjsu-blue, weight: "bold")[In Person]], table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt)[SJSU]], table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt)[Debugged highlighting behavior and reviewed UI updates.]], table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt)[100%]],
  table.cell()[#text(size: 7.9pt)[Mar 24]], table.cell()[#text(size: 7.9pt, fill: sjsu-gold, weight: "bold")[Virtual]], table.cell()[#text(size: 7.9pt)[Discord]], table.cell()[#text(size: 7.9pt)[Reviewed blockers, reprioritized tasks, and validated mapping flow.]], table.cell()[#text(size: 7.9pt)[100%]],
  table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt)[Mar 27]], table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt, fill: sjsu-blue, weight: "bold")[In Person]], table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt)[SJSU]], table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt)[Focused on rendering smoothness and interaction edge cases.]], table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt)[100%]],
  table.cell()[#text(size: 7.9pt)[Mar 30]], table.cell()[#text(size: 7.9pt, fill: sjsu-gold, weight: "bold")[Virtual]], table.cell()[#text(size: 7.9pt)[Discord]], table.cell()[#text(size: 7.9pt)[Sprint review, backlog cleanup, and next task alignment.]], table.cell()[#text(size: 7.9pt)[100%]],
  table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt)[Apr 2]], table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt, fill: sjsu-blue, weight: "bold")[In Person]], table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt)[SJSU]], table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt)[Checked remaining issues and discussed Sprint #3 targets.]], table.cell(fill: rgb("#f8fafc"))[#text(size: 7.9pt)[100%]],
  table.cell()[#text(size: 7.9pt)[Apr 5]], table.cell()[#text(size: 7.9pt, fill: sjsu-gold, weight: "bold")[Virtual]], table.cell()[#text(size: 7.9pt)[Discord]], table.cell()[#text(size: 7.9pt)[Sprint closeout review and final Sprint #3 planning.]], table.cell()[#text(size: 7.9pt)[100%]],
)

// ═══════════════════════════════════════════════════════════
// 6. PROBLEMS ENCOUNTERED
// ═══════════════════════════════════════════════════════════

= Problems Encountered During Sprint #2 <problems>

#{
  let issues = (
    ("Mesh identification", "Some imported .glb meshes were harder to access consistently than expected. We had to spend time normalizing identifiers and selection behavior."),
    ("Highlight material updates", "Dynamically changing mesh materials for visual feedback required careful handling. Incorrect update order could break expected highlight states."),
    ("Export consistency", "Keeping all muscle groups selectable and properly mapped after export needed extra checks. A few export differences created mismatch issues across iterations."),
    ("Rendering tradeoffs", "Balancing smooth performance with richer 3D interaction required continuous tuning. We adjusted complexity to keep interactions responsive on regular laptops."),
  )

  for (i, issue) in issues.enumerate() {
    let (title, desc) = issue
    highlight-item(i + 1, title, desc, accent: rgb("#dc2626"))
    v(0.4pt)
  }
}

// ═══════════════════════════════════════════════════════════
// 7. TARGETS FOR SPRINT #3
// ═══════════════════════════════════════════════════════════

= What Is Being Targeted for Sprint #3 <sprint3>

#{
  let goals = (
    ("Muscle Explorer UI/UX", "Improve page structure, clarity, and overall usability for first-time users. We want the explorer to feel easier to navigate during plan creation."),
    ("Plan generation linkage", "Fully connect muscle selection to workout plan generation flow. This should make the 3D interaction directly useful instead of only visual."),
    ("Multi-muscle highlighting", "Support compound exercises by highlighting multiple muscles at once. This will better match real exercise targeting patterns."),
    ("Performance optimization", "Improve render efficiency and interaction smoothness under normal usage. We plan to reduce lag during repeated hover and click actions."),
    ("Better visual feedback", "Add labels, stronger hover states, and clearer active cues across the 3D view. The goal is to make selection state obvious at a glance."),
    ("Backend plan integration", "Connect selected muscles to backend-generated fitness plans end-to-end. This completes the loop from interaction to personalized recommendations."),
  )

  for (i, goal) in goals.enumerate() {
    let (title, desc) = goal
    highlight-item(i + 1, title, desc, accent: sjsu-blue)
    v(0.4pt)
  }
}

// ═══════════════════════════════════════════════════════════
// 8. TASK LIST LINK
// ═══════════════════════════════════════════════════════════

= Include a Link to Task List <backlog-link>

#text(size: 9pt)[Our sprint task list is maintained in a shared Google Sheet with assigned person, sprint, status, dates, and notes.] \
#box(
  inset: (x: 8pt, y: 4pt),
  radius: 4pt,
  fill: sjsu-blue.lighten(88%),
  stroke: 0.6pt + sjsu-blue.lighten(45%),
)[
  #link("https://docs.google.com/spreadsheets/d/16zcPqdBljSJae5Ncn2yBx9_FSsy8GwGdfPJa3KwrHiQ/edit?usp=sharing")[
    #text(size: 9.2pt, weight: "bold", fill: sjsu-blue)[Open Sprint Task Tracker (Google Sheets) ↗]
  ]
]
