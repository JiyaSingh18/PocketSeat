import { useState } from "react";
import { Battery, Weight, Sparkles, Wind, Bell, CloudRain, Sun, Droplets, X, Usb, ArrowDownToLine, ArrowUpFromLine } from "lucide-react";
import { motion, AnimatePresence } from "motion/react";

interface HomeDashboardProps {
  underGlow: boolean;
  powerBank: boolean;
  onToggleUnderGlow: () => void;
  onTogglePowerBank: () => void;
  onNavigateToComfort: () => void;
  onNavigateToNotifications: () => void;
}

export function HomeDashboard({
  underGlow,
  powerBank,
  onToggleUnderGlow,
  onTogglePowerBank,
  onNavigateToComfort,
  onNavigateToNotifications,
}: HomeDashboardProps) {
  const [showWeatherModal, setShowWeatherModal] = useState(false);
  const [powerBankMode, setPowerBankMode] = useState<"output" | "input">("output");

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="px-6 pt-6 pb-24"
      >
      {/* Header */}
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className="text-white text-2xl mb-1">Dashboard</h1>
          <p className="text-slate-400 text-sm">PocketSeat_01</p>
        </div>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onNavigateToNotifications}
          className="relative w-12 h-12 bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-xl flex items-center justify-center shadow-xl hover:border-emerald-500/30 transition-all"
        >
          <Bell className="w-5 h-5 text-slate-400" />
          <div className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full flex items-center justify-center">
            <span className="text-white text-xs">2</span>
          </div>
        </motion.button>
      </div>

      {/* Status Bar */}
      <div className="grid grid-cols-3 gap-3 mb-6">
        <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-xl p-3 shadow-xl">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-slate-400 text-xs">Status</span>
          </div>
          <p className="text-white text-sm">Online</p>
        </div>
        <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-xl p-3 shadow-xl">
          <div className="flex items-center gap-2 mb-1">
            <Battery className="w-3 h-3 text-orange-500" />
            <span className="text-slate-400 text-xs">Power</span>
          </div>
          <p className="text-white text-sm">78%</p>
        </div>
        <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-xl p-3 shadow-xl">
          <div className="flex items-center gap-2 mb-1">
            <Wind className="w-3 h-3 text-blue-500" />
            <span className="text-slate-400 text-xs">Temp</span>
          </div>
          <p className="text-white text-sm">24°C</p>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-2 gap-3 mb-6">
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={onNavigateToComfort}
          className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-4 flex flex-col items-center gap-2 shadow-xl hover:border-purple-500/30 transition-all"
        >
          <Sparkles className="w-5 h-5 text-purple-500" />
          <span className="text-slate-300 text-xs">Comfort</span>
        </motion.button>
        <motion.button
          whileTap={{ scale: 0.95 }}
          onClick={() => setShowWeatherModal(true)}
          className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-4 flex flex-col items-center gap-2 shadow-xl hover:border-blue-500/30 transition-all"
        >
          <Wind className="w-5 h-5 text-blue-500" />
          <span className="text-slate-300 text-xs">Weather</span>
        </motion.button>
      </div>

      {/* Weight Display */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-3xl p-8 mb-6 relative overflow-hidden shadow-2xl">
        <div className="absolute top-0 right-0 w-40 h-40 bg-emerald-500/10 blur-3xl rounded-full" />
        <div className="relative z-10">
          <div className="flex items-center gap-2 mb-2">
            <Weight className="w-5 h-5 text-slate-400" />
            <span className="text-slate-400 text-sm">Current Weight</span>
          </div>
          <div className="flex items-baseline gap-2 mb-4">
            <span className="text-white text-6xl tracking-tight">72.4</span>
            <span className="text-slate-400 text-2xl">kg</span>
          </div>
          <div className="inline-flex items-center gap-2 bg-emerald-500/20 border border-emerald-500/30 px-4 py-2 rounded-full">
            <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
            <span className="text-emerald-400 text-sm">SAFE</span>
          </div>
        </div>
      </div>

      {/* Battery Card */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 mb-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Battery className="w-5 h-5 text-slate-400" />
            <div>
              <h3 className="text-white">Battery</h3>
              <p className="text-slate-400 text-sm">78%</p>
            </div>
          </div>
          <span className="text-slate-300 text-2xl">78%</span>
        </div>
        <div className="w-full bg-slate-700 rounded-full h-2 overflow-hidden">
          <motion.div
            initial={{ width: 0 }}
            animate={{ width: "78%" }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="h-full bg-gradient-to-r from-emerald-500 to-emerald-400"
          />
        </div>
      </div>

      {/* Controls */}
      <div className="space-y-4">
        {/* Under Glow Toggle */}
        <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-white mb-1">Under Glow</h3>
              <p className="text-slate-400 text-sm">Safety LED lighting</p>
            </div>
            <button
              onClick={onToggleUnderGlow}
              className={`relative w-14 h-8 rounded-full transition-all ${
                underGlow ? "bg-emerald-500" : "bg-slate-700"
              }`}
            >
              <motion.div
                animate={{ x: underGlow ? 24 : 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg"
              />
            </button>
          </div>
        </div>

        {/* Power Bank Toggle */}
        <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 shadow-xl">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-orange-500/20 rounded-xl flex items-center justify-center">
                <Usb className="w-5 h-5 text-orange-500" />
              </div>
              <div>
                <h3 className="text-white mb-1">Power Bank</h3>
                <p className="text-slate-400 text-sm">
                  {powerBank ? (powerBankMode === "output" ? "Charging device" : "Being charged") : "Disabled"}
                </p>
              </div>
            </div>
            <button
              onClick={onTogglePowerBank}
              className={`relative w-14 h-8 rounded-full transition-all ${
                powerBank ? "bg-emerald-500" : "bg-slate-700"
              }`}
            >
              <motion.div
                animate={{ x: powerBank ? 24 : 2 }}
                transition={{ type: "spring", stiffness: 500, damping: 30 }}
                className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg"
              />
            </button>
          </div>

          {/* Mode Selection (shown when enabled) */}
          {powerBank && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              exit={{ opacity: 0, height: 0 }}
              className="pt-4 border-t border-slate-700/50"
            >
              <div className="grid grid-cols-2 gap-3">
                <button
                  onClick={() => setPowerBankMode("output")}
                  className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl transition-all ${
                    powerBankMode === "output"
                      ? "bg-emerald-500/20 border border-emerald-500/50 text-emerald-400"
                      : "bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:border-slate-600"
                  }`}
                >
                  <ArrowUpFromLine className="w-4 h-4" />
                  <span className="text-sm">Output</span>
                </button>
                <button
                  onClick={() => setPowerBankMode("input")}
                  className={`flex items-center justify-center gap-2 py-3 px-4 rounded-xl transition-all ${
                    powerBankMode === "input"
                      ? "bg-emerald-500/20 border border-emerald-500/50 text-emerald-400"
                      : "bg-slate-800/50 border border-slate-700/50 text-slate-400 hover:border-slate-600"
                  }`}
                >
                  <ArrowDownToLine className="w-4 h-4" />
                  <span className="text-sm">Input</span>
                </button>
              </div>
              <p className="text-slate-500 text-xs mt-3 text-center">
                {powerBankMode === "output" 
                  ? "USB port providing 5V/2A to charge external devices"
                  : "Receiving charge from external USB power source"
                }
              </p>
            </motion.div>
          )}
        </div>
      </div>
    </motion.div>

    {/* Weather Modal */}
    <AnimatePresence>
      {showWeatherModal && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setShowWeatherModal(false)}
            className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
          />
          
          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[350px] bg-slate-900/95 backdrop-blur-xl border border-slate-700/50 rounded-3xl p-6 shadow-2xl z-50"
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-white text-xl mb-1">Weather</h2>
                <p className="text-slate-400 text-sm">Current conditions</p>
              </div>
              <button
                onClick={() => setShowWeatherModal(false)}
                className="w-10 h-10 bg-slate-800/50 rounded-xl flex items-center justify-center hover:bg-slate-800 transition-all"
              >
                <X className="w-5 h-5 text-slate-400" />
              </button>
            </div>

            {/* Main Weather Info */}
            <div className="bg-gradient-to-br from-blue-500/20 to-purple-500/20 rounded-2xl p-6 mb-4 relative overflow-hidden">
              <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/20 blur-3xl rounded-full" />
              <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <div className="flex items-baseline gap-2 mb-1">
                      <span className="text-white text-5xl">18</span>
                      <span className="text-slate-300 text-2xl">°C</span>
                    </div>
                    <p className="text-slate-300 text-sm">Partly Cloudy</p>
                  </div>
                  <CloudRain className="w-16 h-16 text-blue-400" />
                </div>
              </div>
            </div>

            {/* Weather Details */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-slate-800/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Droplets className="w-4 h-4 text-blue-400" />
                  <span className="text-slate-400 text-xs">Humidity</span>
                </div>
                <p className="text-white text-lg">65%</p>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Wind className="w-4 h-4 text-slate-400" />
                  <span className="text-slate-400 text-xs">Wind</span>
                </div>
                <p className="text-white text-lg">12 km/h</p>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Sun className="w-4 h-4 text-yellow-400" />
                  <span className="text-slate-400 text-xs">UV Index</span>
                </div>
                <p className="text-white text-lg">Moderate</p>
              </div>
              <div className="bg-slate-800/50 rounded-xl p-4">
                <div className="flex items-center gap-2 mb-2">
                  <CloudRain className="w-4 h-4 text-blue-400" />
                  <span className="text-slate-400 text-xs">Chance of Rain</span>
                </div>
                <p className="text-white text-lg">20%</p>
              </div>
            </div>

            {/* Location Note */}
            <p className="text-slate-500 text-xs text-center mt-4">
              Based on current GPS location
            </p>
          </motion.div>
        </>
      )}
    </AnimatePresence>
    </>
  );
}
