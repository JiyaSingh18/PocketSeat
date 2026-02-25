import { useState } from "react";
import { motion } from "motion/react";
import { Bluetooth, Battery, Info, Power, ChevronRight, Clock } from "lucide-react";

interface SettingsScreenProps {
  onDisconnect: () => void;
  onNavigateToPower?: () => void;
}

export function SettingsScreen({ onDisconnect, onNavigateToPower }: SettingsScreenProps) {
  const [selectedTimezone, setSelectedTimezone] = useState("Asia/Kolkata");
  
  const timezones = [
    { value: "Asia/Kolkata", label: "Indian Standard Time (IST)" },
    { value: "America/New_York", label: "Eastern Time (ET)" },
    { value: "America/Chicago", label: "Central Time (CT)" },
    { value: "America/Denver", label: "Mountain Time (MT)" },
    { value: "America/Los_Angeles", label: "Pacific Time (PT)" },
    { value: "America/Anchorage", label: "Alaska Time (AKT)" },
    { value: "Pacific/Honolulu", label: "Hawaii Time (HT)" },
    { value: "Europe/London", label: "London (GMT)" },
    { value: "Europe/Paris", label: "Paris (CET)" },
    { value: "Asia/Tokyo", label: "Tokyo (JST)" },
    { value: "Asia/Shanghai", label: "Shanghai (CST)" },
    { value: "Asia/Dubai", label: "Dubai (GST)" },
    { value: "Australia/Sydney", label: "Sydney (AEDT)" },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-6 pt-6 pb-24"
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-white text-2xl mb-1">Settings</h1>
        <p className="text-slate-400 text-sm">Device configuration</p>
      </div>

      {/* Device Info Card */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 mb-6 shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center">
            <Info className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <h3 className="text-white">Device Information</h3>
            <p className="text-slate-400 text-sm">PocketSeat_01</p>
          </div>
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center py-3 border-b border-slate-700/50">
            <span className="text-slate-400 text-sm">Model</span>
            <span className="text-white">PS-2024-PRO</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-slate-700/50">
            <span className="text-slate-400 text-sm">Firmware</span>
            <span className="text-white">v2.4.1</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-slate-700/50">
            <span className="text-slate-400 text-sm">Serial Number</span>
            <span className="text-white text-sm">PS-8F2A-91B3</span>
          </div>
          <div className="flex justify-between items-center py-3">
            <span className="text-slate-400 text-sm">Connection</span>
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              <span className="text-emerald-500 text-sm">Connected</span>
            </div>
          </div>
        </div>
      </div>

      {/* Battery Health */}
      <button
        onClick={onNavigateToPower}
        className="w-full bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 mb-6 shadow-xl hover:border-emerald-500/30 transition-all text-left"
      >
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center">
              <Battery className="w-6 h-6 text-emerald-500" />
            </div>
            <div>
              <h3 className="text-white">Battery Health</h3>
              <p className="text-slate-400 text-sm">Overall condition</p>
            </div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-500" />
        </div>

        <div className="space-y-4">
          <div className="flex justify-between items-center py-3 border-b border-slate-700/50">
            <span className="text-slate-400 text-sm">Health</span>
            <span className="text-emerald-500">Excellent</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-slate-700/50">
            <span className="text-slate-400 text-sm">Capacity</span>
            <span className="text-white">95%</span>
          </div>
          <div className="flex justify-between items-center py-3 border-b border-slate-700/50">
            <span className="text-slate-400 text-sm">Cycles</span>
            <span className="text-white">142</span>
          </div>
          <div className="flex justify-between items-center py-3">
            <span className="text-slate-400 text-sm">Estimated Life</span>
            <span className="text-white">~2.5 years</span>
          </div>
        </div>
      </button>

      {/* Connection Settings */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 mb-6 shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-emerald-500/20 rounded-xl flex items-center justify-center">
            <Bluetooth className="w-6 h-6 text-emerald-500" />
          </div>
          <div>
            <h3 className="text-white">Connection</h3>
            <p className="text-slate-400 text-sm">Bluetooth settings</p>
          </div>
        </div>

        <div className="space-y-3">
          <div className="flex justify-between items-center py-3">
            <span className="text-slate-400 text-sm">Auto-reconnect</span>
            <div className="w-12 h-6 bg-emerald-500 rounded-full relative">
              <div className="absolute right-1 top-1 w-4 h-4 bg-white rounded-full" />
            </div>
          </div>
        </div>
      </div>

      {/* Timezone Settings */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 mb-6 shadow-xl">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-12 h-12 bg-blue-500/20 rounded-xl flex items-center justify-center">
            <Clock className="w-6 h-6 text-blue-500" />
          </div>
          <div>
            <h3 className="text-white">Time & Date</h3>
            <p className="text-slate-400 text-sm">Display timezone</p>
          </div>
        </div>

        <div>
          <label className="text-slate-400 text-sm mb-2 block">Timezone</label>
          <select
            value={selectedTimezone}
            onChange={(e) => setSelectedTimezone(e.target.value)}
            className="w-full bg-slate-800/50 border border-slate-700/50 rounded-xl px-4 py-3 text-white text-sm focus:outline-none focus:border-emerald-500/50 transition-all"
          >
            {timezones.map((tz) => (
              <option key={tz.value} value={tz.value} className="bg-slate-800">
                {tz.label}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Disconnect Button */}
      <button
        onClick={onDisconnect}
        className="w-full bg-red-600/20 border border-red-600/30 text-red-500 py-4 rounded-2xl hover:bg-red-600/30 transition-all flex items-center justify-center gap-2"
      >
        <Power className="w-5 h-5" />
        <span>Disconnect Device</span>
      </button>
    </motion.div>
  );
}
