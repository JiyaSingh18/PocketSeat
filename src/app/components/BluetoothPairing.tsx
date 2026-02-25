import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { Bluetooth, Check } from "lucide-react";
import { StarryBackground } from "./StarryBackground";

interface BluetoothPairingProps {
  onConnected: () => void;
}

export function BluetoothPairing({ onConnected }: BluetoothPairingProps) {
  const [status, setStatus] = useState<"searching" | "found" | "connected">("searching");

  useEffect(() => {
    const timer1 = setTimeout(() => setStatus("found"), 1500);
    const timer2 = setTimeout(() => setStatus("connected"), 3000);
    const timer3 = setTimeout(() => onConnected(), 3500);

    return () => {
      clearTimeout(timer1);
      clearTimeout(timer2);
      clearTimeout(timer3);
    };
  }, [onConnected]);

  return (
    <div className="fixed inset-0 bg-slate-950">
      {/* Starry background */}
      <StarryBackground />
      
      {/* Dark overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-950/30 via-slate-950/50 to-slate-950/70" />
      <div className="flex flex-col items-center justify-center h-full px-8 relative z-10">
        {status === "searching" && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center"
          >
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="inline-block mb-6"
            >
              <Bluetooth className="w-16 h-16 text-emerald-500" />
            </motion.div>
            <p className="text-slate-300 text-lg">Searching for devices...</p>
          </motion.div>
        )}

        {status === "found" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-full max-w-sm"
          >
            <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 mb-6 shadow-xl">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-white text-lg">PocketSeat_01</h3>
                  <p className="text-slate-400 text-sm">Available</p>
                </div>
                <Bluetooth className="w-6 h-6 text-emerald-500" />
              </div>
              <button
                onClick={() => setStatus("connected")}
                className="w-full bg-emerald-500 text-slate-950 py-3 rounded-xl hover:bg-emerald-400 transition-all"
              >
                Connect
              </button>
            </div>
          </motion.div>
        )}

        {status === "connected" && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="text-center"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="inline-flex items-center justify-center w-20 h-20 bg-emerald-500 rounded-full mb-6"
            >
              <Check className="w-10 h-10 text-slate-950" />
            </motion.div>
            <h3 className="text-white text-2xl mb-2">Connected!</h3>
            <p className="text-slate-400">PocketSeat_01 is ready</p>
          </motion.div>
        )}
      </div>
    </div>
  );
}
