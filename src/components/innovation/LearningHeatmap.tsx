import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Grid,
  PlayCircle,
  BookOpen,
  CheckCircle2,
  AlertTriangle,
  XCircle,
  ChevronRight,
  HelpCircle,
  X,
  ExternalLink,
  Sparkles,
  Award,
} from "lucide-react";

interface SubjectHeatmap {
  id: string;
  subject: string;
  color: string;
  avgScore: number;
  status: "Strong" | "Needs Revision" | "Weak";
  chapters: {
    name: string;
    score: number;
    status: "Strong" | "Needs Revision" | "Weak";
  }[];
  weakChapters: string[];
  recommendedVideos: {
    title: string;
    duration: string;
    channel: string;
    thumbnail: string;
  }[];
  practiceQuestions: string[];
}

export const LearningHeatmap: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<SubjectHeatmap | null>(null);
  const [playingVideo, setPlayingVideo] = useState<string | null>(null);

  const heatmapData: SubjectHeatmap[] = [
    {
      id: "math",
      subject: "Mathematics",
      color: "blue",
      avgScore: 82,
      status: "Needs Revision",
      chapters: [
        { name: "Matrices & Determinants", score: 92, status: "Strong" },
        { name: "Inverse Trigonometry", score: 88, status: "Strong" },
        { name: "Differential Calculus", score: 76, status: "Needs Revision" },
        { name: "Applications of Derivatives", score: 62, status: "Weak" },
        { name: "Integration by Parts", score: 58, status: "Weak" },
        { name: "Vector Algebra", score: 85, status: "Strong" },
      ],
      weakChapters: ["Applications of Derivatives (Maxima/Minima)", "Integration by Parts"],
      recommendedVideos: [
        {
          title: "Mastering Integration by Parts in 20 Minutes",
          duration: "18:45",
          channel: "EduSense Math Academy",
          thumbnail: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?auto=format&fit=crop&w=400&q=80",
        },
        {
          title: "Maxima & Minima Word Problems Step-by-Step",
          duration: "24:10",
          channel: "Calculus Visualized",
          thumbnail: "https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=400&q=80",
        },
      ],
      practiceQuestions: [
        "Find the local maximum and minimum values of f(x) = 2x³ - 9x² + 12x + 5.",
        "Evaluate ∫ x² · eˣ dx using integration by parts.",
      ],
    },
    {
      id: "phys",
      subject: "Physics",
      color: "indigo",
      avgScore: 64,
      status: "Weak",
      chapters: [
        { name: "Electric Charges & Fields", score: 78, status: "Needs Revision" },
        { name: "Electrostatic Potential", score: 72, status: "Needs Revision" },
        { name: "Current Electricity", score: 54, status: "Weak" },
        { name: "Magnetism & Matter", score: 82, status: "Needs Revision" },
        { name: "Electromagnetic Induction", score: 52, status: "Weak" },
        { name: "Ray Optics & Optical Instruments", score: 88, status: "Strong" },
      ],
      weakChapters: ["Current Electricity & Kirchhoff's Laws", "Electromagnetic Induction"],
      recommendedVideos: [
        {
          title: "Kirchhoff's Voltage Law (KVL) Circuit Loops Explained",
          duration: "15:30",
          channel: "Physics Visual Lab",
          thumbnail: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&w=400&q=80",
        },
        {
          title: "Lenz's Law & Faraday's Induced Current Intuition",
          duration: "21:05",
          channel: "MIT OpenCourse STEM",
          thumbnail: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=400&q=80",
        },
      ],
      practiceQuestions: [
        "State Faraday's two laws of electromagnetic induction and write the equation for induced EMF.",
        "Calculate the current flowing through a 12V circuit with three 6Ω parallel resistors.",
      ],
    },
    {
      id: "chem",
      subject: "Chemistry",
      color: "amber",
      avgScore: 78,
      status: "Needs Revision",
      chapters: [
        { name: "Solid State & Solutions", score: 86, status: "Strong" },
        { name: "Electrochemistry", score: 82, status: "Needs Revision" },
        { name: "Chemical Kinetics", score: 79, status: "Needs Revision" },
        { name: "Haloalkanes & Haloarenes", score: 61, status: "Weak" },
        { name: "Aldehydes & Ketones", score: 58, status: "Weak" },
        { name: "Coordination Compounds", score: 90, status: "Strong" },
      ],
      weakChapters: ["Haloalkanes & Haloarenes Reaction Mechanisms", "Aldehydes & Ketones"],
      recommendedVideos: [
        {
          title: "SN1 vs SN2 Reaction Mechanisms Made Super Simple",
          duration: "16:20",
          channel: "Organic Chemistry Tutor",
          thumbnail: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=400&q=80",
        },
      ],
      practiceQuestions: [
        "Explain why tertiary alkyl halides undergo SN1 substitution faster than primary alkyl halides.",
      ],
    },
    {
      id: "cs",
      subject: "Computer Science",
      color: "emerald",
      avgScore: 92,
      status: "Strong",
      chapters: [
        { name: "Python Review & Functions", score: 96, status: "Strong" },
        { name: "Data Structures (Stack & Queue)", score: 94, status: "Strong" },
        { name: "Computer Networks & Protocols", score: 88, status: "Strong" },
        { name: "SQL Queries & Grouping", score: 90, status: "Strong" },
        { name: "Recursion Logic", score: 84, status: "Strong" },
      ],
      weakChapters: ["Advanced SQL Outer Joins & Subqueries"],
      recommendedVideos: [
        {
          title: "SQL GROUP BY & HAVING Clause Mastery",
          duration: "12:40",
          channel: "CodeSense Pro",
          thumbnail: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=400&q=80",
        },
      ],
      practiceQuestions: [
        "Write a SQL query to find department names with more than 5 employees earning > $80,000.",
      ],
    },
    {
      id: "eng",
      subject: "English",
      color: "cyan",
      avgScore: 88,
      status: "Strong",
      chapters: [
        { name: "Reading Comprehension", score: 92, status: "Strong" },
        { name: "Formal Article Writing", score: 86, status: "Strong" },
        { name: "Grammar & Error Correction", score: 85, status: "Strong" },
        { name: "Literature Essay Analysis", score: 82, status: "Needs Revision" },
      ],
      weakChapters: ["Poetry Metaphor & Rhetoric Analysis"],
      recommendedVideos: [
        {
          title: "How to Structure High-Scoring Literature Analysis Essays",
          duration: "14:15",
          channel: "Academic English Coach",
          thumbnail: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&w=400&q=80",
        },
      ],
      practiceQuestions: [
        "Identify and analyze two literary devices used in the poem 'Keeping Quiet'.",
      ],
    },
  ];

  const getHeatmapBg = (status: "Strong" | "Needs Revision" | "Weak") => {
    if (status === "Strong") return "bg-emerald-500 text-white font-bold shadow-sm shadow-emerald-500/20";
    if (status === "Needs Revision") return "bg-amber-400 text-slate-900 font-bold shadow-sm shadow-amber-400/20";
    return "bg-rose-500 text-white font-bold shadow-sm shadow-rose-500/20 animate-pulse";
  };

  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xl transition-all">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <span className="px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-emerald-100 dark:bg-emerald-900/40 text-emerald-600 dark:text-emerald-400 inline-flex items-center gap-1.5 mb-2">
            <Grid className="w-3.5 h-3.5" />
            Adaptive Concept Matrix
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            Subject Learning Heatmap
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
            Color-coded mastery grid highlighting strong topics, revision priorities, and weak concepts. Click any subject for AI video recommendations.
          </p>
        </div>

        {/* Legend */}
        <div className="flex items-center space-x-3 bg-slate-100 dark:bg-slate-800 px-3.5 py-2 rounded-2xl">
          <div className="flex items-center space-x-1.5 text-[11px] font-bold">
            <span className="w-3 h-3 rounded-full bg-emerald-500" />
            <span className="text-slate-700 dark:text-slate-300">Strong (85%+)</span>
          </div>
          <div className="flex items-center space-x-1.5 text-[11px] font-bold">
            <span className="w-3 h-3 rounded-full bg-amber-400" />
            <span className="text-slate-700 dark:text-slate-300">Needs Revision (65-84%)</span>
          </div>
          <div className="flex items-center space-x-1.5 text-[11px] font-bold">
            <span className="w-3 h-3 rounded-full bg-rose-500" />
            <span className="text-slate-700 dark:text-slate-300">Weak (&lt;65%)</span>
          </div>
        </div>
      </div>

      {/* Subject Heatmap Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mt-6">
        {heatmapData.map((subj) => (
          <div
            key={subj.id}
            onClick={() => setSelectedSubject(subj)}
            className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700/80 hover:border-blue-500/60 transition cursor-pointer space-y-4 group"
          >
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-base text-slate-900 dark:text-white group-hover:text-blue-600 transition">
                {subj.subject}
              </h3>
              <span className={`px-2.5 py-1 rounded-full text-xs ${getHeatmapBg(subj.status)}`}>
                {subj.avgScore}%
              </span>
            </div>

            {/* Chapter Tiles */}
            <div className="grid grid-cols-2 gap-2">
              {subj.chapters.map((chap, idx) => (
                <div
                  key={idx}
                  className={`p-2.5 rounded-xl text-[11px] leading-tight flex items-center justify-between ${getHeatmapBg(chap.status)}`}
                >
                  <span className="truncate mr-1 font-semibold">{chap.name}</span>
                  <span className="font-extrabold">{chap.score}%</span>
                </div>
              ))}
            </div>

            <div className="flex items-center justify-between text-xs font-bold text-blue-600 dark:text-blue-400 pt-1">
              <span>View Weak Topics & AI Lessons</span>
              <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition" />
            </div>
          </div>
        ))}
      </div>

      {/* Expanded Subject Drawer / Modal */}
      <AnimatePresence>
        {selectedSubject && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 text-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              <button
                onClick={() => setSelectedSubject(null)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-cyan-400">
                  <BookOpen className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    {selectedSubject.subject} Mastery Diagnostics
                  </h3>
                  <p className="text-xs text-slate-400">
                    Average Score: <strong className="text-cyan-400">{selectedSubject.avgScore}%</strong> • Status: {selectedSubject.status}
                  </p>
                </div>
              </div>

              {/* Weak Chapters */}
              <div className="space-y-4 text-xs">
                <div>
                  <h4 className="font-bold text-rose-400 mb-2 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <XCircle className="w-4 h-4" /> Priority Weak Chapters
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedSubject.weakChapters.map((wc, i) => (
                      <span key={i} className="px-3 py-1.5 rounded-xl bg-rose-500/20 text-rose-200 border border-rose-500/30 font-semibold">
                        {wc}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Recommended Video Tutorials */}
                <div>
                  <h4 className="font-bold text-cyan-300 mb-3 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <PlayCircle className="w-4 h-4" /> Recommended AI Video Lessons
                  </h4>
                  <div className="space-y-3">
                    {selectedSubject.recommendedVideos.map((video, idx) => (
                      <div
                        key={idx}
                        className="flex items-center space-x-4 p-3 rounded-2xl bg-slate-950 border border-slate-800 hover:border-blue-500/50 transition cursor-pointer group"
                        onClick={() => setPlayingVideo(video.title)}
                      >
                        <div className="relative w-24 h-16 rounded-xl overflow-hidden shrink-0">
                          <img src={video.thumbnail} alt={video.title} className="w-full h-full object-cover" />
                          <div className="absolute inset-0 bg-black/40 flex items-center justify-center group-hover:bg-black/20 transition">
                            <PlayCircle className="w-8 h-8 text-white drop-shadow-md" />
                          </div>
                        </div>

                        <div className="flex-1 min-w-0">
                          <h5 className="font-bold text-white text-xs truncate group-hover:text-cyan-300 transition">
                            {video.title}
                          </h5>
                          <p className="text-[11px] text-slate-400 mt-0.5">{video.channel} • {video.duration}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Practice Questions */}
                <div>
                  <h4 className="font-bold text-emerald-400 mb-2 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                    <HelpCircle className="w-4 h-4" /> Recommended Practice Drill
                  </h4>
                  <div className="space-y-2">
                    {selectedSubject.practiceQuestions.map((q, i) => (
                      <div key={i} className="p-3 rounded-xl bg-slate-950 border border-slate-800 text-slate-300 leading-relaxed">
                        • {q}
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-800 flex justify-end">
                <button
                  onClick={() => setSelectedSubject(null)}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs cursor-pointer transition"
                >
                  Close Diagnostics
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Video Modal Preview Simulation */}
      <AnimatePresence>
        {playingVideo && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md">
            <div className="bg-slate-900 border border-slate-800 rounded-3xl p-6 max-w-xl w-full text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-cyan-500/20 text-cyan-400 flex items-center justify-center mx-auto">
                <PlayCircle className="w-8 h-8 animate-pulse" />
              </div>
              <h3 className="text-lg font-bold text-white">{playingVideo}</h3>
              <p className="text-xs text-slate-400">
                Playing AI interactive lesson with real-time captioning and step-by-step formula explanations.
              </p>
              <button
                onClick={() => setPlayingVideo(null)}
                className="px-6 py-2.5 rounded-xl bg-rose-600 text-white font-bold text-xs cursor-pointer"
              >
                Close Video Player
              </button>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
