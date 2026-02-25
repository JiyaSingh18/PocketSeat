import { motion } from "motion/react";
import { TrendingUp, Clock, Calendar } from "lucide-react";

export function AnalyticsScreen() {
  const weeklyData = [
    { day: "Mon", weight: 68.2, sessions: 3 },
    { day: "Tue", weight: 70.5, sessions: 2 },
    { day: "Wed", weight: 72.1, sessions: 4 },
    { day: "Thu", weight: 69.8, sessions: 2 },
    { day: "Fri", weight: 72.4, sessions: 5 },
    { day: "Sat", weight: 71.0, sessions: 3 },
    { day: "Sun", weight: 73.2, sessions: 1 },
  ];

  const maxWeight = Math.max(
    ...weeklyData.map((d) => d.weight),
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-6 pt-6 pb-24"
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-white text-2xl mb-1">Analytics</h1>
        <p className="text-slate-400 text-sm">
          Usage insights & history
        </p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-2 gap-4 mb-6">
        <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5 shadow-xl">
          <TrendingUp className="w-5 h-5 text-emerald-500 mb-2" />
          <div className="text-white text-2xl mb-1">73.2kg</div>
          <div className="text-slate-400 text-xs">
            Peak Today
          </div>
        </div>
        <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5 shadow-xl">
          <Clock className="w-5 h-5 text-blue-500 mb-2" />
          <div className="text-white text-2xl mb-1">4.2h</div>
          <div className="text-slate-400 text-xs">Today</div>
        </div>
      </div>

      {/* Weekly Weight Chart */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-3xl p-6 mb-6 shadow-2xl">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h3 className="text-white mb-1">Weekly Overview</h3>
            <p className="text-slate-400 text-sm">
              Weight distribution
            </p>
          </div>
          <Calendar className="w-5 h-5 text-slate-400" />
        </div>

        {/* Chart */}
        <div className="flex items-end justify-between gap-2 h-40 mb-4">
          {weeklyData.map((data, i) => (
            <div
              key={data.day}
              className="flex-1 flex flex-col items-center gap-2"
            >
              <motion.div
                initial={{ height: 0 }}
                animate={{
                  height: `${(data.weight / maxWeight) * 100}%`,
                }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="w-full bg-gradient-to-t from-emerald-500 to-emerald-400 rounded-t-lg relative group"
              >
                {/* Hover tooltip */}
                <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap">
                  {data.weight}kg
                </div>
              </motion.div>
              <span className="text-slate-400 text-xs">
                {data.day}
              </span>
            </div>
          ))}
        </div>

        {/* Legend */}
        <div className="flex items-center justify-center gap-4 pt-4 border-t border-slate-700/50">
          <div className="flex items-center gap-2">
            <div className="w-3 h-3 bg-emerald-500 rounded-full" />
            <span className="text-slate-400 text-xs">
              Weight Load
            </span>
          </div>
        </div>
      </div>

      {/* Session History */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 shadow-xl">
        <h3 className="text-white mb-4">Recent Sessions</h3>
        <div className="space-y-4">
          {[
            {
              time: "10:30 AM",
              duration: "45 min",
              weight: "73.2 kg",
            },
            {
              time: "2:15 PM",
              duration: "1h 20m",
              weight: "71.8 kg",
            },
            {
              time: "6:45 PM",
              duration: "30 min",
              weight: "72.4 kg",
            },
          ].map((session, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="flex items-center justify-between py-3 border-b border-slate-700/30 last:border-0"
            >
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 bg-emerald-500 rounded-full" />
                <div>
                  <div className="text-white text-sm">
                    {session.time}
                  </div>
                  <div className="text-slate-500 text-xs">
                    {session.duration}
                  </div>
                </div>
              </div>
              <div className="text-slate-300 text-sm">
                {session.weight}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.div>
  );
}