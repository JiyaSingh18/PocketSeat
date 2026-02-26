import { useState } from "react";
import { SplashScreen } from "./components/SplashScreen";
import { BluetoothPairing } from "./components/BluetoothPairing";
import { HomeDashboard } from "./components/HomeDashboard";
import { SafetyScreen } from "./components/SafetyScreen";
import { LocateScreen } from "./components/LocateScreen";
import { SettingsScreen } from "./components/SettingsScreen";
import { ComfortScreen } from "./components/ComfortScreen";
import { NotificationsScreen } from "./components/NotificationsScreen";
import { PowerScreen } from "./components/PowerScreen";
import { ExtendedNavigation } from "./components/ExtendedNavigation";
import { StarryBackground } from "./components/StarryBackground";
import ComponentShowcase from "./components/ComponentShowcase";

type AppState = "splash" | "pairing" | "main" | "showcase";
type MainScreen = "home" | "safety" | "locate" | "settings" | "comfort" | "notifications" | "power";

export default function App() {
  // Check URL for showcase mode
  const urlParams = new URLSearchParams(window.location.search);
  const isShowcaseMode = urlParams.get('showcase') === 'true';
  
  const [appState, setAppState] = useState<AppState>(isShowcaseMode ? "showcase" : "splash");
  const [activeScreen, setActiveScreen] = useState<MainScreen>("home");
  const [underGlow, setUnderGlow] = useState(true);
  const [powerBank, setPowerBank] = useState(false);

  const handleConnect = () => {
    setAppState("pairing");
  };

  const handleConnected = () => {
    setAppState("main");
  };

  const handleDisconnect = () => {
    setAppState("splash");
    setActiveScreen("home");
    setUnderGlow(true);
    setPowerBank(false);
  };

  if (appState === "showcase") {
    return <ComponentShowcase />;
  }

  if (appState === "splash") {
    return <SplashScreen onConnect={handleConnect} />;
  }

  if (appState === "pairing") {
    return <BluetoothPairing onConnected={handleConnected} />;
  }

  return (
    <div className="fixed inset-0 bg-slate-950 overflow-hidden">
      {/* Starry night background */}
      <StarryBackground />
      
      {/* Mobile frame container - iPhone 14 size */}
      <div className="h-full w-full max-w-[390px] mx-auto relative">
        {/* Dark overlay for content readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-slate-950/40 via-slate-950/60 to-slate-950/80 pointer-events-none" />

        {/* Content */}
        <div className="relative h-full overflow-y-auto scrollbar-hide">
          {activeScreen === "home" && (
            <HomeDashboard
              underGlow={underGlow}
              powerBank={powerBank}
              onToggleUnderGlow={() => setUnderGlow(!underGlow)}
              onTogglePowerBank={() => setPowerBank(!powerBank)}
              onNavigateToComfort={() => setActiveScreen("comfort")}
              onNavigateToNotifications={() => setActiveScreen("notifications")}
            />
          )}
          {activeScreen === "comfort" && <ComfortScreen />}
          {activeScreen === "notifications" && <NotificationsScreen />}
          {activeScreen === "power" && <PowerScreen />}
          {activeScreen === "safety" && <SafetyScreen />}
          {activeScreen === "locate" && <LocateScreen />}
          {activeScreen === "settings" && (
            <SettingsScreen
              onDisconnect={handleDisconnect}
              onNavigateToPower={() => setActiveScreen("power")}
            />
          )}
        </div>

        {/* Extended Bottom Navigation */}
        <ExtendedNavigation
          activeScreen={activeScreen}
          onNavigate={setActiveScreen}
        />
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
