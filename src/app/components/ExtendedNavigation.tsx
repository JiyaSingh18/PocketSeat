import { Home, Shield, MapPin, Settings, Sparkles } from "lucide-react";
import { motion } from "motion/react";

interface ExtendedNavigationProps {
  activeScreen: "home" | "safety" | "locate" | "settings" | "comfort";
  onNavigate: (screen: "home" | "safety" | "locate" | "settings" | "comfort") => void;
}

export function ExtendedNavigation({ activeScreen, onNavigate }: ExtendedNavigationProps) {
  const navItems = [
    { id: "home" as const, icon: Home, label: "Home" },
    { id: "comfort" as const, icon: Sparkles, label: "Comfort" },
    { id: "safety" as const, icon: Shield, label: "Safety" },
    { id: "locate" as const, icon: MapPin, label: "Locate" },
    { id: "settings" as const, icon: Settings, label: "Settings" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-lg border-t border-slate-800">
      <div className="flex items-center justify-around px-2 py-3 overflow-x-auto scrollbar-hide">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          
          return (
            <motion.button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              whileTap={{ scale: 0.95 }}
              className="flex flex-col items-center gap-1 min-w-[60px] py-2 px-2 transition-all relative"
            >
              <motion.div
                animate={{
                  scale: isActive ? 1.1 : 1,
                }}
                className={`relative ${isActive ? "text-emerald-500" : "text-slate-500"}`}
              >
                <Icon className="w-5 h-5 transition-all" />
                {isActive && (
                  <motion.div
                    layoutId="activeIndicator"
                    className="absolute -inset-2 bg-emerald-500/20 rounded-full -z-10"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
              </motion.div>
              <span
                className={`text-xs transition-all ${
                  isActive ? "text-emerald-500" : "text-slate-500"
                }`}
              >
                {item.label}
              </span>
            </motion.button>
          );
        })}
      </div>
      
      {/* CSS for hiding scrollbar */}
      <style>{`
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </div>
  );
}
