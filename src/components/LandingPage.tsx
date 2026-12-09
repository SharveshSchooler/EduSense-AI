import React, { useState } from "react";
import { AIBotLogo } from "./AIBotLogo";
import {
  BrainCircuit,
  TrendingUp,
  Sparkles,
  ShieldCheck,
  Zap,
  Target,
  Unlink,
  Bot,
  Users,
  CheckCircle2,
  ArrowRight,
  BarChart3,
  BookOpen,
  Award,
  AlertTriangle,
  PlayCircle,
  Sliders,
  Clock,
  Activity,
} from "lucide-react";

interface LandingPageProps {
  setCurrentView: (v: string) => void;
  setUserRole: (role: any) => void;
}

export const LandingPage: React.FC<LandingPageProps> = ({ setCurrentView, setUserRole }) => {
  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-100 transition-colors relative z-10">
      {/* Hero Section */}
      <section className="relative pt-12 pb-20 md:pt-20 md:pb-32 overflow-hidden">
        {/* Glow ambient background graphics */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gradient-to-tr from-indigo-500/20 via-blue-500/20 to-cyan-500/10 blur-3xl rounded-full pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto space-y-6">
            <div className="inline-flex items-center space-x-2 px-3.5 py-1.5 rounded-full bg-indigo-500/15 text-indigo-700 dark:text-indigo-300 border border-indigo-500/30 text-xs font-semibold shadow-xs backdrop-blur-md">
              <Sparkles className="w-4 h-4 text-indigo-500 animate-spin" />
              <span>Next-Gen Predictive AI for Education</span>
            </div>

            <h1 className="text-4xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]">
              Predict. Personalize.{" "}
              <span className="bg-gradient-to-r from-indigo-500 via-blue-500 to-cyan-400 bg-clip-text text-transparent">
                Empower Learning.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed font-normal">
              Most schools only display grades after exams are over. <strong className="text-slate-900 dark:text-white">EduSense AI</strong> analyzes key student performance factors—study hours, attendance, sleep, and assignment patterns—to detect learning decline <span className="underline decoration-indigo-500 decoration-2 font-semibold">before it happens</span>.
            </p>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3">
              <button
                onClick={() => {
                  setUserRole("student");
                  setCurrentView("student-dash");
                }}
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-semibold text-sm shadow-lg shadow-indigo-600/30 flex items-center justify-center space-x-2 transition-all transform hover:-translate-y-0.5"
              >
                <span>Launch Student Hub</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                onClick={() => {
                  setUserRole("teacher");
                  setCurrentView("teacher-dash");
                }}
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl glass-card text-slate-800 dark:text-slate-100 font-semibold text-sm hover:border-indigo-400 transition flex items-center justify-center space-x-2"
              >
                <Users className="w-4 h-4 text-indigo-500" />
                <span>Teacher Analytics Console</span>
              </button>
            </div>

            {/* Quick Proof Pills */}
            <div className="pt-6 flex flex-wrap justify-center items-center gap-6 text-xs text-slate-500 dark:text-slate-400 font-medium">
              <span className="flex items-center">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-1.5" /> 89% Prediction Accuracy
              </span>
              <span className="flex items-center">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-1.5" /> Multi-Factor AI Model
              </span>
              <span className="flex items-center">
                <CheckCircle2 className="w-4 h-4 text-emerald-500 mr-1.5" /> Powered by Gemini AI
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="py-20 border-t border-white/20 dark:border-slate-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h2 className="text-xs font-extrabold uppercase tracking-widest text-indigo-600 dark:text-indigo-400">
              Core Capabilities
            </h2>
            <p className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
              Beyond Simple Marksheets
            </p>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              EduSense AI transforms passive educational data into actionable study strategies and early interventions.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="p-6 rounded-3xl glass-card space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 flex items-center justify-center border border-indigo-500/30">
                <TrendingUp className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">AI Performance Prediction</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Uses historical test records, attendance percentages, and study habits to predict final test scores with confidence ranges.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="p-6 rounded-3xl glass-card space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-blue-500/20 text-blue-600 dark:text-blue-400 flex items-center justify-center border border-blue-500/30">
                <Unlink className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">AI Weakness Detection</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Instead of simply saying "Math = 65%", EduSense AI explains: "You lose marks in Algebra because your quiz speed drops during multi-variable simplification."
              </p>
            </div>

            {/* Feature 3 */}
            <div className="p-6 rounded-3xl glass-card space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-cyan-500/20 text-cyan-600 dark:text-cyan-400 flex items-center justify-center border border-cyan-500/30 overflow-hidden">
                <AIBotLogo className="w-10 h-10" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Conversational PIXO AI Tutor</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Students can ask PIXO to explain Newton's Laws, generate revision flashcards, teach Trigonometry step-by-step, or run interactive mock quizzes.
              </p>
            </div>

            {/* Feature 4 */}
            <div className="p-6 rounded-3xl glass-card space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-purple-500/20 text-purple-600 dark:text-purple-400 flex items-center justify-center border border-purple-500/30">
                <BarChart3 className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Automated Academic Reports</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Teachers click one button to generate comprehensive, professional academic reports detailing strengths, weaknesses, parent advice, and next steps.
              </p>
            </div>

            {/* Feature 5 */}
            <div className="p-6 rounded-3xl glass-card space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 flex items-center justify-center border border-emerald-500/30">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Gamification & Study Streaks</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Earn XP points, unlock badges, maintain study streaks, and complete daily challenges to stay motivated and build healthy learning habits.
              </p>
            </div>

            {/* Feature 6 */}
            <div className="p-6 rounded-3xl glass-card space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-rose-500/20 text-rose-600 dark:text-rose-400 flex items-center justify-center border border-rose-500/30">
                <AlertTriangle className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">Risk Detection System</h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                Automatically categorizes students into Safe (Green), Needs Attention (Yellow), and High Risk (Red) for early intervention.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action CTA */}
      <section className="py-20 text-center">
        <div className="max-w-4xl mx-auto px-4 space-y-6">
          <h2 className="text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Ready to Transform Academic Performance with AI?
          </h2>
          <p className="text-sm text-slate-600 dark:text-slate-400 max-w-xl mx-auto">
            Experience EduSense AI today. Switch between Student, Teacher, and Parent personas seamlessly.
          </p>
          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <button
              onClick={() => {
                setUserRole("student");
                setCurrentView("student-dash");
              }}
              className="px-6 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-lg transition"
            >
              Launch Demo Student Hub
            </button>
            <button
              onClick={() => setCurrentView("ai-tutor")}
              className="px-6 py-3.5 rounded-2xl glass-card hover:bg-white/60 dark:hover:bg-slate-800/60 font-bold text-xs transition"
            >
              Chat with PIXO AI
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
