import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function getGoalWeightOptions(currentWeight, fitnessGoal) {
  const w = Number(currentWeight);
  if (!w || w < 80) return [];

  switch (fitnessGoal) {
    case "lose_weight":
      return [
        { value: w - 2, label: `-2 lbs (${w - 2} lbs)`, desc: "Light cut", color: "bg-blue-50 border-blue-200" },
        { value: w - 4, label: `-4 lbs (${w - 4} lbs)`, desc: "Steady progress", color: "bg-primary-50 border-primary-200" },
        { value: w - 6, label: `-6 lbs (${w - 6} lbs)`, desc: "Moderate loss", color: "bg-primary-50 border-primary-300" },
        { value: w - 8, label: `-8 lbs (${w - 8} lbs)`, desc: "Aggressive but doable", color: "bg-gold-50 border-gold-300" },
        { value: w - 10, label: `-10 lbs (${w - 10} lbs)`, desc: "Maximum push", color: "bg-gold-50 border-gold-400" },
      ].filter((opt) => opt.value >= 80);

    case "build_muscle":
      return [
        { value: w + 1, label: `+1 lb (${w + 1} lbs)`, desc: "Lean gains", color: "bg-blue-50 border-blue-200" },
        { value: w + 2, label: `+2 lbs (${w + 2} lbs)`, desc: "Steady build", color: "bg-primary-50 border-primary-200" },
        { value: w + 3, label: `+3 lbs (${w + 3} lbs)`, desc: "Solid progress", color: "bg-primary-50 border-primary-300" },
        { value: w + 4, label: `+4 lbs (${w + 4} lbs)`, desc: "Ambitious bulk", color: "bg-gold-50 border-gold-300" },
        { value: w + 5, label: `+5 lbs (${w + 5} lbs)`, desc: "Maximum growth", color: "bg-gold-50 border-gold-400" },
      ].filter((opt) => opt.value <= 500);

    case "general_fitness":
    default:
      return [
        { value: w - 3, label: `-3 lbs (${w - 3} lbs)`, desc: "Slight cut", color: "bg-blue-50 border-blue-200" },
        { value: w - 1, label: `-1 lb (${w - 1} lbs)`, desc: "Trim down", color: "bg-primary-50 border-primary-200" },
        { value: w, label: `Maintain (${w} lbs)`, desc: "Stay where you are", color: "bg-gray-50 border-gray-200" },
        { value: w + 1, label: `+1 lb (${w + 1} lbs)`, desc: "Slight bulk", color: "bg-primary-50 border-primary-300" },
        { value: w + 3, label: `+3 lbs (${w + 3} lbs)`, desc: "Build up", color: "bg-gold-50 border-gold-300" },
      ];
  }
}

