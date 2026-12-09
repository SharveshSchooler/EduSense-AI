import React from "react";
import { Github, Heart, Sparkles, BookOpen } from "lucide-react";
import { EduSenseLogo } from "./Logo";

export const Footer: React.FC<{ setCurrentView: (v: string) => void }> = ({ setCurrentView }) => {
  return (
    <footer className="glass-panel border-t border-white/10 text-slate-400 py-12 relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          {/* Brand Col */}
          <div className="space-y-4">
            <EduSenseLogo size="lg" showText={true} />
            <p className="text-xs text-slate-400 leading-relaxed">
              Predicting student performance, detecting hidden learning bottlenecks, and empowering teachers with machine learning insights powered by Kaggle data and Gemini AI.
            </p>
            <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-indigo-500/10 text-[11px] text-indigo-400 border border-indigo-500/20 backdrop-blur-md">
              <Sparkles className="w-3 h-3 text-cyan-400" />
              <span>EduSense AI Edition</span>
            </div>
          </div>

          {/* Nav Links */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Platform Navigation</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setCurrentView("landing")} className="hover:text-indigo-400 transition">
                  Product Overview
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView("student-dash")} className="hover:text-indigo-400 transition">
                  Student Dashboard
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView("teacher-dash")} className="hover:text-indigo-400 transition">
                  Teacher Analytics Console
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView("parent-dash")} className="hover:text-indigo-400 transition">
                  Parent Portal
                </button>
              </li>
            </ul>
          </div>

          {/* AI Tools */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">AI Intelligence Tools</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button onClick={() => setCurrentView("ai-tutor")} className="hover:text-indigo-400 transition">
                  PIXO AI Academic Tutor
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView("study-planner")} className="hover:text-indigo-400 transition">
                  AI Study Schedule Generator
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView("teacher-dash")} className="hover:text-indigo-400 transition">
                  Automated Academic Report AI
                </button>
              </li>
              <li>
                <button onClick={() => setCurrentView("student-dash")} className="hover:text-indigo-400 transition">
                  AI Weakness Diagnostics
                </button>
              </li>
            </ul>
          </div>

          {/* Kaggle & Dataset */}
          <div>
            <h4 className="text-sm font-bold text-slate-900 dark:text-white mb-3">Dataset & Research</h4>
            <div className="p-4 rounded-2xl glass-card space-y-2">
              <div className="flex items-center space-x-2 text-xs font-semibold text-slate-200">
                <BookOpen className="w-4 h-4 text-cyan-400" />
                <span>Kaggle Performance Factors</span>
              </div>
              <p className="text-[11px] text-slate-400 leading-tight">
                Trained on real factor variables: Attendance, Hours Studied, Sleep Hours, Parental Involvement, Tutoring & Physical Activity.
              </p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200/20 dark:border-slate-800/60 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 space-y-4 sm:space-y-0">
          <p>© {new Date().getFullYear()} EduSense AI. All rights reserved.</p>
          <div className="flex items-center space-x-4">
            <span className="flex items-center">
              Engineered with <Heart className="w-3.5 h-3.5 mx-1 text-rose-500 fill-rose-500" /> for EdTech Innovation
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
