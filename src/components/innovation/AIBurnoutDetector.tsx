import React, { useState } from "react";
import { motion } from "motion/react";
import {
  Activity,
  Heart,
  Moon,
  Clock,
  Battery,
  AlertTriangle,
  CheckCircle,
  Sparkles,
  Sliders,
  ShieldCheck,
  Brain,
  Zap,
} from "lucide-react";

export const AIBurnoutDetector: React.FC = () => {
  const [studyHours, setStudyHours] = useState<number>(8.5);
  const [sleepHours, setSleepHours] = useState<number>(5.5);
  const [stressLevel, setStressLevel] = useState<"Low" | "Moderate" | "High" | "Severe">("High");
  const [attendance, setAttendance] = useState<number>(88);
  const [homework, setHomework] = useState<number>(82);

  // Dynamic AI calculation
  const calcBurnout = () => {
    let score = 30; // base
    if (studyHours > 8) score += (studyHours - 8) * 8;
    if (sleepHours < 7) score += (7 - sleepHours) * 12;
    if (stressLevel === "Moderate") score += 10;
    if (stressLevel === "High") score += 25;
    if (stressLevel === "Severe") score += 40;
    if (attendance < 75) score += 10;
    return Math.min(98, Math.max(12, Math.round(score)));
  };

  const burnoutScore = calcBurnout();
  const mentalWellnessScore = Math.max(10, Math.min(100, Math.round(100 - burnoutScore * 0.75)));
  const learningEfficiency = Math.max(15, Math.min(100, Math.round(100 - burnoutScore * 0.6 + (sleepHours >= 7 ? 15 : 0))));

  const getStatusColor = (score: number) => {
    if (score >= 70) return { text: "text-rose-500", bg: "bg-rose-500", border: "border-rose-500/30", label: "High Burnout Risk" };
    if (score >= 45) return { text: "text-amber-500", bg: "bg-amber-500", border: "border-amber-500/30", label: "Moderate Fatigue" };
    return { text: "text-emerald-500", bg: "bg-emerald-500", border: "border-emerald-500/30", label: "Optimal Mental Balance" };
  };

  const status = getStatusColor(burnoutScore);

  return (
    <div className="rounded-3xl bg-slate-900 border border-slate-800 text-white p-6 sm:p-8 shadow-2xl relative overflow-hidden">
      {/* Background Glow */}
      <div className="absolute top-0 right-0 w-80 h-80 bg-rose-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-80 h-80 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-rose-500/20 text-rose-300 border border-rose-500/30 inline-flex items-center gap-1.5 mb-2">
            <Activity className="w-3.5 h-3.5 text-rose-400 animate-pulse" />
            AI Biometric Telemetry
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            AI Burnout & Mental Wellness Detector
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Real-time cognitive stamina monitoring analyzing study duration, sleep hygiene, and workload stress.
          </p>
        </div>

        <div className="flex items-center space-x-2 bg-slate-950/80 px-4 py-2 rounded-2xl border border-slate-800">
          <Brain className="w-5 h-5 text-cyan-400 animate-pulse" />
          <span className="text-xs font-bold text-slate-300">Live Cognitive Monitoring</span>
        </div>
      </div>

      {/* Interactive Controls & Gauges Grid */}
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
        {/* Left Column: Sliders & Factors (7 Cols) */}
        <div className="lg:col-span-7 space-y-5 bg-slate-950/60 p-5 rounded-2xl border border-slate-800">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-bold text-slate-200 flex items-center gap-2">
              <Sliders className="w-4 h-4 text-cyan-400" />
              Adjust Telemetry Factors
            </h3>
            <span className="text-[11px] text-slate-400 italic">Drag sliders to test AI re-evaluation</span>
          </div>

          {/* Study Hours Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-blue-400" />
                Daily Study Hours
              </span>
              <span className="text-blue-400 font-extrabold">{studyHours} hrs/day</span>
            </div>
            <input
              type="range"
              min="2"
              max="14"
              step="0.5"
              value={studyHours}
              onChange={(e) => setStudyHours(parseFloat(e.target.value))}
              className="w-full accent-blue-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
          </div>

          {/* Sleep Hours Slider */}
          <div className="space-y-1.5">
            <div className="flex justify-between text-xs font-semibold">
              <span className="text-slate-300 flex items-center gap-1.5">
                <Moon className="w-3.5 h-3.5 text-indigo-400" />
                Nightly Sleep Hours
              </span>
              <span className={`font-extrabold ${sleepHours < 7 ? "text-rose-400" : "text-emerald-400"}`}>
                {sleepHours} hrs/night
              </span>
            </div>
            <input
              type="range"
              min="3"
              max="10"
              step="0.5"
              value={sleepHours}
              onChange={(e) => setSleepHours(parseFloat(e.target.value))}
              className="w-full accent-indigo-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
            />
          </div>

          {/* Stress Level Toggle */}
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-slate-300 block">Perceived Stress Level</label>
            <div className="grid grid-cols-4 gap-2">
              {(["Low", "Moderate", "High", "Severe"] as const).map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setStressLevel(lvl)}
                  className={`py-2 rounded-xl text-xs font-bold transition border cursor-pointer ${
                    stressLevel === lvl
                      ? "bg-rose-500/20 border-rose-500 text-rose-300 shadow-md"
                      : "bg-slate-900 border-slate-800 text-slate-400 hover:text-slate-200"
                  }`}
                >
                  {lvl}
                </button>
              ))}
            </div>
          </div>

          {/* Attendance & Homework Dual Range */}
          <div className="grid grid-cols-2 gap-4 pt-2">
            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-300">Attendance</span>
                <span className="text-cyan-400 font-bold">{attendance}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={attendance}
                onChange={(e) => setAttendance(parseInt(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
            </div>

            <div className="space-y-1">
              <div className="flex justify-between text-xs font-semibold">
                <span className="text-slate-300">Homework Rate</span>
                <span className="text-emerald-400 font-bold">{homework}%</span>
              </div>
              <input
                type="range"
                min="50"
                max="100"
                value={homework}
                onChange={(e) => setHomework(parseInt(e.target.value))}
                className="w-full accent-emerald-500 cursor-pointer h-2 bg-slate-800 rounded-lg"
              />
            </div>
          </div>
        </div>

        {/* Right Column: AI Animated Gauges & Health Meters (5 Cols) */}
        <div className="lg:col-span-5 flex flex-col justify-between space-y-4">
          {/* Main Burnout Circular Meter */}
          <div className="bg-slate-950/80 p-6 rounded-2xl border border-slate-800 text-center relative overflow-hidden">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400 block mb-2">
              Composite Burnout Index
            </span>

            <div className="relative w-36 h-36 mx-auto flex items-center justify-center my-2">
              {/* Circular SVG Gauge */}
              <svg className="w-full h-full transform -rotate-90">
                <circle
                  cx="72"
                  cy="72"
                  r="58"
                  stroke="currentColor"
                  strokeWidth="10"
                  className="text-slate-800"
                  fill="transparent"
                />
                <circle
                  cx="72"
                  cy="72"
                  r="58"
                  stroke="currentColor"
                  strokeWidth="10"
                  strokeDasharray={364}
                  strokeDashoffset={364 - (364 * burnoutScore) / 100}
                  strokeLinecap="round"
                  className={`${status.text} transition-all duration-700`}
                  fill="transparent"
                />
              </svg>

              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className={`text-3xl font-black ${status.text}`}>{burnoutScore}%</span>
                <span className="text-[10px] text-slate-400 font-bold uppercase">Risk Score</span>
              </div>
            </div>

            <span className={`inline-block px-3 py-1 rounded-full text-xs font-extrabold ${status.bg}/20 ${status.text} border ${status.border} mt-1`}>
              {status.label}
            </span>
          </div>

          {/* Mental Wellness & Learning Efficiency Dual Progress Cards */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-300 mb-1">
                <Heart className="w-4 h-4 text-rose-400" />
                <span>Mental Wellness</span>
              </div>
              <div className="text-xl font-extrabold text-white mt-1">{mentalWellnessScore}/100</div>
              <div className="w-full bg-slate-800 h-2 rounded-full mt-2 overflow-hidden">
                <div
                  className="bg-rose-500 h-full rounded-full transition-all duration-500"
                  style={{ width: `${mentalWellnessScore}%` }}
                />
              </div>
            </div>

            <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
              <div className="flex items-center space-x-2 text-xs font-bold text-slate-300 mb-1">
                <Zap className="w-4 h-4 text-cyan-400" />
                <span>Efficiency Rate</span>
              </div>
              <div className="text-xl font-extrabold text-white mt-1">{learningEfficiency}%</div>
              <div className="w-full bg-slate-800 h-2 rounded-full mt-2 overflow-hidden">
                <div
                  className="bg-cyan-400 h-full rounded-full transition-all duration-500"
                  style={{ width: `${learningEfficiency}%` }}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* AI Health Insight Banner */}
      <motion.div
        key={burnoutScore}
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 mt-6 p-5 rounded-2xl bg-gradient-to-r from-blue-950/80 via-slate-900 to-indigo-950/80 border border-blue-500/30 flex items-start space-x-4"
      >
        <div className="p-2.5 rounded-xl bg-blue-600 text-white shrink-0 shadow-md">
          <Sparkles className="w-5 h-5 text-cyan-300" />
        </div>

        <div className="space-y-1">
          <h4 className="text-xs font-bold uppercase tracking-wider text-cyan-300 flex items-center gap-1.5">
            AI Cognitive Recommendation
          </h4>
          <p className="text-xs sm:text-sm text-slate-200 leading-relaxed italic">
            "Your study hours ({studyHours}h) have increased while sleep ({sleepHours}h) has decreased. Taking a 30-minute break and maintaining at least 7 hours of sleep may improve retention by up to 18%."
          </p>
        </div>
      </motion.div>
    </div>
  );
};
