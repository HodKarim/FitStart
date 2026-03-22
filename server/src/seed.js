// seed script — populates db with 3 demo users + data
// run: node src/seed.js
const mongoose = require("mongoose");
const bcrypt = require("bcrypt");
const connectDB = require("./config/db");
const User = require("./models/User");
const FitnessPlan = require("./models/FitnessPlan");
const DailyLog = require("./models/DailyLog");
const WeeklyCheckIn = require("./models/WeeklyCheckIn");
const { generatePlan } = require("./services/planGenerator");
const Notification = require("./models/Notification");
const AccountabilityPartner = require("./models/AccountabilityPartner");
const Nudge = require("./models/Nudge");

// date string N days ago
function daysAgo(n) {
  const d = new Date();
  d.setDate(d.getDate() - n);
  return d.toISOString().split("T")[0];
}

// random int between min and max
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
  await Notification.deleteMany({});
  await AccountabilityPartner.deleteMany({});
  await Nudge.deleteMany({});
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

    // 5. seed some notifications (mix of read + unread)
    const sampleNotifications = [
      {
        userId: user._id,
        type: "plan_generated",
        title: "Your plan is ready!",
        message: `Your personalized "${plan.planName}" has been created. Check your dashboard to get started!`,
        read: true,
        metadata: { planName: plan.planName },
        createdAt: new Date(daysAgo(demo.daysOfData)),
      },
      {
        userId: user._id,
        type: "streak_milestone",
        title: "7-day streak!",
        message: "You've been consistent for 7 days straight. Keep up the amazing work!",
        read: true,
        metadata: { streakCount: 7 },
        createdAt: new Date(daysAgo(Math.max(demo.daysOfData - 7, 1))),
      },
      {
        userId: user._id,
        type: "weekly_checkin",
        title: "Weekly check-in time",
        message: "It's been a week — log your current weight and how you're feeling to stay on track.",
        read: false,
        createdAt: new Date(daysAgo(1)),
      },
      {
        userId: user._id,
        type: "reminder_calories",
        title: "Log your meals!",
        message: "You haven't logged any calories today. Staying consistent with tracking is key to reaching your goals!",
        read: false,
        createdAt: new Date(daysAgo(0)),
      },
      {
        userId: user._id,
        type: "reminder_exercise",
        title: "Time to move!",
        message: "You haven't completed any exercises today. Even a short walk counts — get moving!",
        read: false,
        createdAt: new Date(daysAgo(0)),
      },
    ];

    // extra streak notif for users w/ enough history
    if (demo.daysOfData >= 14) {
      sampleNotifications.push({
        userId: user._id,
        type: "streak_milestone",
        title: "14-day streak!",
        message: "Two weeks of consistency! You're building a real habit. Keep it going!",
        read: false,
        metadata: { streakCount: 14 },
        createdAt: new Date(daysAgo(Math.max(demo.daysOfData - 14, 0))),
      });
    }

    await Notification.insertMany(sampleNotifications);
    console.log(`  Notifications: ${sampleNotifications.length}`);

    console.log(`  Login: ${demo.email} / ${demo.password}`);
  }

  // 6. seed accountability partnerships + nudges
  const allUsers = await User.find({}).lean();
  const alex = allUsers.find((u) => u.email === "alex@sjsu.edu");
  const priya = allUsers.find((u) => u.email === "priya@sjsu.edu");
  const jordan = allUsers.find((u) => u.email === "jordan@sjsu.edu");

  // alex <-> priya = active partnership
  const partnership = await AccountabilityPartner.create({
    user1: alex._id,
    user2: priya._id,
    status: "active",
    createdAt: new Date(daysAgo(14)),
  });
  console.log("\nPartnership: Alex <-> Priya (active)");

  // jordan = pending (waiting for a match)
  await AccountabilityPartner.create({
    user1: jordan._id,
    user2: null,
    status: "pending",
    createdAt: new Date(daysAgo(2)),
  });
  console.log("Partnership: Jordan (pending — waiting for partner)");

  // seed nudges across the full spectrum so every reaction type shows up
  const nudgeData = [
    // encouraging nudges from priya -> alex
    { senderId: priya._id, receiverId: alex._id, reaction: "great_job", message: "Saw your streak — amazing!", daysAgo: 5 },
    { senderId: priya._id, receiverId: alex._id, reaction: "on_fire", message: "", daysAgo: 4 },
    { senderId: priya._id, receiverId: alex._id, reaction: "keep_going", message: "Almost at 30 days!", daysAgo: 2 },
    { senderId: priya._id, receiverId: alex._id, reaction: "you_got_this", message: "", daysAgo: 1 },
    // tough love nudges from priya -> alex
    { senderId: priya._id, receiverId: alex._id, reaction: "did_you_workout", message: "Haven't seen you log today...", daysAgo: 3 },
    { senderId: priya._id, receiverId: alex._id, reaction: "no_excuses", message: "", daysAgo: 0 },
    // nudges from alex -> priya (mix of encouraging + tough)
    { senderId: alex._id, receiverId: priya._id, reaction: "lets_crush_it", message: "Leg day today let's go", daysAgo: 6 },
    { senderId: alex._id, receiverId: priya._id, reaction: "push_harder", message: "You slacked yesterday!", daysAgo: 4 },
    { senderId: alex._id, receiverId: priya._id, reaction: "step_it_up", message: "", daysAgo: 3 },
    { senderId: alex._id, receiverId: priya._id, reaction: "dont_slack", message: "Where are your logs??", daysAgo: 1 },
    { senderId: alex._id, receiverId: priya._id, reaction: "great_job", message: "Hit a new PR?!", daysAgo: 0 },
  ];

  for (const n of nudgeData) {
    await Nudge.create({
      partnershipId: partnership._id,
      senderId: n.senderId,
      receiverId: n.receiverId,
      reaction: n.reaction,
      message: n.message,
      createdAt: new Date(daysAgo(n.daysAgo)),
    });
  }
  console.log(`Nudges seeded: ${nudgeData.length} (all reaction types covered)`);

  // add partner_nudge notifications for alex (received nudges)
  const partnerNotifs = [
    { userId: alex._id, title: "Nudge from Priya", message: "Priya is checking in on you. Don't skip today!", read: false, createdAt: new Date(daysAgo(0)) },
    { userId: alex._id, title: "Nudge from Priya", message: "Priya is checking in on you. Don't skip today!", read: true, createdAt: new Date(daysAgo(1)) },
    { userId: priya._id, title: "Nudge from Alex", message: "Alex is checking in on you. Don't skip today!", read: false, createdAt: new Date(daysAgo(0)) },
  ];
  for (const pn of partnerNotifs) {
    await Notification.create({ ...pn, type: "partner_nudge", metadata: { partnerName: pn.title.split("from ")[1] } });
  }
  console.log(`Partner notifications: ${partnerNotifs.length}`);

  console.log("\n✅ Seed complete! Demo accounts:");
  console.log("  1. alex@sjsu.edu    / password123  (Weight Loss — 28 days, paired with Priya)");
  console.log("  2. priya@sjsu.edu   / password123  (Muscle Building — 21 days, paired with Alex)");
  console.log("  3. jordan@sjsu.edu  / password123  (General Fitness — 14 days, waiting for partner)");
  console.log("\nPartnership flows to test:");
  console.log("  • Alex/Priya: active pair with sent+received nudges (all 10 reaction types)");
  console.log("  • Jordan: pending state (waiting for accountability partner)");
  console.log("  • New user: register fresh account -> 'Find My Partner' CTA");

  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed error:", err);
  process.exit(1);
});
