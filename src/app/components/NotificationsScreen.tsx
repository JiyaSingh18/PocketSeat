import { motion } from "motion/react";
import { Bell, Check, AlertTriangle, Info, X } from "lucide-react";

export function NotificationsScreen() {
  const notifications = [
    {
      id: 1,
      type: "warning",
      icon: AlertTriangle,
      iconColor: "text-orange-500",
      bgColor: "bg-orange-500/20",
      title: "Battery Low",
      message: "Battery at 20%. Connect to charger soon.",
      time: "5 min ago",
      read: false,
    },
    {
      id: 2,
      type: "success",
      icon: Check,
      iconColor: "text-emerald-500",
      bgColor: "bg-emerald-500/20",
      title: "Weight Milestone",
      message: "You've reached 100 hours of total usage!",
      time: "1 hour ago",
      read: false,
    },
    {
      id: 3,
      type: "info",
      icon: Info,
      iconColor: "text-blue-500",
      bgColor: "bg-blue-500/20",
      title: "Firmware Update",
      message: "Version 2.5.0 is now available.",
      time: "3 hours ago",
      read: true,
    },
    {
      id: 4,
      type: "success",
      icon: Check,
      iconColor: "text-emerald-500",
      bgColor: "bg-emerald-500/20",
      title: "Connection Restored",
      message: "PocketSeat_01 reconnected successfully.",
      time: "Yesterday",
      read: true,
    },
  ];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="px-6 pt-6 pb-24"
    >
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-white text-2xl mb-1">Notifications</h1>
        <p className="text-slate-400 text-sm">Updates & alerts</p>
      </div>

      {/* Notification Cards */}
      <div className="space-y-3">
        {notifications.map((notification, i) => {
          const Icon = notification.icon;
          return (
            <motion.div
              key={notification.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`bg-slate-900/70 backdrop-blur-md border rounded-2xl p-5 shadow-xl relative ${
                notification.read ? "border-slate-700/30" : "border-slate-700/50"
              }`}
            >
              {!notification.read && (
                <div className="absolute top-4 right-4 w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
              )}
              
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 ${notification.bgColor} rounded-xl flex items-center justify-center flex-shrink-0`}>
                  <Icon className={`w-5 h-5 ${notification.iconColor}`} />
                </div>
                
                <div className="flex-1">
                  <h3 className="text-white mb-1">{notification.title}</h3>
                  <p className="text-slate-400 text-sm mb-2">{notification.message}</p>
                  <span className="text-slate-500 text-xs">{notification.time}</span>
                </div>

                <button className="text-slate-500 hover:text-white transition-colors">
                  <X className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          );
        })}
      </div>

      {/* Clear All Button */}
      <motion.button
        whileTap={{ scale: 0.95 }}
        className="w-full mt-6 bg-slate-900/70 backdrop-blur-md border border-slate-700/50 text-slate-300 py-4 rounded-2xl hover:bg-slate-800/70 transition-all shadow-xl"
      >
        Clear All Notifications
      </motion.button>
    </motion.div>
  );
}
