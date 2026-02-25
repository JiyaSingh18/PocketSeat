import { motion } from "motion/react";
import { StarryBackground } from "./StarryBackground";

interface SplashScreenProps {
  onConnect: () => void;
}

export function SplashScreen({ onConnect }: SplashScreenProps) {
  return (
    <div className="fixed inset-0 bg-slate-950 overflow-hidden">
      {/* Starry background */}
      <StarryBackground />
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-slate-950/50 to-slate-950/70" />

      <div className="relative z-10 flex flex-col items-center justify-center h-full px-8">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3, duration: 0.8 }}
          className="text-5xl tracking-[0.2em] mb-3 text-white"
        >
          POCKETSEAT
        </motion.h1>

        {/* Tagline */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5, duration: 0.8 }}
          className="text-slate-400 text-lg mb-16"
        >
          Smart Seating. Anywhere.
        </motion.p>

        {/* Connect button */}
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7, duration: 0.8 }}
          onClick={onConnect}
          className="bg-emerald-500 text-slate-950 px-12 py-4 rounded-2xl hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/30 hover:shadow-emerald-500/50"
        >
          Connect Device
        </motion.button>
      </div>
    </div>
  );
}
