import { useState } from "react";
import { motion } from "motion/react";
import { Palette, Thermometer, Sun, Moon, Vibrate } from "lucide-react";

export function ComfortScreen() {
  const [selectedColor, setSelectedColor] = useState("green");
  const [brightness, setBrightness] = useState(75);
  const [massageModeEnabled, setMassageModeEnabled] = useState(false);

  const colors = [
    { id: "green", name: "Emerald", color: "bg-emerald-500" },
    { id: "blue", name: "Ocean", color: "bg-blue-500" },
    { id: "purple", name: "Galaxy", color: "bg-purple-500" },
    { id: "orange", name: "Sunset", color: "bg-orange-500" },
    { id: "pink", name: "Rose", color: "bg-pink-500" },
    { id: "cyan", name: "Ice", color: "bg-cyan-500" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-6 pt-6 pb-24"
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-white text-2xl mb-1">Comfort</h1>
        <p className="text-slate-400 text-sm">Personalize your experience</p>
      </div>

      {/* Temperature Display */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-3xl p-6 mb-6 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-orange-500/10 blur-3xl rounded-full" />
        <div className="relative z-10">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-12 h-12 bg-orange-500/20 rounded-xl flex items-center justify-center">
              <Thermometer className="w-6 h-6 text-orange-500" />
            </div>
            <div>
              <h3 className="text-white">Temperature</h3>
              <p className="text-slate-400 text-sm">Current reading</p>
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-white text-5xl">24.5</span>
            <span className="text-slate-400 text-2xl">°C</span>
          </div>
          <div className="mt-4 flex items-center gap-2 text-slate-400 text-sm">
            <Sun className="w-4 h-4" />
            <span>Optimal comfort range</span>
          </div>
        </div>
      </div>

      {/* LED Color Selection */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 mb-6 shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <Palette className="w-5 h-5 text-slate-400" />
          <div>
            <h3 className="text-white">LED Color</h3>
            <p className="text-slate-400 text-sm">Under glow theme</p>
          </div>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {colors.map((color) => (
            <button
              key={color.id}
              onClick={() => setSelectedColor(color.id)}
              className={`relative p-4 rounded-xl border-2 transition-all ${
                selectedColor === color.id
                  ? "border-white/50 scale-105"
                  : "border-slate-700/30"
              }`}
            >
              <div
                className={`w-full h-12 ${color.color} rounded-lg mb-2 shadow-lg`}
                style={{
                  boxShadow:
                    selectedColor === color.id
                      ? `0 0 20px ${color.color.replace("bg-", "rgba(")}, 0.6)`
                      : "none",
                }}
              />
              <span className="text-slate-300 text-xs">{color.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Brightness Control */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 mb-6 shadow-xl">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-3">
            <Sun className="w-5 h-5 text-slate-400" />
            <div>
              <h3 className="text-white">Brightness</h3>
              <p className="text-slate-400 text-sm">{brightness}%</p>
            </div>
          </div>
          <Moon className="w-5 h-5 text-slate-500" />
        </div>
        <div className="relative">
          <input
            type="range"
            min="0"
            max="100"
            value={brightness}
            onChange={(e) => setBrightness(Number(e.target.value))}
            className="w-full h-2 bg-slate-700 rounded-full appearance-none cursor-pointer"
            style={{
              background: `linear-gradient(to right, #10b981 0%, #10b981 ${brightness}%, #334155 ${brightness}%, #334155 100%)`,
            }}
          />
        </div>
      </div>

      {/* Massage Mode */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 shadow-xl">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-purple-500/20 rounded-xl flex items-center justify-center">
              <Vibrate className="w-6 h-6 text-purple-500" />
            </div>
            <div>
              <h3 className="text-white mb-1">Massage Mode</h3>
              <p className="text-slate-400 text-sm">Gentle vibration pulses</p>
            </div>
          </div>
          <button
            onClick={() => setMassageModeEnabled(!massageModeEnabled)}
            className={`relative w-14 h-8 rounded-full transition-all ${
              massageModeEnabled ? "bg-purple-500" : "bg-slate-700"
            }`}
          >
            <motion.div
              animate={{ x: massageModeEnabled ? 24 : 2 }}
              transition={{ type: "spring", stiffness: 500, damping: 30 }}
              className="absolute top-1 w-6 h-6 bg-white rounded-full shadow-lg"
            />
          </button>
        </div>
      </div>
    </motion.div>
  );
}
