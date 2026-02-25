import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MapPin, Navigation } from "lucide-react";
import { ImageWithFallback } from "./figma/ImageWithFallback";

export function LocateScreen() {
  const [showConfirmation, setShowConfirmation] = useState(false);

  const handleLocate = () => {
    setShowConfirmation(true);
    setTimeout(() => setShowConfirmation(false), 2500);
  };

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-6 pt-6 pb-24"
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-white text-2xl mb-1">Locate Device</h1>
        <p className="text-slate-400 text-sm">Find your PocketSeat</p>
      </div>

      {/* Map Card */}
      <div className="bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-3xl overflow-hidden mb-6 shadow-2xl">
        <div className="relative h-96">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1754299356969-2b7d4ffefd9e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtYXAlMjBsb2NhdGlvbiUyMHBpbnxlbnwxfHx8fDE3NzE5MDUyMjl8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Map"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-slate-950/40" />
          
          {/* Location marker */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-full"
          >
            <div className="relative">
              <motion.div
                animate={{ scale: [1, 1.5, 1], opacity: [0.5, 0, 0.5] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="absolute inset-0 bg-emerald-500 rounded-full blur-xl"
              />
              <MapPin className="relative w-12 h-12 text-emerald-500 drop-shadow-lg" />
            </div>
          </motion.div>
        </div>
        
        {/* Location info */}
        <div className="p-6">
          <div className="flex items-start gap-3">
            <Navigation className="w-5 h-5 text-emerald-500 mt-1" />
            <div className="flex-1">
              <h3 className="text-white mb-1">Last Known Location</h3>
              <p className="text-slate-400 text-sm">
                Mountain Trail, Wilderness Area
              </p>
              <p className="text-slate-500 text-xs mt-1">
                Updated 2 minutes ago
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Locate button */}
      <button
        onClick={handleLocate}
        className="w-full bg-emerald-500 text-slate-950 py-4 rounded-2xl hover:bg-emerald-400 transition-all shadow-lg shadow-emerald-500/30 flex items-center justify-center gap-2"
      >
        <MapPin className="w-5 h-5" />
        <span>Locate PocketSeat</span>
      </button>

      {/* Additional info */}
      <div className="mt-6 bg-slate-900/70 backdrop-blur-md border border-slate-700/50 rounded-2xl p-6 shadow-xl">
        <h3 className="text-white mb-3">Device Information</h3>
        <div className="space-y-3">
          <div className="flex justify-between items-center">
            <span className="text-slate-400 text-sm">Distance</span>
            <span className="text-white">~45m away</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400 text-sm">Signal Strength</span>
            <span className="text-emerald-500">Strong</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-slate-400 text-sm">GPS Accuracy</span>
            <span className="text-white">±5m</span>
          </div>
        </div>
      </div>

      {/* Confirmation popup */}
      <AnimatePresence>
        {showConfirmation && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 flex items-center justify-center z-50 px-6"
          >
            <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-md" />
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="relative bg-slate-900/90 backdrop-blur-md border border-slate-700/50 rounded-3xl p-8 text-center max-w-sm shadow-2xl"
            >
              <div className="w-16 h-16 bg-emerald-500/20 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-8 h-8 text-emerald-500" />
              </div>
              <h3 className="text-white text-xl mb-2">Device Located!</h3>
              <p className="text-slate-400 text-sm">
                PocketSeat is flashing its LED ring to help you find it.
              </p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
