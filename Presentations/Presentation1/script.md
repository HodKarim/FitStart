# FitStart Presentation Script (~8 minutes, 9 slides)

---

## Slide 1 — Title (~15 sec)

Hey everyone, we're Aldridge and Hodo, Team 8. Our project is called **FitStart** — it's a beginner-friendly fitness web app. Let's jump in.

---

## Slide 2 — What is FitStart? (~45 sec)

So basically, FitStart is a web app built to help complete beginners start working out. A lot of people want to get into fitness but don't know where to start — that's who we're building this for.

On the tech side, we're using React on the frontend with Three.js for our 3D model, Node and Express on the backend, MongoDB for the database, and TailwindCSS for styling. Everything runs locally through Docker.

---

## Slide 3 — Who We Build For (~1 min)

Our target audience is beginners aged 18 to 30 — people who've never really worked out before.

On the left you can see the problems they face. There's way too much fitness info online and most of it is conflicting or aimed at advanced people. Beginners also don't really understand what muscles they're working. And a big one — it's really easy to quit when you're doing it alone.

On the right is how we solve each of those. We give them simple auto-generated plans so they don't have to think. We built a 3D muscle model so they can actually see and learn the muscles. And we have an accountability partner system to keep them going.

---

## Slide 4 — How FitStart Compares (~1 min)

We looked at two main competitors. MyFitnessPal is great for calorie tracking — they have the biggest food database out there. But they don't generate workout plans and they're not really built for beginners.

Fitbod is solid for workouts — they use AI to adapt plans over time and the interface is clean. But it targets more experienced users and you need a paid subscription.

FitStart fills the gap. We're designed specifically for beginners, we have the 3D muscle model which nobody else has, and we combine workout plans with calorie tracking — all for free.

---

## Slide 5 — Personalized Plans (~1 min)

Here's how the plan generation works. When you sign up, you go through a quick onboarding — height, weight, goal weight, activity level, and your fitness goal like losing weight or building muscle.

From that, we generate a full 4-week plan with exercises, sets, reps, and rest days. You also get a daily calorie target based on your TDEE. We have about 15 beginner exercises in the library — stuff like squats, push-ups, planks. And if your goals change, you can regenerate your plan anytime.

---

## Slide 6 — 3D Muscle Explorer (~1.5 min)

This is our core feature and Hodo's main focus. We have a full 3D anatomy model that runs right in the browser using Three.js and WebGL.

You can rotate it, zoom in, and click on any muscle. Each muscle mesh was segmented in Blender and then grouped into beginner-friendly categories — so like all three parts of the deltoid just show up as "Shoulders."

There's a full mapping pipeline — mesh to muscle group to exercises. When you hover, the muscle highlights. When you click, it selects and the side panel updates with a description, beginner tips, and suggested exercises.

The cool part is it connects to the workout builder. So you can learn about a muscle and then add an exercise for it directly to your plan. We've mapped over 15 muscle groups — biceps, shoulders, chest, core, glutes, quads, and more.

---

## Slide 7 — Dashboard & Tracking (~1 min)

The dashboard is where everything comes together. You see your workout for the day with exercises, sets, and reps. There's a calorie logger where you can log meals against your daily target.

We also have a mini 3D muscle view that shows which muscles today's workout targets. And there's a partner card to see your accountability partner and send nudges.

On the analytics side, we have charts for weight trends, calorie history, weekly performance, and muscle focus — plus an activity heatmap so you can see your consistency over time.

---

## Slide 8 — Accountability Partners (~1 min)

Last feature — accountability partners. The flow is pretty simple. You join a queue, get auto-matched with another user, and then you can send each other nudges.

There are three nudge types — encourage, check-in, and celebrate. You pick one, add a message, and send it. There's a tabbed inbox for sent and received nudges, and bell notifications when you get one.

The idea is that beginners quit a lot because they don't have support. This gives them a lightweight partner system without the pressure of social media — just simple check-ins to keep each other going.

---

## Slide 9 — Thank You (~15 sec)

That's FitStart. Thanks for listening — happy to take any questions.
