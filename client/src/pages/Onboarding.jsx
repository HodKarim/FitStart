import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import api from "../services/api";

function Onboarding() {
  const { user, refreshUser } = useAuth();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    height: "",
    weight: "",
    goalWeight: "",
    activityLevel: "sedentary",
    fitnessGoal: "general_fitness",
  });

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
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
      navigate("/dashboard", { state: { isNewUser: true } });
    } catch (err) {
      setError(err.response?.data?.error || "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  if (user?.onboardingComplete) {
    navigate("/dashboard", { state: { isNewUser: true } });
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
        <form onSubmit={handleSubmit} className="bg-white rounded-2xl shadow-lg p-8 space-y-6 border border-gray-100">
          <div>
            <h2 className="text-2xl font-bold text-gray-900">Tell us about yourself</h2>
            <p className="text-gray-500 text-sm mt-1">We'll use this to build your personalized plan</p>
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 text-sm px-4 py-3 rounded-lg border border-red-100 flex items-center gap-2">
              <svg className="w-4 h-4 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd"/></svg>
              {error}
            </div>
          )}

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Height (inches)</label>
              <input type="number" name="height" value={form.height} onChange={handleChange} required min="36" max="96" className="input-field" placeholder="68" />
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1.5">Current Weight (lbs)</label>
              <input type="number" name="weight" value={form.weight} onChange={handleChange} required min="50" max="500" className="input-field" placeholder="180" />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Goal Weight (lbs)</label>
            <input type="number" name="goalWeight" value={form.goalWeight} onChange={handleChange} required min="50" max="500" className="input-field" placeholder="160" />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">Activity Level</label>
            <select name="activityLevel" value={form.activityLevel} onChange={handleChange} className="input-field bg-white">
              <option value="sedentary">Sedentary (little or no exercise)</option>
              <option value="light">Light (exercise 1-3 days/week)</option>
              <option value="moderate">Moderate (exercise 3-5 days/week)</option>
              <option value="active">Active (exercise 6-7 days/week)</option>
            </select>
          </div>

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
                  onClick={() => setForm({ ...form, fitnessGoal: goal.value })}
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
