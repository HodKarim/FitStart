import { useState, useEffect } from "react";
import api from "../services/api";
import {
  LineChart,
  Line,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const CustomTooltip = ({ active, payload, label }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="bg-primary-800 text-white px-3 py-2 rounded-lg shadow-lg text-sm">
      <p className="font-medium">{label}</p>
      {payload.map((p, i) => (
        <p key={i} className="text-gold-300">{p.name}: <span className="font-bold text-white">{p.value}</span></p>
      ))}
    </div>
  );
};

function Stats() {
  const [weightData, setWeightData] = useState([]);
  const [calorieData, setCalorieData] = useState([]);
  const [streakData, setStreakData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  const fetchStats = async () => {
    try {
      const [weightRes, calorieRes, streakRes] = await Promise.all([
        api.get("/stats/weight").catch(() => ({ data: [] })),
        api.get("/stats/calories").catch(() => ({ data: [] })),
        api.get("/stats/streaks").catch(() => ({ data: [] })),
      ]);
      setWeightData(weightRes.data);
      setCalorieData(calorieRes.data);
      setStreakData(streakRes.data);
    } catch (err) {
      console.error("Stats fetch error:", err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-96">
        <div className="animate-spin rounded-full h-10 w-10 border-4 border-primary-200 border-t-primary-500"></div>
      </div>
    );
  }

  const EmptyState = ({ icon, title, subtitle }) => (
    <div className="h-64 flex flex-col items-center justify-center text-center px-4">
      <div className="w-14 h-14 rounded-2xl bg-gray-100 flex items-center justify-center mb-3">
        <svg className="w-7 h-7 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
          <path strokeLinecap="round" strokeLinejoin="round" d={icon} />
        </svg>
      </div>
      <p className="text-gray-600 font-medium">{title}</p>
      <p className="text-gray-400 text-sm mt-1">{subtitle}</p>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Your Stats</h1>
          <p className="text-gray-500 mt-1">Track your progress over time</p>
        </div>
        <div className="hidden sm:flex items-center gap-2 text-sm text-gray-500">
          <div className="w-3 h-3 rounded-full bg-primary-500"></div>
          <span>SJSU Blue</span>
          <div className="w-3 h-3 rounded-full bg-gold-500 ml-2"></div>
          <span>Spartan Gold</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weight Trend */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl bg-primary-50 flex items-center justify-center">
              <svg className="w-5 h-5 text-primary-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Weight Trend</h2>
              <p className="text-xs text-gray-500">From weekly check-ins</p>
            </div>
          </div>
          {weightData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={weightData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <YAxis domain={["auto", "auto"]} tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Line type="monotone" dataKey="weight" stroke="#0055A2" strokeWidth={2.5} dot={{ fill: "#0055A2", r: 4, strokeWidth: 2, stroke: "#fff" }} activeDot={{ r: 6, fill: "#E5A823" }} />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState icon="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" title="No weight data yet" subtitle="Complete a weekly check-in to track your weight trend" />
          )}
        </div>

        {/* Calorie History */}
        <div className="card p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl bg-gold-50 flex items-center justify-center">
              <svg className="w-5 h-5 text-gold-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" /></svg>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Calorie History</h2>
              <p className="text-xs text-gray-500">Daily intake tracking</p>
            </div>
          </div>
          {calorieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={calorieData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" vertical={false} />
                <XAxis dataKey="date" tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <YAxis tick={{ fontSize: 11, fill: "#6b7280" }} axisLine={false} tickLine={false} />
                <Tooltip content={<CustomTooltip />} />
                <Bar dataKey="calories" fill="#E5A823" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <EmptyState icon="M17.657 18.657A8 8 0 016.343 7.343S7 9 9 10c0-2 .5-5 2.986-7C14 5 16.09 5.777 17.656 7.343A7.975 7.975 0 0120 13a7.975 7.975 0 01-2.343 5.657z" title="No calorie data yet" subtitle="Start logging your meals on the Dashboard" />
          )}
        </div>

        {/* Activity Heatmap */}
        <div className="lg:col-span-2 card p-6">
          <div className="flex items-center gap-3 mb-5">
            <div className="w-9 h-9 rounded-xl bg-green-50 flex items-center justify-center">
              <svg className="w-5 h-5 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}><path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
            </div>
            <div>
              <h2 className="text-lg font-bold text-gray-900">Activity Heatmap</h2>
              <p className="text-xs text-gray-500">Your daily exercise consistency</p>
            </div>
          </div>
          {streakData.length > 0 ? (
            <div>
              <div className="flex flex-wrap gap-1.5">
                {streakData.map((day) => (
                  <div
                    key={day.date}
                    title={`${day.date}: ${day.completed ? "Active" : "Inactive"}`}
                    className={`w-9 h-9 rounded-lg flex items-center justify-center text-xs font-semibold transition-all duration-150 cursor-default ${
                      day.completed
                        ? "bg-primary-500 text-white shadow-sm"
                        : "bg-gray-100 text-gray-400 hover:bg-gray-200"
                    }`}
                  >
                    {new Date(day.date).getDate()}
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-4 mt-4 text-xs text-gray-500">
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-gray-100"></div>
                  <span>Inactive</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <div className="w-3 h-3 rounded bg-primary-500"></div>
                  <span>Active</span>
                </div>
              </div>
            </div>
          ) : (
            <EmptyState icon="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" title="No activity data yet" subtitle="Complete exercises to build your streak, Spartan!" />
          )}
        </div>
      </div>
    </div>
  );
}

export default Stats;