function Onboarding() {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [fieldErrors, setFieldErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    height: "",
    weight: "",
    goalWeight: "",
    activityLevel: "sedentary",
    fitnessGoal: "general_fitness",
  });

  const goalOptions = useMemo(
    () => getGoalWeightOptions(form.weight, form.fitnessGoal),
    [form.weight, form.fitnessGoal]
  );

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    // clear field error when user types
    if (fieldErrors[name]) {
      setFieldErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const validate = () => {
    const errors = {};
    const h = Number(form.height);
    const w = Number(form.weight);

    if (!form.height || h < 48 || h > 96) {
      errors.height = "Height must be between 48 and 96 inches";
    }
    if (!form.weight || w < 80 || w > 500) {
      errors.weight = "Weight must be between 80 and 500 lbs";
    }
    if (!form.goalWeight) {
      errors.goalWeight = "Please select a goal weight";
    }
    return errors;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const errors = validate();
    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      return;
    }
    setLoading(true);
    try {
      await api.put("/users/profile", {
        height: Number(form.height),
        weight: Number(form.weight),
        goalWeight: Number(form.goalWeight),
        activityLevel: form.activityLevel,
        fitnessGoal: form.fitnessGoal,
      });
      await api.post("/plan/generate");
      await refreshUser();
      navigate("/dashboard");
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (user?.onboardingComplete) {
    navigate("/dashboard");
    return null;
  }

  const steps = ["Account", "Profile", "Plan"];

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Top banner */}
      <div className="bg-primary-800 py-6">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <div className="flex items-center justify-center gap-2.5 mb-4">
            <div className="w-8 h-8 bg-gold-500 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-primary-900" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 10V3L4 14h7v7l9-11h-7z" />
              </svg>
            </div>
            <span className="text-xl font-bold text-white tracking-tight">
              Fit<span className="text-gold-400">Start</span>
            </span>
          </div>
          {/* Step indicators */}
          <div className="flex items-center justify-center gap-3 mt-4">
            {steps.map((step, i) => (
              <div key={step} className="flex items-center gap-3">
                <div className="flex items-center gap-2">
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${
                    i < 1 ? "bg-gold-500 text-primary-900" :
                    i === 1 ? "bg-white text-primary-800 ring-2 ring-gold-400" :
                    "bg-primary-600 text-primary-300"
                  }`}>
                    {i < 1 ? (
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd"/></svg>
                    ) : i + 1}
                  </div>
                  <span className={`text-sm font-medium ${i <= 1 ? "text-white" : "text-primary-300"}`}>{step}</span>
                </div>
                {i < steps.length - 1 && (
                  <div className={`w-12 h-0.5 ${i < 1 ? "bg-gold-500" : "bg-primary-600"}`}></div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Form */}
      <div className="max-w-lg mx-auto px-4 -mt-2 pb-12">
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8 space-y-5 border border-gray-100">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Tell us about yourself</h2>
            <p className="text-gray-500 text-sm mt-1">We&apos;ll use this to build your personalized plan</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg border border-red-100 flex items-center gap-2">
              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/></svg>
              {error}
            </div>
          )}

          {/* Height */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Height (inches)</label>
              <input type="number" name="height" value={form.height} onChange={handleChange} min="48" max="96" className={`input-field ${fieldErrors.height ? "border-red-300 focus:border-red-500 focus:ring-red-200" : ""}`} placeholder="68" />
              {fieldErrors.height && <p className="text-red-500 text-xs mt-1">{fieldErrors.height}</p>}
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Current Weight (lbs)</label>
              <input type="number" name="weight" value={form.weight} onChange={handleChange} min="80" max="500" className={`input-field ${fieldErrors.weight ? "border-red-300 focus:border-red-500 focus:ring-red-200" : ""}`} placeholder="180" />
              {fieldErrors.weight && <p className="text-red-500 text-xs mt-1">{fieldErrors.weight}</p>}
            </div>
          </div>

          {/* Activity Level */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Activity Level</label>
            <select name="activityLevel" value={form.activityLevel} onChange={handleChange} className="input-field bg-white">
              <option value="sedentary">Sedentary (little or no exercise)</option>
              <option value="light">Light (exercise 1-3 days/week)</option>
              <option value="moderate">Moderate (exercise 3-5 days/week)</option>
              <option value="active">Active (exercise 6-7 days/week)</option>
            </select>
          </div>

          {/* Fitness Goal */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Fitness Goal</label>
            <div className="grid grid-cols-3 gap-3">
              {[
                { value: "lose_weight", label: "Lose Weight", icon: "M19 14l-7 7m0 0l-7-7m7 7V3" },
                { value: "build_muscle", label: "Build Muscle", icon: "M5 10l7-7m0 0l7 7m-7-7v18" },
                { value: "general_fitness", label: "General Fitness", icon: "M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" },
              ].map((goal) => (
                <button
                  key={goal.value}
                  type="button"
                  onClick={() => {
                    setForm((prev) => ({ ...prev, fitnessGoal: goal.value }));
                    // reset goal weight when goal changes
                    setForm((prev) => ({ ...prev, fitnessGoal: goal.value, goalWeight: "" }));
                  }}
                  className={`p-4 rounded-xl border-2 text-center transition-all duration-200 ${
                    form.fitnessGoal === goal.value
                      ? "border-primary-500 bg-primary-50 text-primary-700"
                      : "border-gray-200 hover:border-gray-300 text-gray-600"
                  }`}
                >
                  <svg className={`w-6 h-6 mx-auto mb-2 ${form.fitnessGoal === goal.value ? "text-primary-500" : "text-gray-400"}`} fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d={goal.icon} />
                  </svg>
                  <span className="text-xs font-semibold">{goal.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Smart Goal Weight Selector */}
          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label className="block text-sm font-semibold text-gray-700">Your 4-Week Goal</label>
              {!form.weight && <span className="text-xs text-gray-400">Enter weight first</span>}
            </div>
            <p className="text-gray-400 text-xs mb-2">Based on your current weight and fitness goal — these targets are realistic for a 4-week plan</p>

            {form.weight && Number(form.weight) >= 80 ? (
              <div className="space-y-2">
                {goalOptions.map((opt) => (
                  <button
                    key={opt.value}
                    type="button"
                    onClick={() => {
                      setForm((prev) => ({ ...prev, goalWeight: String(opt.value) }));
                      setFieldErrors((prev) => ({ ...prev, goalWeight: "" }));
                    }}
                    className={`w-full flex items-center gap-3 p-3 rounded-xl border-2 transition-all duration-200 text-left ${
                      Number(form.goalWeight) === opt.value
                        ? "border-primary-500 bg-primary-50"
                        : `${opt.color} hover:border-gray-300`
                    }`}
                  >
                    <div className={`w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0 ${
                      Number(form.goalWeight) === opt.value ? "border-primary-500 bg-primary-500" : "border-gray-300"
                    }`}>
                      {Number(form.goalWeight) === opt.value && (
                        <div className="w-2 h-2 rounded-full bg-white" />
                      )}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className={`font-semibold text-sm ${Number(form.goalWeight) === opt.value ? "text-primary-700" : "text-gray-800"}`}>
                        {opt.label}
                      </p>
                      <p className="text-gray-500 text-xs">{opt.desc}</p>
                    </div>
                    {form.fitnessGoal === "lose_weight" && (
                      <svg className="w-4 h-4 text-blue-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                      </svg>
                    )}
                    {form.fitnessGoal === "build_muscle" && (
                      <svg className="w-4 h-4 text-green-500 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                        <path strokeLinecap="round" strokeLinejoin="round" d="M5 10l7-7m0 0l7 7m-7-7v18" />
                      </svg>
                    )}
                  </button>
                ))}
              </div>
            ) : (
              <div className="bg-gray-50 border-2 border-dashed border-gray-200 rounded-xl p-6 text-center">
                <p className="text-gray-400 text-sm">Enter your current weight to see realistic 4-week goal options</p>
              </div>
            )}
            {fieldErrors.goalWeight && <p className="text-red-500 text-xs mt-1">{fieldErrors.goalWeight}</p>}
          </div>

          <button type="submit" disabled={loading} className="btn-gold w-full py-3.5 text-base">
            {loading ? (
              <span className="flex items-center justify-center gap-2">
                <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
                Generating your plan...
              </span>
            ) : (
              <span className="flex items-center justify-center gap-2">
                Generate My Plan
                <svg className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5m0 0l-5 5m5-5H6" /></svg>
              </span>
            )}
          </button>
        </form>
      </div>
    </div>
  );
}

export default Onboarding;
