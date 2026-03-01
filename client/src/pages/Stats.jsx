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
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-primary-600"></div>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
      <h1 className="text-3xl font-bold text-gray-800 mb-8">Your Stats</h1>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Weight Trend */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Weight Trend</h2>
          {weightData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <LineChart data={weightData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis domain={["auto", "auto"]} tick={{ fontSize: 12 }} />
                <Tooltip />
                <Line
                  type="monotone"
                  dataKey="weight"
                  stroke="#2563eb"
                  strokeWidth={2}
                  dot={{ fill: "#2563eb", r: 4 }}
                />
              </LineChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-400">
              <p>No weight data yet. Complete a weekly check-in to see your trend.</p>
            </div>
          )}
        </div>

        {/* Calorie History */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Calorie History</h2>
          {calorieData.length > 0 ? (
            <ResponsiveContainer width="100%" height={280}>
              <BarChart data={calorieData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#f0f0f0" />
                <XAxis dataKey="date" tick={{ fontSize: 12 }} />
                <YAxis tick={{ fontSize: 12 }} />
                <Tooltip />
                <Bar dataKey="calories" fill="#3b82f6" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          ) : (
            <div className="h-64 flex items-center justify-center text-gray-400">
              <p>No calorie data yet. Start logging your meals on the dashboard.</p>
            </div>
          )}
        </div>

        {/* Activity Streaks */}
        <div className="lg:col-span-2 bg-white rounded-xl shadow-sm border border-gray-100 p-6">
          <h2 className="text-lg font-semibold text-gray-800 mb-4">Activity Log</h2>
          {streakData.length > 0 ? (
            <div className="flex flex-wrap gap-1.5">
              {streakData.map((day) => (
                <div
                  key={day.date}
                  title={`${day.date}: ${day.completed ? "Active" : "Inactive"}`}
                  className={`w-8 h-8 rounded-md flex items-center justify-center text-xs font-medium ${
                    day.completed
                      ? "bg-green-500 text-white"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {new Date(day.date).getDate()}
                </div>
              ))}
            </div>
          ) : (
            <div className="h-32 flex items-center justify-center text-gray-400">
              <p>No activity data yet. Complete exercises to build your streak.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default Stats;
