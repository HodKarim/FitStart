/**
 * Seed script — creates 3 demo users with realistic fitness data
 * Run: node src/seed.js
 */
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const connectDB = require("./config/db");
const User = require("./models/User");
const FitnessPlan = require("./models/FitnessPlan");
const DailyLog = require("./models/DailyLog");
const WeeklyCheckIn = require("./models/WeeklyCheckIn");
const { generatePlan } = require("./services/planGenerator");

// Helper: date string N days ago
function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split("T")[0];
}

// Helper: random int between min and max
function rand(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

const DEMO_USERS = [
  {
    email: "alex@sjsu.edu",
    password: "password123",
    name: "Alex Martinez",
    height: 70,
    weight: 195,
    goalWeight: 170,
    activityLevel: "moderate",
    fitnessGoal: "lose_weight",
    // 28 days of data, steady weight loss, good adherence
    daysOfData: 28,
    weightTrend: [195, 193, 191, 189],
    calorieRange: [1600, 2100],
    completionRate: 0.85, // 85% exercise completion
  },
  {
    email: "priya@sjsu.edu",
    password: "password123",
    name: "Priya Sharma",
    height: 64,
    weight: 130,
    goalWeight: 140,
    activityLevel: "active",
    fitnessGoal: "build_muscle",
    // 21 days of data, gaining muscle weight
    daysOfData: 21,
    weightTrend: [130, 132, 133],
    calorieRange: [2200, 2800],
    completionRate: 0.92,
  },
  {
    email: "jordan@sjsu.edu",
    password: "password123",
    name: "Jordan Lee",
    height: 68,
    weight: 160,
    goalWeight: 155,
    activityLevel: "light",
    fitnessGoal: "general_fitness",
    // 14 days of data, just started
    daysOfData: 14,
    weightTrend: [160, 159],
    calorieRange: [1800, 2300],
    completionRate: 0.65,
  },
];

async function seed() {
  await connectDB();
  console.log("Connected to MongoDB. Seeding...\n");

  // Clear existing data
  await User.deleteMany({});
  await FitnessPlan.deleteMany({});
  await DailyLog.deleteMany({});
  await WeeklyCheckIn.deleteMany({});
  console.log("Cleared existing data.");

  for (const demo of DEMO_USERS) {
    console.log(`\nCreating user: ${demo.name} (${demo.email})`);

    // 1. Create user
    const passwordHash = await bcrypt.hash(demo.password, 10);
    const user = await User.create({
      email: demo.email,
      passwordHash,
      name: demo.name,
      height: demo.height,
      weight: demo.weight,
      goalWeight: demo.goalWeight,
      activityLevel: demo.activityLevel,
      fitnessGoal: demo.fitnessGoal,
      onboardingComplete: true,
    });

    // 2. Generate fitness plan
    const planData = generatePlan(user);
    const plan = await FitnessPlan.create({
      userId: user._id,
      ...planData,
      status: "active",
      startDate: new Date(daysAgo(demo.daysOfData)),
    });
    console.log(`  Plan: ${plan.planName} (${plan.dailyCalorieTarget} kcal/day)`);

    // 3. Create daily logs
    const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
    let logsCreated = 0;

    for (let i = demo.daysOfData; i >= 0; i--) {
      const dateStr = daysAgo(i);
      const dateObj = new Date(dateStr);
      const dayName = dayNames[dateObj.getDay()];

      // Find today's exercises from plan
      const week = plan.weeks[0];
      const dayData = week.days.find((d) => d.day === dayName);
      const exercises = dayData?.exercises || [];

      // Decide if this day has a log (skip some random days for realism)
      if (Math.random() > 0.12) { // ~88% of days have logs
        const exercisesCompleted = exercises
          .filter((ex) => ex.name !== "Rest Day")
          .map((ex) => ({
            name: ex.name,
            completed: Math.random() < demo.completionRate,
          }));

        const calories = rand(demo.calorieRange[0], demo.calorieRange[1]);

        await DailyLog.create({
          userId: user._id,
          date: dateStr,
          caloriesConsumed: calories,
          exercisesCompleted,
        });
        logsCreated++;
      }
    }
    console.log(`  Daily logs: ${logsCreated}`);

    // 4. Create weekly check-ins (weight trend)
    const weeksOfData = Math.ceil(demo.daysOfData / 7);
    for (let w = 0; w < demo.weightTrend.length && w < weeksOfData; w++) {
      const checkInDate = new Date(daysAgo(demo.daysOfData - w * 7));
      await WeeklyCheckIn.create({
        userId: user._id,
        planId: plan._id,
        weekNumber: w + 1,
        currentWeight: demo.weightTrend[w],
        feeling: rand(3, 5),
        createdAt: checkInDate,
      });
    }
    console.log(`  Weekly check-ins: ${demo.weightTrend.length}`);
    console.log(`  Login: ${demo.email} / ${demo.password}`);
  }

  console.log("\n✅ Seed complete! Demo accounts:");
  console.log("  1. alex@sjsu.edu    / password123  (Weight Loss — 28 days of progress)");
  console.log("  2. priya@sjsu.edu   / password123  (Muscle Building — 21 days, high adherence)");
  console.log("  3. jordan@sjsu.edu  / password123  (General Fitness — 14 days, new user)");

  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
