import { useState } from "react";
import { motion } from "motion/react";
import { AlertCircle, Users, Phone, MapPin as MapPinIcon } from "lucide-react";

export function SafetyScreen() {
  const [sosActive, setSosActive] = useState(false);
  const [isHolding, setIsHolding] = useState(false);
  const [pressTimer, setPressTimer] = useState<NodeJS.Timeout | null>(null);

  const handleSOSPress = () => {
    setIsHolding(true);
    const timer = setTimeout(() => {
      setSosActive(true);
      setIsHolding(false);
      // Show alert
      alert("🚨 SOS ACTIVATED!\n\nEmergency alert sent to:\n• Jiya Singh\n• Meet Jain\n\nLocation shared: Current GPS coordinates\n\nEmergency services will be notified.");
      
      // Reset after 3 seconds
      setTimeout(() => {
        setSosActive(false);
      }, 3000);
    }, 2000); // 2 second hold
    
    setPressTimer(timer);
  };

  const handleSOSRelease = () => {
    setIsHolding(false);
    if (pressTimer) {
      clearTimeout(pressTimer);
      setPressTimer(null);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-6 pt-6 pb-24"
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-white text-2xl mb-1">Safety</h1>
        <p className="text-slate-400 text-sm">Emergency features</p>
      </div>

      {/* Emergency Contacts Quick Access */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-5 mb-6 shadow-xl">
        <div className="flex items-center gap-3 mb-4">
          <Phone className="w-5 h-5 text-blue-500" />
          <h3 className="text-white">Emergency Contacts</h3>
        </div>
        <div className="space-y-2">
          {["Jiya Singh", "Meet Jain"].map((name, i) => (
            <div
              key={i}
              className="flex items-center justify-between py-2 px-3 bg-slate-800/50 rounded-lg"
            >
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-500/20 rounded-full flex items-center justify-center">
                  <Users className="w-4 h-4 text-blue-500" />
                </div>
                <span className="text-slate-300 text-sm">{name}</span>
              </div>
              <div className="text-emerald-500 text-xs">Active</div>
            </div>
          ))}
        </div>
      </div>

      {/* LED Ring Visualization */}
      <div className="flex items-center justify-center mb-12">
        <div className="relative">
          {/* Outer glow rings */}
          <motion.div
            animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.1, 0.3] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="absolute inset-0 bg-emerald-500/20 rounded-full blur-2xl"
            style={{ width: "280px", height: "280px", left: "-40px", top: "-40px" }}
          />
          <motion.div
            animate={{ scale: [1, 1.15, 1], opacity: [0.4, 0.2, 0.4] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute inset-0 bg-emerald-500/30 rounded-full blur-xl"
            style={{ width: "240px", height: "240px", left: "-20px", top: "-20px" }}
          />
          
          {/* Main LED ring */}
          <div className="relative w-52 h-52 rounded-full border-8 border-emerald-500/40">
            {/* LED segments */}
            {Array.from({ length: 12 }).map((_, i) => (
              <motion.div
                key={i}
                animate={{ opacity: [0.3, 1, 0.3] }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  delay: i * 0.15,
                }}
                className="absolute w-3 h-3 bg-emerald-500 rounded-full"
                style={{
                  left: "50%",
                  top: "50%",
                  transform: `rotate(${i * 30}deg) translateY(-90px) translateX(-50%)`,
                }}
              />
            ))}
            
            {/* Center circle */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-32 h-32 bg-slate-900/80 backdrop-blur-md rounded-full border border-slate-700/50 flex items-center justify-center shadow-xl">
                <div className="text-center">
                  <div className="text-emerald-500 text-sm mb-1">Status</div>
                  <div className="text-white">ACTIVE</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* SOS Button */}
      <div className="flex flex-col items-center mb-8">
        <motion.button
          onMouseDown={handleSOSPress}
          onMouseUp={handleSOSRelease}
          onMouseLeave={handleSOSRelease}
          onTouchStart={handleSOSPress}
          onTouchEnd={handleSOSRelease}
          whileTap={{ scale: 0.95 }}
          className={`w-40 h-40 rounded-full shadow-lg flex items-center justify-center mb-4 relative overflow-hidden transition-all ${
            sosActive 
              ? "bg-red-700 shadow-red-700/50" 
              : isHolding
              ? "bg-red-500 shadow-red-500/50"
              : "bg-red-600 shadow-red-600/30"
          }`}
        >
          {/* Progress Ring */}
          {isHolding && (
            <svg className="absolute inset-0 w-full h-full -rotate-90">
              <circle
                cx="80"
                cy="80"
                r="75"
                stroke="white"
                strokeWidth="4"
                fill="none"
                strokeDasharray="471"
                strokeLinecap="round"
                className="opacity-50"
                style={{
                  animation: "progress 2s linear forwards",
                }}
              />
            </svg>
          )}
          
          <motion.div
            animate={{ 
              scale: sosActive ? [1, 1.8, 1] : isHolding ? 1.1 : [1, 1.5, 1], 
              opacity: sosActive ? [0.8, 0, 0.8] : isHolding ? 0.3 : [0.5, 0, 0.5] 
            }}
            transition={{ duration: sosActive ? 1 : isHolding ? 0.3 : 2, repeat: isHolding ? 0 : Infinity }}
            className="absolute inset-0 bg-red-500 rounded-full"
          />
          <div className="relative z-10 text-center">
            <AlertCircle className="w-12 h-12 text-white mx-auto mb-2" />
            <span className="text-white text-xl tracking-wider">
              {sosActive ? "SENDING..." : isHolding ? "HOLD..." : "SOS"}
            </span>
          </div>
        </motion.button>
        <p className="text-slate-400 text-sm text-center mb-2">
          Press and hold for 2 seconds
        </p>
        <div className="flex items-center gap-2 text-xs text-slate-500">
          <MapPinIcon className="w-3 h-3" />
          <span>Location sharing enabled</span>
        </div>
      </div>

      {/* Safety Info */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 shadow-xl">
        <h3 className="text-white mb-3">Safety Features</h3>
        <ul className="space-y-3">
          <li className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 animate-pulse" />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <p className="text-slate-300 text-sm">360° LED Ring</p>
                <span className="text-emerald-500 text-xs">Active</span>
              </div>
              <p className="text-slate-500 text-xs">Visible from all directions</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 animate-pulse" />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <p className="text-slate-300 text-sm">Emergency SOS</p>
                <span className="text-emerald-500 text-xs">Ready</span>
              </div>
              <p className="text-slate-500 text-xs">Sends location to contacts</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 animate-pulse" />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <p className="text-slate-300 text-sm">Motion Detection</p>
                <span className="text-emerald-500 text-xs">Monitoring</span>
              </div>
              <p className="text-slate-500 text-xs">Alerts if moved unexpectedly</p>
            </div>
          </li>
          <li className="flex items-start gap-3">
            <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full mt-2 animate-pulse" />
            <div className="flex-1">
              <div className="flex items-center justify-between mb-1">
                <p className="text-slate-300 text-sm">Geofencing</p>
                <span className="text-blue-500 text-xs">Configured</span>
              </div>
              <p className="text-slate-500 text-xs">Alert when leaving safe zone</p>
            </div>
          </li>
        </ul>
      </div>

      {/* CSS for SOS button progress animation */}
      <style>{`
        @keyframes progress {
          from {
            stroke-dashoffset: 471;
          }
          to {
            stroke-dashoffset: 0;
          }
        }
      `}</style>
    </motion.div>
  );
}
