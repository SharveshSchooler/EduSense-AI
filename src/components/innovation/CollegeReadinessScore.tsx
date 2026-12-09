import React from "react";
import { motion } from "motion/react";
import {
  GraduationCap,
  Award,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  BookOpen,
  Compass,
  ArrowRight,
} from "lucide-react";
import {
  ResponsiveContainer,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
} from "recharts";

export const CollegeReadinessScore: React.FC = () => {
  const overallScore = 85;

  const factors = [
    { name: "Attendance", score: 92, target: 95 },
    { name: "Academic Performance", score: 88, target: 92 },
    { name: "Consistency", score: 80, target: 85 },
    { name: "Projects & Lab Work", score: 90, target: 90 },
    { name: "Practical Skills", score: 85, target: 88 },
    { name: "Communication", score: 82, target: 85 },
  ];

  const radarData = factors.map((f) => ({
    factor: f.name.split(" ")[0],
    score: f.score,
    target: f.target,
  }));

  const recommendations = [
    "Complete 2 Advanced STEM practical projects to boost Tier-1 Engineering admission probability to 92%.",
    "Maintain daily study consistency for 14 consecutive days to improve the Consistency index from 80 to 88.",
    "Participate in the upcoming Physics Science Olympiad simulation to strengthen academic distinction.",
  ];

  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xl transition-all">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 inline-flex items-center gap-1.5 mb-2">
            <GraduationCap className="w-3.5 h-3.5" />
            University Admissions Index
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            AI College Readiness Index
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Holistic evaluation comparing academic scores, laboratory achievements, attendance, and extracurricular consistency against top university admission standards.
          </p>
        </div>

        {/* Overall Score Badge */}
        <div className="flex items-center space-x-3 bg-gradient-to-br from-blue-600 to-indigo-600 text-white p-4 rounded-2xl shadow-lg shadow-blue-500/20">
          <Award className="w-8 h-8 text-amber-300" />
          <div>
            <span className="text-[10px] uppercase font-bold text-blue-200 block">Readiness Index</span>
            <span className="text-2xl font-black">{overallScore} / 100</span>
          </div>
        </div>
      </div>

      {/* Main Grid: Factor Meters + Radar Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-6">
        {/* Factor Progress Bars (7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
            Key Admission Criteria Breakdown
          </h3>

          <div className="space-y-3">
            {factors.map((f, i) => (
              <div key={i} className="p-3.5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 space-y-1.5">
                <div className="flex justify-between text-xs font-bold">
                  <span className="text-slate-800 dark:text-slate-200">{f.name}</span>
                  <span className="text-blue-600 dark:text-blue-400">{f.score} / 100</span>
                </div>
                <div className="w-full bg-slate-200 dark:bg-slate-700 h-2.5 rounded-full overflow-hidden">
                  <div
                    className="bg-gradient-to-r from-blue-600 to-cyan-400 h-full rounded-full transition-all duration-700"
                    style={{ width: `${f.score}%` }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Radar Chart (5 Cols) */}
        <div className="lg:col-span-5 bg-slate-50 dark:bg-slate-800/50 p-5 rounded-2xl border border-slate-200 dark:border-slate-700 flex flex-col justify-between">
          <h3 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400 text-center mb-2">
            6-Axis Holistic Portfolio
          </h3>

          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <RadarChart data={radarData}>
                <PolarGrid stroke="#64748b" opacity={0.3} />
                <PolarAngleAxis dataKey="factor" stroke="#64748b" fontSize={10} />
                <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#64748b" opacity={0.3} />
                <Radar name="Readiness" dataKey="score" stroke="#2563eb" fill="#3b82f6" fillOpacity={0.4} />
              </RadarChart>
            </ResponsiveContainer>
          </div>

          <div className="text-center pt-2 border-t border-slate-200 dark:border-slate-700/60">
            <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
              ✓ Tier-1 STEM Admissions Ready
            </span>
          </div>
        </div>
      </div>

      {/* AI Recommendations */}
      <div className="mt-6 p-5 rounded-2xl bg-blue-50/60 dark:bg-slate-800/80 border border-blue-200 dark:border-slate-700 space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-cyan-300 flex items-center gap-1.5">
          <Sparkles className="w-4 h-4 text-blue-500" />
          Strategic AI Recommendations for Admission Boost
        </h4>

        <div className="space-y-2">
          {recommendations.map((rec, idx) => (
            <div key={idx} className="flex items-start space-x-2 text-xs text-slate-700 dark:text-slate-200">
              <CheckCircle2 className="w-4 h-4 text-blue-600 dark:text-cyan-400 shrink-0 mt-0.5" />
              <span>{rec}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
