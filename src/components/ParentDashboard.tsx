import React, { useState } from "react";
import { StudentFullProfile, SubjectDetail } from "../types";
import { SubjectPortionsModal } from "./SubjectPortionsModal";
import {
  UserCheck,
  CheckCircle2,
  Clock,
  MessageSquare,
  Sparkles,
  Award,
  AlertTriangle,
  HeartHandshake,
  BookOpen,
  ChevronRight,
} from "lucide-react";

interface ParentDashboardProps {
  students: StudentFullProfile[];
  activeStudentIndex: number;
  setActiveStudentIndex: (idx: number) => void;
  setCurrentView: (v: string) => void;
  onOpenAiTutor?: (prompt?: string) => void;
}

export const ParentDashboard: React.FC<ParentDashboardProps> = ({
  students,
  activeStudentIndex,
  setActiveStudentIndex,
  setCurrentView,
  onOpenAiTutor,
}) => {
  const child = students[activeStudentIndex] || students[0];
  const [selectedSubjectModal, setSelectedSubjectModal] = useState<SubjectDetail | null>(null);

  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-100 py-8 px-4 sm:px-6 lg:px-8 space-y-8 transition-colors relative z-10">
      <div className="max-w-7xl mx-auto space-y-8">
        {/* Child Summary Profile (High-contrast Light & Dark Theme) */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_10px_35px_-5px_rgba(0,0,0,0.05)] space-y-6">
          {/* Child Summary Details */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
            <div className="flex items-center space-x-4">
              <img
                src={child.avatar}
                alt={child.name}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-2xl object-cover ring-4 ring-emerald-500/30 shadow-md shrink-0"
              />
              <div className="space-y-1.5">
                {/* Student Name - Prominently visible in both Light and Dark mode */}
                <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                  {child.name}
                </h2>
                <div className="flex items-center space-x-2 flex-wrap gap-y-1 text-xs text-slate-600 dark:text-slate-300 font-medium">
                  <span className="px-2.5 py-0.5 rounded-md bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 font-extrabold border border-emerald-200 dark:border-emerald-800">
                    {child.grade}
                  </span>
                  <span>•</span>
                  <span>
                    Overall Score:{" "}
                    <strong className="text-slate-900 dark:text-white font-black">{child.overallScore}%</strong>
                  </span>
                  <span>•</span>
                  <span>
                    Predicted Target:{" "}
                    <strong className="text-emerald-600 dark:text-emerald-400 font-black">{child.predictedFinalScore}%</strong>
                  </span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-3 shrink-0">
              <span
                className={`px-4 py-2 rounded-2xl text-xs font-black shadow-xs ${
                  child.riskLevel === "Safe"
                    ? "bg-emerald-100 dark:bg-emerald-950/80 text-emerald-800 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800"
                    : child.riskLevel === "Needs Attention"
                    ? "bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-800"
                    : "bg-rose-100 dark:bg-rose-950/80 text-rose-800 dark:text-rose-300 border border-rose-300 dark:border-rose-800"
                }`}
              >
                Risk Status: {child.riskLevel}
              </span>
            </div>
          </div>
        </div>

        {/* Quick Stats Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="p-5 rounded-3xl glass-card space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Class Attendance</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-3xl font-black">{child.attendance}%</div>
            <p className="text-[11px] text-slate-500">Kaggle Benchmark: &gt;80%</p>
          </div>

          <div className="p-5 rounded-3xl glass-card space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Weekly Home Study</span>
              <Clock className="w-4 h-4 text-blue-500" />
            </div>
            <div className="text-3xl font-black">{child.hoursStudied} hrs/wk</div>
            <p className="text-[11px] text-slate-500">Sleep: {child.sleepHours} hrs/night</p>
          </div>

          <div className="p-5 rounded-3xl glass-card space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Current Average Score</span>
              <Award className="w-4 h-4 text-indigo-500" />
            </div>
            <div className="text-3xl font-black">{child.overallScore}%</div>
            <p className="text-[11px] text-indigo-600 dark:text-indigo-400 font-semibold">
              Predicted: {child.predictedFinalScore}%
            </p>
          </div>

          <div className="p-5 rounded-3xl glass-card space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Study Streak</span>
              <Sparkles className="w-4 h-4 text-amber-500" />
            </div>
            <div className="text-3xl font-black text-amber-500">{child.streakDays} Days</div>
            <p className="text-[11px] text-slate-500">{child.xpPoints} XP Earned</p>
          </div>
        </div>

        {/* Teacher Feedback & AI Suggestions */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          <div className="lg:col-span-6 p-6 rounded-3xl glass-card space-y-4">
            <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
              <MessageSquare className="w-5 h-5" />
              <span>Teacher Observation & Feedback</span>
            </div>

            <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 space-y-2 backdrop-blur-md">
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                "{child.teacherFeedback || `${child.name} demonstrates steady class participation with ${child.attendance}% attendance. Consistent daily revision on weak sub-topics will help achieve the target ${child.predictedFinalScore}% score.`}"
              </p>
              <span className="text-[10px] text-slate-400 block text-right">— Lead Educator, Grade 12</span>
            </div>
          </div>

          <div className="lg:col-span-6 p-6 rounded-3xl glass-card space-y-4">
            <div className="flex items-center space-x-2 text-emerald-600 dark:text-emerald-400 font-bold text-sm">
              <HeartHandshake className="w-5 h-5" />
              <span>AI Parent Actionable Advice</span>
            </div>

            <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-2 backdrop-blur-md">
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                "{child.parentAdvice || `Support ${child.name} by setting aside 45 minutes every evening for focused, distraction-free study on weak concepts.`}"
              </p>
            </div>
          </div>
        </div>

        {/* Subject Breakdown Cards */}
        <div className="p-6 rounded-3xl glass-card space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-bold text-slate-900 dark:text-white">Subject Marks & Syllabus Progress</h3>
            <span className="text-xs text-indigo-600 dark:text-indigo-400 font-semibold">Click subject to view syllabus breakdown</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {(child.subjects || []).map((sub) => (
              <div
                key={sub.id}
                onClick={() => setSelectedSubjectModal(sub)}
                className="p-4 rounded-2xl bg-white/40 dark:bg-slate-800/40 border border-white/30 dark:border-white/10 space-y-2 backdrop-blur-md cursor-pointer hover:border-emerald-500/60 hover:shadow-lg transition-all group"
              >
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className="flex items-center space-x-1.5">
                    <span>{sub.name}</span>
                  </span>
                  <span className="text-indigo-600 dark:text-indigo-400">{sub.currentScore}%</span>
                </div>
                <div className="w-full bg-slate-200/50 dark:bg-slate-700/50 h-2 rounded-full overflow-hidden">
                  <div className="bg-gradient-to-r from-teal-500 to-emerald-600 h-full" style={{ width: `${sub.currentScore}%` }} />
                </div>
                <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1">
                  <span>Target: <strong>{sub.predictedScore}%</strong> • Weak: {(sub.weakTopics || []).join(", ")}</span>
                  <ChevronRight className="w-3.5 h-3.5 text-slate-400 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Parent Subject Syllabus Modal */}
      {selectedSubjectModal && (
        <SubjectPortionsModal
          subject={selectedSubjectModal}
          studentName={child.name}
          onClose={() => setSelectedSubjectModal(null)}
          onOpenAiTutor={(topicPrompt) => {
            setSelectedSubjectModal(null);
            if (onOpenAiTutor) {
              onOpenAiTutor(topicPrompt);
            } else {
              setCurrentView("ai-tutor");
            }
          }}
        />
      )}
    </div>
  );
};
