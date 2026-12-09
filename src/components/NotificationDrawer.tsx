import React from "react";
import { X, Bell, AlertTriangle, CheckCircle2, Sparkles, Flame } from "lucide-react";

interface NotificationDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  setCurrentView: (v: string) => void;
}

export const NotificationDrawer: React.FC<NotificationDrawerProps> = ({
  isOpen,
  onClose,
  setCurrentView,
}) => {
  if (!isOpen) return null;

  const notifications = [
    {
      id: "n1",
      title: "Math Quiz Prediction Updated",
      message: "AI predicts an 8% score increase if you review Polynomial Factoring today.",
      time: "10 mins ago",
      type: "ai",
      icon: Sparkles,
      color: "text-indigo-500",
    },
    {
      id: "n2",
      title: "12-Day Study Streak Milestone!",
      message: "You unlocked the '10-Day Study Streak' badge and earned +150 XP.",
      time: "2 hours ago",
      type: "streak",
      icon: Flame,
      color: "text-amber-500",
    },
    {
      id: "n3",
      title: "Upcoming Assignment Due",
      message: "Physics Projectile Motion Lab Report due in 2 days.",
      time: "5 hours ago",
      type: "task",
      icon: Bell,
      color: "text-blue-500",
    },
  ];

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-md">
      <div className="w-full max-w-sm glass-panel border-l border-white/20 dark:border-white/10 h-full p-6 space-y-6 shadow-2xl overflow-y-auto">
        <div className="flex items-center justify-between border-b border-white/20 dark:border-slate-800/80 pb-4">
          <div className="flex items-center space-x-2">
            <Bell className="w-5 h-5 text-indigo-500" />
            <h3 className="font-bold text-sm text-slate-900 dark:text-white">AI Learning Notifications</h3>
          </div>
          <button onClick={onClose} className="p-1 rounded-xl text-slate-400 hover:bg-white/40 dark:hover:bg-slate-800/40">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-3">
          {notifications.map((n) => {
            const Icon = n.icon;
            return (
              <div
                key={n.id}
                onClick={() => {
                  setCurrentView("student-dash");
                  onClose();
                }}
                className="p-3.5 rounded-2xl bg-white/40 dark:bg-slate-800/40 border border-white/30 dark:border-white/10 hover:border-indigo-400 cursor-pointer transition space-y-1 backdrop-blur-md"
              >
                <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                  <span className="flex items-center">
                    <Icon className={`w-4 h-4 mr-1.5 ${n.color}`} />
                    {n.title}
                  </span>
                  <span className="text-[10px] text-slate-400 font-normal">{n.time}</span>
                </div>
                <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">{n.message}</p>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
