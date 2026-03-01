// Exercise library — each exercise has muscle groups for Track 3 integration
const EXERCISE_LIBRARY = [
  { name: "Walking", duration: "30 min", sets: null, reps: null, muscleGroups: ["legs", "cardio"] },
  { name: "Jogging", duration: "20 min", sets: null, reps: null, muscleGroups: ["legs", "cardio"] },
  { name: "Bodyweight Squats", duration: null, sets: 3, reps: 12, muscleGroups: ["quads", "glutes", "hamstrings"] },
  { name: "Push-Ups", duration: null, sets: 3, reps: 10, muscleGroups: ["chest", "triceps", "shoulders"] },
  { name: "Lunges", duration: null, sets: 3, reps: 10, muscleGroups: ["quads", "glutes", "hamstrings"] },
  { name: "Plank", duration: "30 sec", sets: 3, reps: null, muscleGroups: ["core", "shoulders"] },
  { name: "Jumping Jacks", duration: "2 min", sets: 3, reps: null, muscleGroups: ["cardio", "legs", "shoulders"] },
  { name: "Bicycle Crunches", duration: null, sets: 3, reps: 15, muscleGroups: ["core", "obliques"] },
  { name: "Glute Bridges", duration: null, sets: 3, reps: 12, muscleGroups: ["glutes", "hamstrings", "core"] },
  { name: "Mountain Climbers", duration: "1 min", sets: 3, reps: null, muscleGroups: ["core", "cardio", "shoulders"] },
  { name: "Dumbbell Rows", duration: null, sets: 3, reps: 10, muscleGroups: ["back", "biceps"] },
  { name: "Shoulder Press", duration: null, sets: 3, reps: 10, muscleGroups: ["shoulders", "triceps"] },
  { name: "Burpees", duration: null, sets: 3, reps: 8, muscleGroups: ["cardio", "chest", "legs", "core"] },
  { name: "Calf Raises", duration: null, sets: 3, reps: 15, muscleGroups: ["calves"] },
  { name: "Stretch & Cool Down", duration: "10 min", sets: null, reps: null, muscleGroups: ["full_body"] },
];

// Simple TDEE estimation (Mifflin-St Jeor, male approximation for simplicity)
function estimateCalorieTarget(weight, height, activityLevel, fitnessGoal) {
  // weight in lbs, height in inches
  const weightKg = weight * 0.453592;
  const heightCm = height * 2.54;
  const age = 25; // default assumption

  // BMR = 10 * weight(kg) + 6.25 * height(cm) - 5 * age - 5
  const bmr = 10 * weightKg + 6.25 * heightCm - 5 * age;

  const multipliers = {
    sedentary: 1.2,
    light: 1.375,
    moderate: 1.55,
    active: 1.725,
  };

  const tdee = Math.round(bmr * (multipliers[activityLevel] || 1.2));

  const adjustments = {
    lose_weight: -500,
    build_muscle: 300,
    general_fitness: 0,
  };

  return Math.max(1200, tdee + (adjustments[fitnessGoal] || 0));
}

// Pick exercises based on goal
function pickExercises(fitnessGoal, activityLevel, count) {
  let pool;

  if (fitnessGoal === "lose_weight") {
    // Favor cardio + bodyweight
    pool = EXERCISE_LIBRARY.filter(
      (e) => e.muscleGroups.includes("cardio") || e.muscleGroups.includes("core") || e.muscleGroups.includes("legs")
    );
  } else if (fitnessGoal === "build_muscle") {
    // Favor strength
    pool = EXERCISE_LIBRARY.filter(
      (e) => !e.muscleGroups.includes("cardio") || e.name === "Burpees"
    );
  } else {
    pool = [...EXERCISE_LIBRARY];
  }

  // Shuffle and pick
  const shuffled = pool.sort(() => 0.5 - Math.random());
  return shuffled.slice(0, count);
}

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];

function generatePlan(user) {
  const { weight, height, activityLevel, fitnessGoal } = user;

  const dailyCalorieTarget = estimateCalorieTarget(weight, height || 68, activityLevel, fitnessGoal);

  // Determine workout days based on activity level
  const workoutDaysCount = {
    sedentary: 3,
    light: 4,
    moderate: 5,
    active: 6,
  };
  const numDays = workoutDaysCount[activityLevel] || 3;
  const exercisesPerDay = activityLevel === "sedentary" ? 3 : activityLevel === "active" ? 5 : 4;

  // Build 4 weeks
  const weeks = [];
  for (let w = 1; w <= 4; w++) {
    const days = [];
    for (let d = 0; d < 7; d++) {
      if (d < numDays) {
        const exercises = pickExercises(fitnessGoal, activityLevel, exercisesPerDay);
        // Always end with cooldown
        exercises.push(EXERCISE_LIBRARY[EXERCISE_LIBRARY.length - 1]);
        days.push({
          day: DAYS[d],
          exercises: exercises.map((e) => ({
            name: e.name,
            sets: e.sets,
            reps: e.reps,
            duration: e.duration,
            muscleGroups: e.muscleGroups,
          })),
        });
      } else {
        days.push({ day: DAYS[d], exercises: [{ name: "Rest Day", sets: null, reps: null, duration: null, muscleGroups: [] }] });
      }
    }
    weeks.push({ weekNumber: w, days });
  }

  const goalNames = {
    lose_weight: "Weight Loss",
    build_muscle: "Muscle Building",
    general_fitness: "General Fitness",
  };

  return {
    planName: `Beginner ${goalNames[fitnessGoal] || "Fitness"} - 4 Weeks`,
    dailyCalorieTarget,
    weeks,
  };
}

function getExerciseLibrary() {
  return EXERCISE_LIBRARY.map((e) => ({
    name: e.name,
    sets: e.sets,
    reps: e.reps,
    duration: e.duration,
    muscleGroups: e.muscleGroups,
  }));
}

module.exports = { generatePlan, getExerciseLibrary };
