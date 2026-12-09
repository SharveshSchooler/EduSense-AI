import React, { useState, useEffect } from "react";
import { motion } from "motion/react";
import {
  Sparkles,
  Zap,
  BrainCircuit,
  Bot,
  FileCode,
  Activity,
  FileText,
  Trophy,
  Clock,
  Grid,
  Lightbulb,
  GraduationCap,
  Layers,
  ChevronRight,
  Compass,
} from "lucide-react";
import { StudentFullProfile } from "../types";
import { AILearningTwin } from "./innovation/AILearningTwin";
import { AIExamSimulator } from "./innovation/AIExamSimulator";
import { AIBurnoutDetector } from "./innovation/AIBurnoutDetector";
import { AIParentSummary } from "./innovation/AIParentSummary";
import { AIDailyChallenge } from "./innovation/AIDailyChallenge";
import { SmartRevisionCountdown } from "./innovation/SmartRevisionCountdown";
import { LearningHeatmap } from "./innovation/LearningHeatmap";
import { AIInsightCenter } from "./innovation/AIInsightCenter";
import { CollegeReadinessScore } from "./innovation/CollegeReadinessScore";

interface AIInnovationHubProps {
  students: StudentFullProfile[];
  activeStudentIndex: number;
  setActiveStudentIndex: (idx: number) => void;
  setCurrentView: (v: string) => void;
  onOpenAiTutor?: (prompt?: string) => void;
}

