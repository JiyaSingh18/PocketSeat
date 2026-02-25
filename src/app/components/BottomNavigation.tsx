import { Home, Shield, MapPin, Settings } from "lucide-react";

interface BottomNavigationProps {
  activeScreen: "home" | "safety" | "locate" | "settings";
  onNavigate: (screen: "home" | "safety" | "locate" | "settings") => void;
}

export function BottomNavigation({ activeScreen, onNavigate }: BottomNavigationProps) {
  const navItems = [
    { id: "home" as const, icon: Home, label: "Home" },
    { id: "safety" as const, icon: Shield, label: "Safety" },
    { id: "locate" as const, icon: MapPin, label: "Locate" },
    { id: "settings" as const, icon: Settings, label: "Settings" },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900/95 backdrop-blur-lg border-t border-slate-800">
      <div className="flex items-center justify-around px-4 py-3">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeScreen === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              className="flex flex-col items-center gap-1 min-w-[60px] py-2 transition-all"
            >
              <Icon
                className={`w-6 h-6 transition-all ${
                  isActive ? "text-emerald-500" : "text-slate-500"
                }`}
              />
              <span
                className={`text-xs transition-all ${
                  isActive ? "text-emerald-500" : "text-slate-500"
                }`}
              >
                {item.label}
              </span>
              {isActive && (
                <div className="absolute bottom-0 w-1 h-1 bg-emerald-500 rounded-full" />
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
