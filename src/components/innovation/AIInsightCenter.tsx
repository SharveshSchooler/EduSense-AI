import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Sparkles,
  TrendingUp,
  BrainCircuit,
  Clock,
  Award,
  Filter,
  CheckCircle,
  Lightbulb,
} from "lucide-react";

interface InsightItem {
  id: string;
  category: "Attendance" | "Study Habits" | "Exam Readiness" | "Performance";
  text: string;
  impact: string;
  confidence: number;
  icon: any;
  color: string;
}

export const AIInsightCenter: React.FC = () => {
  const [filter, setFilter] = useState<string>("All");

  const insights: InsightItem[] = [
    {
      id: "1",
      category: "Attendance",
      text: "Attendance directly impacts Mathematics performance. A 5% drop correlates with a -8.2 mark decrease in algebra midterms.",
      impact: "High Impact (+8.2 marks)",
      confidence: 96,
      icon: TrendingUp,
      color: "from-blue-500 to-indigo-600",
    },
    {
      id: "2",
      category: "Study Habits",
      text: "Improving study consistency by 20 minutes daily could increase predicted final score by 5.4%.",
      impact: "+5.4% Score Boost",
      confidence: 92,
      icon: Clock,
      color: "from-cyan-500 to-teal-600",
    },
    {
      id: "3",
      category: "Exam Readiness",
      text: "Physics practical lab performance is currently 14% above class average due to consistent lab simulation completions.",
      impact: "Top 5% Class Benchmark",
      confidence: 98,
      icon: Award,
      color: "from-emerald-500 to-teal-600",
    },
    {
      id: "4",
      category: "Study Habits",
      text: "Late-night studying past 11:30 PM correlates with a 12% drop in morning chemistry active recall accuracy.",
      impact: "Cognitive Fatigue Risk",
      confidence: 89,
      icon: BrainCircuit,
      color: "from-rose-500 to-amber-600",
    },
    {
      id: "5",
      category: "Performance",
      text: "Completing 3 AI mock exams prior to midterms increases problem-solving speed by 28 seconds per question.",
      impact: "+28s Speed Boost",
      confidence: 95,
      icon: Sparkles,
      color: "from-indigo-500 to-purple-600",
    },
  ];

  const filtered = filter === "All" ? insights : insights.filter((i) => i.category === filter);

  return (
    <div className="rounded-3xl bg-slate-900 border border-slate-800 text-white p-6 sm:p-8 shadow-2xl relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 inline-flex items-center gap-1.5 mb-2">
            <Lightbulb className="w-3.5 h-3.5 text-cyan-400" />
            Kaggle ML Intelligence
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            AI Insight Center
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Predictive data analytics extracted from cross-correlating attendance, sleep cycles, and study habits.
          </p>
        </div>

        {/* Filter Pills */}
        <div className="flex items-center space-x-1.5 bg-slate-950 p-1 rounded-2xl border border-slate-800 overflow-x-auto">
          {["All", "Attendance", "Study Habits", "Exam Readiness", "Performance"].map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition whitespace-nowrap cursor-pointer ${
                filter === cat
                  ? "bg-blue-600 text-white shadow-md"
                  : "text-slate-400 hover:text-white"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      {/* Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
        {filtered.map((item) => {
          const Icon = item.icon;
          return (
            <motion.div
              key={item.id}
              whileHover={{ y: -4, scale: 1.01 }}
              transition={{ duration: 0.2 }}
              className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 hover:border-blue-500/50 shadow-lg space-y-3 relative group overflow-hidden"
            >
              <div className="flex items-center justify-between">
                <div className={`p-2.5 rounded-xl bg-gradient-to-r ${item.color} text-white shadow-md`}>
                  <Icon className="w-5 h-5" />
                </div>
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase bg-slate-800 text-cyan-300 border border-slate-700">
                  {item.confidence}% Confidence
                </span>
              </div>

              <p className="text-xs font-medium text-slate-200 leading-relaxed pt-1">
                "{item.text}"
              </p>

              <div className="pt-2 border-t border-slate-800/80 flex items-center justify-between text-xs">
                <span className="text-[10px] uppercase font-bold text-slate-500">{item.category}</span>
                <span className="font-extrabold text-cyan-400">{item.impact}</span>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
};
