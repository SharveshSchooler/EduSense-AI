import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Trophy,
  Flame,
  Award,
  Zap,
  Code,
  Brain,
  HelpCircle,
  Puzzle,
  CheckCircle2,
  Sparkles,
  ChevronRight,
  TrendingUp,
} from "lucide-react";

export const AIDailyChallenge: React.FC = () => {
  const [activeTab, setActiveTab] = useState<"Quiz" | "Puzzle" | "Coding" | "Logic">("Quiz");
  const [userAnswer, setUserAnswer] = useState<number | string | null>(null);
  const [isAnswered, setIsAnswered] = useState(false);
  const [earnedXP, setEarnedXP] = useState(1250);
  const [earnedBadge, setEarnedBadge] = useState<string | null>(null);

  // Challenges data
  const challenges = {
    Quiz: {
      title: "Physics Circuit Challenge",
      xp: 150,
      points: 50,
      badge: "Speed Solver",
      question: "If three 6Ω resistors are connected in parallel across a 12V DC battery, what is the total current supplied by the battery?",
      options: ["2 Amperes", "6 Amperes", "0.67 Amperes", "12 Amperes"],
      correctIndex: 1,
      explanation: "Equivalent resistance 1/R_eq = 1/6 + 1/6 + 1/6 = 3/6 => R_eq = 2Ω. Total Current I = V/R_eq = 12V / 2Ω = 6 Amperes.",
    },
    Puzzle: {
      title: "Math Logic Grid Puzzle",
      xp: 180,
      points: 60,
      badge: "Logic Ninja",
      question: "Complete the matrix pattern: [2, 4, 8], [3, 9, 27], [4, 16, ?]",
      options: ["32", "48", "64", "128"],
      correctIndex: 2,
      explanation: "Each row follows x, x², x³. For 4: 4¹ = 4, 4² = 16, 4³ = 64.",
    },
    Coding: {
      title: "Python Algorithm Challenge",
      xp: 200,
      points: 75,
      badge: "Code Wizard",
      question: "What is the time complexity of searching an element in a balanced Binary Search Tree (BST) of N nodes?",
      options: ["O(1)", "O(N)", "O(N log N)", "O(log N)"],
      correctIndex: 3,
      explanation: "In a balanced BST, each comparison halves the search space, yielding O(log N) operations.",
    },
    Logic: {
      title: "Analytical Reasoning Puzzle",
      xp: 160,
      points: 50,
      badge: "Mind Master",
      question: "Five students A, B, C, D, E sit in a row. A is to the right of B. E is to the left of B but to the right of C. D is to the right of A. Who sits in the exact middle?",
      options: ["A", "B", "C", "D"],
      correctIndex: 1,
      explanation: "Arrangement from left to right: C -> E -> B -> A -> D. Student B sits in the exact middle position.",
    },
  };

  const currentChallenge = challenges[activeTab];

  const handleOptionClick = (index: number) => {
    if (isAnswered) return;
    setUserAnswer(index);
    setIsAnswered(true);

    if (index === currentChallenge.correctIndex) {
      setEarnedXP((prev) => prev + currentChallenge.xp);
      setEarnedBadge(currentChallenge.badge);
    }
  };

  return (
    <div className="rounded-3xl bg-slate-900 text-white border border-slate-800 p-6 sm:p-8 shadow-2xl relative overflow-hidden">
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div>
          <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-amber-500/20 text-amber-300 border border-amber-500/30 inline-flex items-center gap-1.5 mb-2">
            <Flame className="w-3.5 h-3.5 text-amber-400 animate-bounce" />
            Gamified AI Quest
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-white">
            AI Daily Challenge Hub
          </h2>
          <p className="text-xs text-slate-400 mt-0.5">
            Solve daily AI-generated STEM puzzles, coding problems, and logic riddles to earn XP and climb the leaderboard!
          </p>
        </div>

        {/* XP & Level Badge Widget */}
        <div className="flex items-center space-x-3 bg-slate-950/80 px-4 py-2.5 rounded-2xl border border-slate-800">
          <div className="p-2 rounded-xl bg-amber-500/20 text-amber-400">
            <Trophy className="w-5 h-5" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 uppercase font-bold block">Current XP</span>
            <span className="text-base font-black text-amber-400">{earnedXP} XP</span>
          </div>
        </div>
      </div>

      {/* Gamification Category Tabs */}
      <div className="mt-6 flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        {(["Quiz", "Puzzle", "Coding", "Logic"] as const).map((tab) => {
          const isActive = activeTab === tab;
          return (
            <button
              key={tab}
              onClick={() => {
                setActiveTab(tab);
                setUserAnswer(null);
                setIsAnswered(false);
                setEarnedBadge(null);
              }}
              className={`px-4 py-2 rounded-xl text-xs font-bold transition flex items-center space-x-2 cursor-pointer ${
                isActive
                  ? "bg-gradient-to-r from-blue-600 to-indigo-600 text-white shadow-lg shadow-blue-500/20"
                  : "bg-slate-800/80 text-slate-400 hover:text-white"
              }`}
            >
              {tab === "Quiz" && <HelpCircle className="w-4 h-4" />}
              {tab === "Puzzle" && <Puzzle className="w-4 h-4" />}
              {tab === "Coding" && <Code className="w-4 h-4" />}
              {tab === "Logic" && <Brain className="w-4 h-4" />}
              <span>{tab} Challenge</span>
            </button>
          );
        })}
      </div>

      {/* Main Challenge Card */}
      <div className="mt-4 p-6 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <span className="text-[10px] font-bold text-cyan-400 uppercase tracking-wider block">
              Today's Challenge
            </span>
            <h3 className="text-lg font-bold text-white">{currentChallenge.title}</h3>
          </div>

          <div className="flex items-center space-x-2">
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-500/20 text-amber-300 border border-amber-500/30">
              +{currentChallenge.xp} XP
            </span>
            <span className="px-3 py-1 rounded-full text-xs font-bold bg-indigo-500/20 text-indigo-300 border border-indigo-500/30">
              +{currentChallenge.points} Leaderboard Pts
            </span>
          </div>
        </div>

        <p className="text-sm font-semibold text-slate-200 leading-relaxed bg-slate-900 p-4 rounded-xl border border-slate-800">
          {currentChallenge.question}
        </p>

        {/* Options */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {currentChallenge.options.map((option, idx) => {
            const isSelected = userAnswer === idx;
            const isCorrect = idx === currentChallenge.correctIndex;

            let style = "bg-slate-900 border-slate-800 text-slate-200 hover:border-blue-500";

            if (isAnswered) {
              if (isCorrect) style = "bg-emerald-600 text-white font-bold border-emerald-500";
              else if (isSelected) style = "bg-rose-600 text-white font-bold border-rose-500";
            }

            return (
              <button
                key={idx}
                onClick={() => handleOptionClick(idx)}
                disabled={isAnswered}
                className={`p-3.5 rounded-xl border text-xs text-left transition cursor-pointer flex items-center justify-between ${style}`}
              >
                <span>
                  <strong className="mr-2 text-slate-400">{String.fromCharCode(65 + idx)}.</strong> {option}
                </span>
                {isAnswered && isCorrect && <CheckCircle2 className="w-4 h-4 text-white" />}
              </button>
            );
          })}
        </div>

        {/* Explanation & Rewards popup */}
        {isAnswered && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="p-4 rounded-xl bg-blue-950/60 border border-blue-800/60 text-xs space-y-2"
          >
            <div className="flex items-center justify-between text-cyan-300 font-bold">
              <span>💡 Solution Explanation:</span>
              {userAnswer === currentChallenge.correctIndex ? (
                <span className="text-emerald-400 flex items-center gap-1">
                  <Sparkles className="w-4 h-4 animate-spin" /> Reward Unlocked: +{currentChallenge.xp} XP & "{earnedBadge}" Badge!
                </span>
              ) : (
                <span className="text-rose-400">Incorrect — Try again tomorrow!</span>
              )}
            </div>
            <p className="text-slate-300 leading-relaxed">{currentChallenge.explanation}</p>
          </motion.div>
        )}
      </div>

      {/* Progress Bar towards Level 15 */}
      <div className="mt-6 p-4 rounded-2xl bg-slate-950/60 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center space-x-3">
          <div className="w-10 h-10 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center font-bold">
            <Award className="w-5 h-5" />
          </div>
          <div>
            <span className="text-xs font-bold text-white block">Level 14 AI Scholar</span>
            <span className="text-[11px] text-slate-400">{earnedXP} / 1500 XP to Level 15</span>
          </div>
        </div>

        <div className="w-full sm:w-64 bg-slate-800 h-3 rounded-full overflow-hidden">
          <div
            className="bg-gradient-to-r from-amber-500 to-emerald-400 h-full rounded-full transition-all duration-700"
            style={{ width: `${Math.min(100, (earnedXP / 1500) * 100)}%` }}
          />
        </div>
      </div>
    </div>
  );
};
