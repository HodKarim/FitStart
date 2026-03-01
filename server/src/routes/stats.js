const express = require("express");
const DailyLog = require("../models/DailyLog");
const WeeklyCheckIn = require("../models/WeeklyCheckIn");
const FitnessPlan = require("../models/FitnessPlan");
const User = require("../models/User");
const auth = require("../middleware/auth");

const router = express.Router();

// GET /api/stats/overview
router.get("/overview", auth, async (req, res) => {
  try {
    const user = await User.findById(req.userId).select("-passwordHash");
    const plan = await FitnessPlan.findOne({ userId: req.userId, status: "active" });

    // Count consecutive days with logs (streak)
    const logs = await DailyLog.find({ userId: req.userId })
      .sort({ date: -1 })
      .limit(60);

    let streak = 0;
    const today = new Date().toISOString().split("T")[0];
    const sortedDates = logs.map((l) => l.date).sort().reverse();

    for (let i = 0; i < sortedDates.length; i++) {
      const expected = new Date();
      expected.setDate(expected.getDate() - i);
      const expectedStr = expected.toISOString().split("T")[0];
      if (sortedDates[i] === expectedStr) {
        streak++;
      } else {
        break;
      }
    }

    // Weight progress
    const startWeight = user.weight || 0;
    const goalWeight = user.goalWeight || startWeight;
    const latestCheckIn = await WeeklyCheckIn.findOne({ userId: req.userId })
      .sort({ createdAt: -1 });
    const currentWeight = latestCheckIn ? latestCheckIn.currentWeight : startWeight;

    const totalToLose = startWeight - goalWeight;
    const lost = startWeight - currentWeight;
    const progressPercent = totalToLose > 0 ? Math.round((lost / totalToLose) * 100) : 0;

    res.json({
      streak,
      currentWeight,
      goalWeight,
      progressPercent: Math.max(0, Math.min(100, progressPercent)),
      activePlan: plan ? { id: plan._id, name: plan.planName, dailyCalorieTarget: plan.dailyCalorieTarget } : null,
    });
  } catch (err) {
    console.error("Stats overview error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/stats/weight
router.get("/weight", auth, async (req, res) => {
  try {
    const checkIns = await WeeklyCheckIn.find({ userId: req.userId })
      .sort({ createdAt: 1 });

    const data = checkIns.map((c) => ({
      date: c.createdAt.toISOString().split("T")[0],
      weight: c.currentWeight,
    }));

    res.json(data);
  } catch (err) {
    console.error("Weight stats error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/stats/calories
router.get("/calories", auth, async (req, res) => {
  try {
    const logs = await DailyLog.find({ userId: req.userId })
      .sort({ date: -1 })
      .limit(30);

    const data = logs
      .map((l) => ({
        date: l.date,
        calories: l.caloriesConsumed,
      }))
      .reverse();

    res.json(data);
  } catch (err) {
    console.error("Calories stats error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

// GET /api/stats/streaks
router.get("/streaks", auth, async (req, res) => {
  try {
    const logs = await DailyLog.find({ userId: req.userId })
      .sort({ date: -1 })
      .limit(90);

    const data = logs.map((l) => ({
      date: l.date,
      completed: l.exercisesCompleted.some((e) => e.completed),
    }));

    res.json(data);
  } catch (err) {
    console.error("Streaks stats error:", err);
    res.status(500).json({ error: "Server error" });
  }
});

module.exports = router;