export const AIInnovationHub: React.FC<AIInnovationHubProps> = ({
  students,
  activeStudentIndex,
  setActiveStudentIndex,
  setCurrentView,
  onOpenAiTutor,
}) => {
  const activeStudent = students[activeStudentIndex] || students[0];
  const [activeSection, setActiveSection] = useState<string>("learning-twin");

  const sectionsNav = [
    { id: "learning-twin", label: "AI Learning Twin", icon: Bot, badge: "Digital Avatar" },
    { id: "exam-simulator", label: "Exam Simulator", icon: FileCode, badge: "Adaptive" },
    { id: "burnout-detector", label: "Burnout Detector", icon: Activity, badge: "Health" },
    { id: "parent-summary", label: "Parent Summary", icon: FileText, badge: "Reports" },
    { id: "daily-challenge", label: "Daily Challenge", icon: Trophy, badge: "XP Quest" },
    { id: "revision-countdown", label: "Revision Countdown", icon: Clock, badge: "Smart Plan" },
    { id: "learning-heatmap", label: "Learning Heatmap", icon: Grid, badge: "Matrix" },
    { id: "insight-center", label: "AI Insight Center", icon: Lightbulb, badge: "Kaggle ML" },
    { id: "college-readiness", label: "College Readiness", icon: GraduationCap, badge: "Index" },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 200;
      for (const sec of sectionsNav) {
        const el = document.getElementById(sec.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sec.id);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const scrollToSection = (secId: string) => {
    setActiveSection(secId);
    const el = document.getElementById(secId);
    if (el) {
      const yOffset = -80;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Hero Welcome Banner */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-blue-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-10 border border-blue-500/20 shadow-2xl"
      >
        <div className="absolute top-0 right-0 -mt-10 -mr-10 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-10 -ml-10 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full text-xs font-black uppercase tracking-wider bg-blue-500/20 text-cyan-300 border border-cyan-400/30">
              <Sparkles className="w-4 h-4 text-cyan-400 animate-spin" />
              <span>EduSense AI 3.0 Hub</span>
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-white tracking-tight leading-tight">
              🚀 AI Innovation Hub
            </h1>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
              Experience next-generation predictive learning tools. Interact with digital student twins, simulate adaptive exams, monitor cognitive burnout, generate automated parent reports, and view holistic college readiness index.
            </p>
          </div>

          {/* Quick Active Student Indicator */}
          <div className="bg-slate-900/80 p-4 rounded-2xl border border-slate-800 space-y-2 shrink-0">
            <span className="text-[10px] text-slate-400 font-bold uppercase block">Active Student Context</span>
            <div className="flex items-center space-x-3">
              <img src={activeStudent.avatar} alt={activeStudent.name} className="w-10 h-10 rounded-xl object-cover" />
              <div>
                <h4 className="font-bold text-sm text-white">{activeStudent.name}</h4>
                <p className="text-[11px] text-cyan-400">Predicted Score: {activeStudent.predictedFinalScore}%</p>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Main Layout Container: Left Sidebar Navigation + Right Content */}
      <div className="flex flex-col lg:flex-row gap-8 items-start relative">
        {/* Sticky Sidebar Navigation */}
        <aside className="w-full lg:w-72 shrink-0 lg:sticky lg:top-20 z-20 space-y-4">
          <div className="p-4 sm:p-5 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl space-y-4">
            <div className="flex items-center justify-between pb-3 border-b border-slate-200 dark:border-slate-800">
              <div className="flex items-center space-x-2">
                <Compass className="w-4 h-4 text-blue-600 dark:text-cyan-400 animate-spin" />
                <h3 className="font-extrabold text-xs text-slate-900 dark:text-white uppercase tracking-wider">
                  Hub Navigation
                </h3>
              </div>
              <span className="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-100 dark:bg-blue-900/50 text-blue-600 dark:text-cyan-300">
                9 Modules
              </span>
            </div>

            {/* Vertical Scrollable Sidebar Menu Items */}
            <div className="space-y-1.5 max-h-[50vh] lg:max-h-[calc(100vh-14rem)] overflow-y-auto pr-1 scrollbar-thin">
              {sectionsNav.map((sec) => {
                const Icon = sec.icon;
                const isActive = activeSection === sec.id;
                return (
                  <button
                    key={sec.id}
                    onClick={() => scrollToSection(sec.id)}
                    className={`w-full flex items-center justify-between p-3 rounded-2xl text-xs font-bold transition-all cursor-pointer group ${
                      isActive
                        ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-md shadow-blue-500/20 translate-x-1"
                        : "text-slate-700 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800/80 hover:text-blue-600"
                    }`}
                  >
                    <div className="flex items-center space-x-2.5 truncate">
                      <div className={`p-1.5 rounded-xl ${isActive ? "bg-white/20 text-white" : "bg-slate-100 dark:bg-slate-800 text-slate-500 group-hover:text-blue-600"}`}>
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="truncate">{sec.label}</span>
                    </div>

                    <div className="flex items-center space-x-1 shrink-0">
                      <span
                        className={`text-[9px] font-extrabold uppercase px-2 py-0.5 rounded-full ${
                          isActive
                            ? "bg-white/20 text-white"
                            : "bg-slate-100 dark:bg-slate-800 text-slate-500"
                        }`}
                      >
                        {sec.badge}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        {/* Right Main Content Stream */}
        <main className="flex-1 min-w-0 space-y-10 w-full">
          {/* SECTION 1: AI Learning Twin */}
          <section id="learning-twin" className="scroll-mt-24">
            <AILearningTwin
              student={activeStudent}
              students={students}
              onSelectStudent={(idx) => setActiveStudentIndex(idx)}
            />
          </section>

          {/* SECTION 2: AI Exam Simulator */}
          <section id="exam-simulator" className="scroll-mt-24">
            <AIExamSimulator />
          </section>

          {/* SECTION 3: AI Burnout Detector */}
          <section id="burnout-detector" className="scroll-mt-24">
            <AIBurnoutDetector />
          </section>

          {/* SECTION 4: AI Parent Summary */}
          <section id="parent-summary" className="scroll-mt-24">
            <AIParentSummary student={activeStudent} />
          </section>

          {/* SECTION 5: AI Daily Challenge */}
          <section id="daily-challenge" className="scroll-mt-24">
            <AIDailyChallenge />
          </section>

          {/* SECTION 6: Smart Revision Countdown */}
          <section id="revision-countdown" className="scroll-mt-24">
            <SmartRevisionCountdown />
          </section>

          {/* SECTION 7: Learning Heatmap */}
          <section id="learning-heatmap" className="scroll-mt-24">
            <LearningHeatmap />
          </section>

          {/* SECTION 8: AI Insight Center */}
          <section id="insight-center" className="scroll-mt-24">
            <AIInsightCenter />
          </section>

          {/* SECTION 9: AI College Readiness Score */}
          <section id="college-readiness" className="scroll-mt-24">
            <CollegeReadinessScore />
          </section>
        </main>
      </div>
    </div>
  );
};

