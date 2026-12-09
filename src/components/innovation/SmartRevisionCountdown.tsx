import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Clock,
  Calendar,
  CheckCircle2,
  Sparkles,
  ArrowRight,
  Brain,
  Target,
  Flame,
  Zap,
} from "lucide-react";

export const SmartRevisionCountdown: React.FC = () => {
  // Live Countdown state (Targeting Class 12 Midterm Exam in ~18 days)
  const [timeLeft, setTimeLeft] = useState({
    days: 18,
    hours: 14,
    minutes: 22,
    seconds: 45,
  });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: 59, seconds: 59 };
        if (prev.hours > 0) return { ...prev, hours: prev.hours - 1, minutes: 59, seconds: 59 };
        if (prev.days > 0) return { ...prev, days: prev.days - 1, hours: 23, minutes: 59, seconds: 59 };
        return prev;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const readinessPct = 84;

  const timelineNodes = [
    {
      phase: "Phase 1: Weak Topic Isolation",
      status: "Completed",
      date: "Jul 25 - Jul 28",
      detail: "Mastered Electricity & Organic Reaction mechanisms with PIXO drill sets.",
    },
    {
      phase: "Phase 2: Active Recall & Formula Drills",
      status: "In Progress",
      date: "Jul 29 - Aug 05",
      detail: "Daily 45-min calculus problem solving & physics vector proofs.",
    },
    {
      phase: "Phase 3: Timed Past Paper Simulations",
      status: "Upcoming",
      date: "Aug 06 - Aug 12",
      detail: "3 Full-length mock papers with instant AI evaluation.",
    },
    {
      phase: "Phase 4: Final High-Yield Sprint",
      status: "Upcoming",
      date: "Aug 13 - Aug 17",
      detail: "Error log review & teacher 1-on-1 Q&A sessions.",
    },
  ];

  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xl transition-all">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-indigo-100 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 inline-flex items-center gap-1.5 mb-2">
            <Clock className="w-3.5 h-3.5" />
            Adaptive Exam Calendar
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            Smart Revision Countdown
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            AI automatically dynamically reschedules your daily study targets based on days remaining until midterm exams.
          </p>
        </div>

        {/* Readiness Meter */}
        <div className="flex items-center space-x-3 bg-blue-50 dark:bg-slate-800 px-4 py-2.5 rounded-2xl border border-blue-200 dark:border-slate-700">
          <div className="w-10 h-10 rounded-xl bg-blue-600 text-white font-black text-xs flex items-center justify-center">
            {readinessPct}%
          </div>
          <div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 uppercase font-bold block">Exam Readiness</span>
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400">High Preparedness</span>
          </div>
        </div>
      </div>

      {/* Countdown Timer Boxes */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6">
        {[
          { label: "Days Remaining", val: timeLeft.days, color: "text-blue-600 dark:text-blue-400" },
          { label: "Hours", val: timeLeft.hours, color: "text-indigo-600 dark:text-indigo-400" },
          { label: "Minutes", val: timeLeft.minutes, color: "text-cyan-600 dark:text-cyan-400" },
          { label: "Seconds", val: timeLeft.seconds, color: "text-emerald-600 dark:text-emerald-400" },
        ].map((unit, i) => (
          <div
            key={i}
            className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-center"
          >
            <span className={`text-3xl font-black ${unit.color} block font-mono`}>
              {unit.val.toString().padStart(2, "0")}
            </span>
            <span className="text-[10px] font-bold text-slate-500 dark:text-slate-400 uppercase tracking-wider">
              {unit.label}
            </span>
          </div>
        ))}
      </div>

      {/* Revision Targets Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-6">
        {/* Today's Target */}
        <div className="p-5 rounded-2xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-800/40 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400">
            <span className="flex items-center gap-1">
              <Zap className="w-4 h-4 fill-blue-500" /> Today's Revision Target
            </span>
            <span className="px-2 py-0.5 rounded-md bg-blue-200 dark:bg-blue-900 text-[10px]">45 Mins</span>
          </div>
          <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
            Physics: Electromagnetic Induction & Faraday's Law
          </p>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
            Focus on 5 flux change numerical problems & Lenz's direction rules.
          </span>
        </div>

        {/* Tomorrow's Goal */}
        <div className="p-5 rounded-2xl bg-indigo-50/70 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/40 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-indigo-600 dark:text-indigo-400">
            <span className="flex items-center gap-1">
              <Target className="w-4 h-4" /> Tomorrow's Goal
            </span>
            <span className="px-2 py-0.5 rounded-md bg-indigo-200 dark:bg-indigo-900 text-[10px]">60 Mins</span>
          </div>
          <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
            Mathematics: Integration by Parts & Partial Fractions
          </p>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
            Complete 10 step-by-step calculus past paper questions.
          </span>
        </div>

        {/* Last Week Strategy */}
        <div className="p-5 rounded-2xl bg-emerald-50/70 dark:bg-emerald-950/30 border border-emerald-200 dark:border-emerald-800/40 space-y-2">
          <div className="flex items-center justify-between text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <span className="flex items-center gap-1">
              <Sparkles className="w-4 h-4" /> Final Week Strategy
            </span>
            <span className="px-2 py-0.5 rounded-md bg-emerald-200 dark:bg-emerald-900 text-[10px]">Full Review</span>
          </div>
          <p className="text-sm font-bold text-slate-800 dark:text-slate-100">
            Full Exam Simulation & Error Log Diagnostic
          </p>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 block">
            3 timed mock papers + PIXO flashcard active recall.
          </span>
        </div>
      </div>

      {/* Timeline Roadmap */}
      <div className="mt-8 pt-6 border-t border-slate-200 dark:border-slate-800 space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-2">
          <Brain className="w-4 h-4 text-blue-500" />
          AI Adaptive Roadmap Schedule
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
          {timelineNodes.map((node, i) => (
            <div
              key={i}
              className={`p-4 rounded-2xl border text-xs space-y-1.5 relative ${
                node.status === "Completed"
                  ? "bg-emerald-50/40 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800/50"
                  : node.status === "In Progress"
                  ? "bg-blue-50/60 dark:bg-blue-950/40 border-blue-400 dark:border-blue-700 font-semibold"
                  : "bg-slate-50 dark:bg-slate-800/40 border-slate-200 dark:border-slate-700 opacity-70"
              }`}
            >
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-bold text-slate-400">{node.date}</span>
                <span
                  className={`px-2 py-0.5 rounded-full text-[9px] font-extrabold uppercase ${
                    node.status === "Completed"
                      ? "bg-emerald-500 text-white"
                      : node.status === "In Progress"
                      ? "bg-blue-600 text-white animate-pulse"
                      : "bg-slate-200 dark:bg-slate-700 text-slate-600 dark:text-slate-300"
                  }`}
                >
                  {node.status}
                </span>
              </div>
              <p className="font-bold text-slate-900 dark:text-white leading-snug">{node.phase}</p>
              <span className="text-[11px] text-slate-500 dark:text-slate-400 block leading-tight">
                {node.detail}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
