import { motion } from "motion/react";
import { Battery, Zap, Clock, TrendingDown, Power } from "lucide-react";

export function PowerScreen() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-6 pt-6 pb-24"
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-white text-2xl mb-1">Power Management</h1>
        <p className="text-slate-400 text-sm">Battery & energy settings</p>
      </div>

      {/* Battery Status Card */}
      <div className="bg-gradient-to-br from-emerald-900/30 to-slate-900/70 backdrop-blur-md border border-emerald-700/30 rounded-3xl p-8 mb-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 blur-3xl rounded-full" />
        <div className="relative z-10">
          <Battery className="w-8 h-8 text-emerald-500 mb-4" />
          <div className="flex items-baseline gap-2 mb-2">
            <span className="text-white text-6xl">78</span>
            <span className="text-slate-400 text-3xl">%</span>
          </div>
          <p className="text-slate-300 mb-6">Approximately 6h 30m remaining</p>
          
          {/* Battery Bar */}
          <div className="w-full bg-slate-800/50 rounded-full h-3 overflow-hidden mb-4">
            <motion.div
              initial={{ width: 0 }}
              animate={{ width: "78%" }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="h-full bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-400"
            />
          </div>
          
          <div className="flex items-center justify-between text-sm">
            <span className="text-slate-400">Health: Excellent</span>
            <span className="text-emerald-500">142 cycles</span>
          </div>
        </div>
      </div>

      {/* Power Modes */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 mb-6 shadow-xl">
        <h3 className="text-white mb-4">Power Modes</h3>
        <div className="space-y-3">
          {[
            { name: "Performance", icon: Zap, color: "text-orange-500", desc: "Maximum features", active: true },
            { name: "Balanced", icon: Battery, color: "text-blue-500", desc: "Optimized usage", active: false },
            { name: "Power Saver", icon: TrendingDown, color: "text-emerald-500", desc: "Extended battery", active: false },
          ].map((mode, i) => {
            const Icon = mode.icon;
            return (
              <motion.button
                key={mode.name}
                whileTap={{ scale: 0.98 }}
                className={`w-full flex items-center justify-between p-4 rounded-xl border-2 transition-all ${
                  mode.active
                    ? "bg-slate-800/70 border-emerald-500/50"
                    : "bg-slate-800/30 border-slate-700/30"
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-5 h-5 ${mode.color}`} />
                  <div className="text-left">
                    <p className="text-white text-sm">{mode.name}</p>
                    <p className="text-slate-500 text-xs">{mode.desc}</p>
                  </div>
                </div>
                {mode.active && (
                  <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                )}
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Usage Stats */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 mb-6 shadow-xl">
        <h3 className="text-white mb-4">Today's Usage</h3>
        <div className="space-y-4">
          {[
            { name: "Under Glow LEDs", usage: "45%", color: "bg-emerald-500" },
            { name: "Sensors", usage: "25%", color: "bg-blue-500" },
            { name: "Bluetooth", usage: "20%", color: "bg-purple-500" },
            { name: "Other", usage: "10%", color: "bg-slate-500" },
          ].map((item) => (
            <div key={item.name}>
              <div className="flex items-center justify-between mb-2">
                <span className="text-slate-300 text-sm">{item.name}</span>
                <span className="text-white text-sm">{item.usage}</span>
              </div>
              <div className="w-full bg-slate-800/50 rounded-full h-1.5 overflow-hidden">
                <div
                  className={`h-full ${item.color}`}
                  style={{ width: item.usage }}
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Smart Features */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 shadow-xl">
        <h3 className="text-white mb-4">Smart Features</h3>
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Clock className="w-5 h-5 text-blue-500" />
              <div>
                <p className="text-white text-sm">Auto Sleep</p>
                <p className="text-slate-500 text-xs">After 10 min idle</p>
              </div>
            </div>
            <div className="w-12 h-6 bg-emerald-500 rounded-full relative">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
            </div>
          </div>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Power className="w-5 h-5 text-purple-500" />
              <div>
                <p className="text-white text-sm">Adaptive Brightness</p>
                <p className="text-slate-500 text-xs">Based on ambient light</p>
              </div>
            </div>
            <div className="w-12 h-6 bg-emerald-500 rounded-full relative">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
