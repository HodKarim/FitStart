import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";
import MuscleModelSlot from "../components/MuscleModelSlot";

function Dashboard() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [plan, setPlan] = useState(null);
  const [todayLog, setTodayLog] = useState(null);
  const [overview, setOverview] = useState(null);
  const [selectedExercise, setSelectedExercise] = useState(null);
  const [calorieInput, setCalorieInput] = useState("");
  const [loading, setLoading] = useState(true);

  const today = new Date().toISOString().split("T")[0];

  // Determine which day of the week to show from the plan
  const dayIndex = new Date().getDay(); // 0=Sun, 1=Mon...
  const dayNames = ["Sunday", "Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"];
  const todayName = dayNames[dayIndex];

  useEffect(() => {
    if (user && !user.onboardingComplete) {
      navigate("/onboarding");
      return;
    }
    fetchAll();
  }, [user]);

  const fetchAll = async () => {
    try {
      const [planRes, logRes, overviewRes] = await Promise.all([
        api.get("/plan/current").catch(() => null),
        api.get(`/log/${today}`).catch(() => null),
        api.get("/stats/overview").catch(() => null),
      ]);
      if (planRes) setPlan(planRes.data);
      if (logRes) setTodayLog(logRes.data);
      if (overviewRes) setOverview(overviewRes.data);
    } catch (err) {
      console.error("Dashboard fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  // Get today's exercises from the plan (week 1 for now)
  const getTodayExercises = () => {
    if (!plan?.weeks?.length) return [];
    const week = plan.weeks[0];
    const dayData = week.days.find((d) => d.day === todayName);
    return dayData?.exercises || [];
  };

  const todayExercises = getTodayExercises();

  const handleToggleExercise = async (exerciseName) => {
    const currentCompleted = todayLog?.exercisesCompleted || [];
    const exists = currentCompleted.find((e) => e.name === exerciseName);

    let updated;
    if (exists) {
      updated = currentCompleted.map((e) =>
        e.name === exerciseName ? { ...e, completed: !e.completed } : e
      );
    } else {
      updated = [...currentCompleted, { name: exerciseName, completed: true }];
    }

    try {
      const res = await api.post("/log", {
        date: today,
        exercisesCompleted: updated,
      });
      setTodayLog(res.data);
    } catch (err) {
      console.error("Toggle error:", err);
    }
  };

  const handleLogCalories = async () => {
    if (!calorieInput) return;
    try {
      const current = todayLog?.caloriesConsumed || 0;
      const res = await api.post("/log", {
        date: today,
        caloriesConsumed: current + Number(calorieInput),
      });
      setTodayLog(res.data);
      setCalorieInput("");
    } catch (err) {
      console.error("Calorie log error:", err);
    }
  };

  const isExerciseCompleted = (name) => {
    return todayLog?.exercisesCompleted?.find((e) => e.name === name)?.completed || false;
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">
          Welcome back, {user?.name?.split(" ")[0]}
        </h1>
        <p className="text-gray-500 mt-1">{todayName}, {new Date().toLocaleDateString()}</p>
      </div>

      {/* Overview Cards */}
      {overview && (
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <p className="text-sm text-gray-500">Current Streak</p>
            <p className="text-3xl font-bold text-primary-600 mt-1">{overview.streak} days</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <p className="text-sm text-gray-500">Current Weight</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">{overview.currentWeight} lbs</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <p className="text-sm text-gray-500">Goal Weight</p>
            <p className="text-3xl font-bold text-gray-800 mt-1">{overview.goalWeight} lbs</p>
          </div>
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5">
            <p className="text-sm text-gray-500">Progress</p>
            <p className="text-3xl font-bold text-green-600 mt-1">{overview.progressPercent}%</p>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Today's Exercises */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-lg font-semibold text-gray-800">Today's Exercises</h2>
            {plan && (
              <span className="text-xs bg-primary-50 text-primary-700 px-3 py-1 rounded-full font-medium">
                {plan.planName}
              </span>
            )}
          </div>

          {!plan ? (
            <p className="text-gray-400 text-sm">No active plan. Go to settings to generate one.</p>
          ) : todayExercises.length === 0 ? (
            <p className="text-gray-400 text-sm">Rest day! No exercises scheduled.</p>
          ) : (
            <div className="space-y-3">
              {todayExercises.map((ex, i) => (
                <div
                  key={i}
                  onClick={() => setSelectedExercise(ex)}
                  className={`flex items-center gap-4 p-4 rounded-lg border cursor-pointer transition ${
                    selectedExercise?.name === ex.name
                      ? "border-primary-300 bg-primary-50"
                      : "border-gray-100 hover:border-gray-200"
                  }`}
                >
                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      handleToggleExercise(ex.name);
                    }}
                    className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition ${
                      isExerciseCompleted(ex.name)
                        ? "bg-green-500 border-green-500 text-white"
                        : "border-gray-300"
                    }`}
                  >
                    {isExerciseCompleted(ex.name) && (
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path
                          fillRule="evenodd"
                          d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"
                          clipRule="evenodd"
                        />
                      </svg>
                    )}
                  </button>
                  <div className="flex-1">
                    <p
                      className={`font-medium ${
                        isExerciseCompleted(ex.name) ? "line-through text-gray-400" : "text-gray-800"
                      }`}
                    >
                      {ex.name}
                    </p>
                    <p className="text-sm text-gray-500">
                      {ex.sets && ex.reps && `${ex.sets} x ${ex.reps}`}
                      {ex.sets && !ex.reps && ex.duration && `${ex.sets} x ${ex.duration}`}
                      {!ex.sets && ex.duration && ex.duration}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-1">
                    {ex.muscleGroups?.map((mg) => (
                      <span key={mg} className="text-xs bg-gray-100 text-gray-600 px-2 py-0.5 rounded-full">
                        {mg}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Right Column */}
        <div className="space-y-6">
          {/* Calorie Logger */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
            <h2 className="text-lg font-semibold text-gray-800 mb-4">Calorie Log</h2>
            <div className="text-center mb-4">
              <p className="text-4xl font-bold text-gray-800">
                {todayLog?.caloriesConsumed || 0}
              </p>
              <p className="text-sm text-gray-500">
                of {plan?.dailyCalorieTarget || "—"} kcal target
              </p>
              {plan && (
                <div className="mt-2 w-full bg-gray-200 rounded-full h-2">
                  <div
                    className="bg-primary-500 h-2 rounded-full transition-all"
                    style={{
                      width: `${Math.min(
                        100,
                        ((todayLog?.caloriesConsumed || 0) / plan.dailyCalorieTarget) * 100
                      )}%`,
                    }}
                  ></div>
                </div>
              )}
            </div>
            <div className="flex gap-2">
              <input
                type="number"
                value={calorieInput}
                onChange={(e) => setCalorieInput(e.target.value)}
                placeholder="Add calories"
                className="flex-1 px-3 py-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-primary-500 focus:border-transparent outline-none"
              />
              <button
                onClick={handleLogCalories}
                className="px-4 py-2 bg-primary-600 text-white rounded-lg text-sm font-medium hover:bg-primary-700 transition"
              >
                Add
              </button>
            </div>
          </div>

          {/* 3D Model Slot */}
          <MuscleModelSlot muscleGroups={selectedExercise?.muscleGroups || []} />
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
