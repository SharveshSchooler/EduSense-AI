import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  FileCode,
  Sparkles,
  Clock,
  Award,
  CheckCircle2,
  XCircle,
  BarChart2,
  Zap,
  RotateCcw,
  BookOpen,
  ArrowRight,
  BrainCircuit,
  HelpCircle,
  Play,
} from "lucide-react";
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Cell,
} from "recharts";

interface ExamQuestion {
  id: number;
  topic: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export const AIExamSimulator: React.FC = () => {
  const [subject, setSubject] = useState("Physics");
  const [difficulty, setDifficulty] = useState("Medium");
  const [duration, setDuration] = useState("15 Mins");
  const [numQuestions, setNumQuestions] = useState(5);
  const [pattern, setPattern] = useState("Multiple Choice");

  const [isGenerating, setIsGenerating] = useState(false);
  const [examGenerated, setExamGenerated] = useState(false);
  const [examStarted, setExamStarted] = useState(false);
  const [examSubmitted, setExamSubmitted] = useState(false);

  // Exam state
  const [questions, setQuestions] = useState<ExamQuestion[]>([]);
  const [selectedAnswers, setSelectedAnswers] = useState<{ [qId: number]: number }>({});
  const [secondsLeft, setSecondsLeft] = useState(900); // 15 mins
  const [examTimer, setExamTimer] = useState<any>(null);

  // Generate Exam
  const handleGenerateExam = () => {
    setIsGenerating(true);

    setTimeout(() => {
      let sampleQuestions: ExamQuestion[] = [];

      if (subject === "Physics") {
        sampleQuestions = [
          {
            id: 1,
            topic: "Electricity & Circuits",
            question: "A wire of resistance R is cut into 5 equal parts. These parts are then connected in parallel. What is the equivalent resistance of the combination?",
            options: ["R/5", "5R", "R/25", "25R"],
            correctIndex: 2,
            explanation: "Resistance of each part is R/5. When connected in parallel: 1/R_eq = 5/R + 5/R + 5/R + 5/R + 5/R = 25/R => R_eq = R/25.",
          },
          {
            id: 2,
            topic: "Electromagnetic Induction",
            question: "According to Lenz's Law, the direction of induced current in a conductor opposes the change in magnetic flux that causes it. This law is a consequence of the conservation of:",
            options: ["Charge", "Mass", "Momentum", "Energy"],
            correctIndex: 3,
            explanation: "Lenz's Law is a direct statement of the Law of Conservation of Energy.",
          },
          {
            id: 3,
            topic: "Optics",
            question: "A convex lens forms a real image of an object when placed at 2F. What is the magnification produced by the lens?",
            options: ["-1", "+1", "+0.5", "-2"],
            correctIndex: 0,
            explanation: "When object is at 2F, image distance v = 2F. Magnification m = -v/u = -2F/2F = -1.",
          },
          {
            id: 4,
            topic: "Kinematics",
            question: "A ball is thrown vertically upwards with a velocity of 20 m/s. Assuming g = 10 m/s², what is the maximum height attained by the ball?",
            options: ["10 m", "20 m", "30 m", "40 m"],
            correctIndex: 1,
            explanation: "Using v² = u² - 2gh => 0 = (20)² - 2(10)h => 20h = 400 => h = 20 m.",
          },
          {
            id: 5,
            topic: "Magnetism",
            question: "What is the magnetic force on a charge q moving with velocity v parallel to a uniform magnetic field B?",
            options: ["qvB", "qvB / 2", "Zero", "q / vB"],
            correctIndex: 2,
            explanation: "Force F = q(v × B) = qvB sin(θ). Since velocity is parallel to B, θ = 0°, so sin(0°) = 0.",
          },
        ];
      } else if (subject === "Mathematics") {
        sampleQuestions = [
          {
            id: 1,
            topic: "Calculus - Derivatives",
            question: "What is the derivative of f(x) = x³ · ln(x) with respect to x?",
            options: ["3x² ln(x) + x²", "3x² / x", "x² ln(x) + 3x³", "3x² ln(x) - x²"],
            correctIndex: 0,
            explanation: "Using product rule: d/dx[x³]ln(x) + x³ d/dx[ln(x)] = 3x² ln(x) + x³(1/x) = 3x² ln(x) + x².",
          },
          {
            id: 2,
            topic: "Algebra & Matrices",
            question: "If matrix A is square with determinant |A| = 5, what is |A⁻¹|?",
            options: ["5", "-5", "1/5", "25"],
            correctIndex: 2,
            explanation: "For any invertible matrix, |A⁻¹| = 1 / |A| = 1/5.",
          },
          {
            id: 3,
            topic: "Trigonometry",
            question: "What is the principal value of sin⁻¹(sin(2π/3))?",
            options: ["2π/3", "π/3", "-π/3", "4π/3"],
            correctIndex: 1,
            explanation: "Range of sin⁻¹ is [-π/2, π/2]. sin(2π/3) = sin(π - π/3) = sin(π/3). Thus sin⁻¹(sin(π/3)) = π/3.",
          },
          {
            id: 4,
            topic: "Probability",
            question: "Two fair dice are rolled. What is the probability that the sum of the numbers is 8?",
            options: ["5/36", "1/6", "7/36", "1/9"],
            correctIndex: 0,
            explanation: "Possible pairs giving sum 8: (2,6), (3,5), (4,4), (5,3), (6,2). Total 5 outcomes out of 36.",
          },
          {
            id: 5,
            topic: "Vectors",
            question: "If vectors a = 2i + j - k and b = i - j + 2k, what is their dot product a · b?",
            options: ["1", "-1", "3", "-3"],
            correctIndex: 1,
            explanation: "a · b = (2)(1) + (1)(-1) + (-1)(2) = 2 - 1 - 2 = -1.",
          },
        ];
      } else {
        sampleQuestions = [
          {
            id: 1,
            topic: "Organic Chemistry",
            question: "Which of the following functional groups undergoes SN2 substitution most rapidly with NaOH?",
            options: ["1° Alkyl Halide", "3° Alkyl Halide", "Aryl Halide", "Vinyl Halide"],
            correctIndex: 0,
            explanation: "SN2 reactions prefer primary (1°) alkyl halides due to minimal steric hindrance.",
          },
          {
            id: 2,
            topic: "Physical Chemistry",
            question: "What is the pH of a 0.01 M HCl aqueous solution at 25°C?",
            options: ["1", "2", "3", "12"],
            correctIndex: 1,
            explanation: "pH = -log[H⁺] = -log(10⁻²) = 2.",
          },
          {
            id: 3,
            topic: "Inorganic Chemistry",
            question: "Which d-block element exhibits the maximum number of oxidation states?",
            options: ["Fe", "Mn", "Cr", "Cu"],
            correctIndex: 1,
            explanation: "Manganese (Mn) has electronic configuration [Ar] 3d⁵ 4s² and exhibits oxidation states from +2 to +7.",
          },
          {
            id: 4,
            topic: "Thermodynamics",
            question: "For a spontaneous process at constant temperature and pressure, the change in Gibbs Free Energy (ΔG) must be:",
            options: ["Zero", "Positive", "Negative", "Infinite"],
            correctIndex: 2,
            explanation: "Spontaneity requires ΔG < 0 (negative).",
          },
          {
            id: 5,
            topic: "Electrochemistry",
            question: "In a galvanic cell, oxidation takes place at the:",
            options: ["Anode", "Cathode", "Salt Bridge", "Ammeter"],
            correctIndex: 0,
            explanation: "Remember AN OX (Anode = Oxidation) and RED CAT (Reduction = Cathode).",
          },
        ];
      }

      setQuestions(sampleQuestions);
      setIsGenerating(false);
      setExamGenerated(true);
      setExamStarted(false);
      setExamSubmitted(false);
      setSelectedAnswers({});
      setSecondsLeft(parseInt(duration) * 60 || 900);
    }, 1500);
  };

  // Start exam timer
  const startExamTimer = () => {
    setExamStarted(true);
    const interval = setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          clearInterval(interval);
          handleSubmitExam();
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    setExamTimer(interval);
  };

  const handleSelectOption = (questionId: number, optionIndex: number) => {
    if (examSubmitted) return;
    setSelectedAnswers((prev) => ({ ...prev, [questionId]: optionIndex }));
  };

  const handleSubmitExam = () => {
    if (examTimer) clearInterval(examTimer);
    setExamSubmitted(true);
  };

  // Calculate score
  const correctCount = questions.filter((q) => selectedAnswers[q.id] === q.correctIndex).length;
  const scorePct = questions.length > 0 ? Math.round((correctCount / questions.length) * 100) : 0;

  // Chart data for topic performance
  const topicPerformanceData = questions.map((q) => {
    const isCorrect = selectedAnswers[q.id] === q.correctIndex;
    return {
      topic: q.topic.split(" ")[0],
      score: isCorrect ? 100 : 30,
      benchmark: 75,
    };
  });

  const radarData = [
    { subject: "Accuracy", score: scorePct, fullMark: 100 },
    { subject: "Speed", score: Math.min(100, Math.round((secondsLeft / (parseInt(duration) * 60 || 900)) * 100 + 40)), fullMark: 100 },
    { subject: "Confidence", score: 85, fullMark: 100 },
    { subject: "Application", score: Math.max(50, scorePct - 5), fullMark: 100 },
    { subject: "Concept Depth", score: Math.min(100, scorePct + 10), fullMark: 100 },
  ];

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  return (
    <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 p-6 sm:p-8 shadow-xl transition-all">
      {/* Title Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-200 dark:border-slate-800">
        <div>
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400 inline-flex items-center gap-1.5 mb-2">
            <Sparkles className="w-3.5 h-3.5" />
            AI Mock Exam Generator
          </span>
          <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
            Adaptive AI Exam Simulator
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Generate custom past-paper questions tailored to your target exam pattern, difficulty, and duration.
          </p>
        </div>

        {examSubmitted && (
          <button
            onClick={() => {
              setExamGenerated(false);
              setExamStarted(false);
              setExamSubmitted(false);
            }}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 text-xs font-bold transition cursor-pointer"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Create New Exam</span>
          </button>
        )}
      </div>

      {/* Input Configuration Panel (Shown when not generated or resetting) */}
      {!examGenerated && (
        <div className="mt-6 space-y-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {/* Subject */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Target Subject
              </label>
              <select
                value={subject}
                onChange={(e) => setSubject(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                <option value="Physics">Physics (Electricity & Magnetism)</option>
                <option value="Mathematics">Mathematics (Calculus & Algebra)</option>
                <option value="Chemistry">Chemistry (Organic & Physical)</option>
                <option value="Computer Science">Computer Science (Algorithms & Python)</option>
              </select>
            </div>

            {/* Difficulty */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Difficulty Level
              </label>
              <div className="flex gap-1 bg-slate-100 dark:bg-slate-800 p-1 rounded-xl">
                {["Easy", "Medium", "Hard", "Olympiad"].map((d) => (
                  <button
                    key={d}
                    onClick={() => setDifficulty(d)}
                    className={`flex-1 py-1.5 rounded-lg text-xs font-bold transition cursor-pointer ${
                      difficulty === d
                        ? "bg-blue-600 text-white shadow-sm"
                        : "text-slate-600 dark:text-slate-400 hover:text-blue-600"
                    }`}
                  >
                    {d}
                  </button>
                ))}
              </div>
            </div>

            {/* Duration */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Exam Duration
              </label>
              <select
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 focus:outline-none focus:border-blue-500 cursor-pointer"
              >
                <option value="15 Mins">15 Minutes (Sprint Quiz)</option>
                <option value="30 Mins">30 Minutes (Standard Review)</option>
                <option value="60 Mins">60 Minutes (Full Midterm Simulation)</option>
              </select>
            </div>

            {/* Number of Questions */}
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Number of Questions
              </label>
              <div className="flex gap-2">
                {[5, 10, 15].map((n) => (
                  <button
                    key={n}
                    onClick={() => setNumQuestions(n)}
                    className={`flex-1 py-2 rounded-xl text-xs font-bold border transition cursor-pointer ${
                      numQuestions === n
                        ? "bg-blue-500/10 border-blue-500 text-blue-600 dark:text-blue-400 font-extrabold"
                        : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400"
                    }`}
                  >
                    {n} Questions
                  </button>
                ))}
              </div>
            </div>

            {/* Exam Pattern */}
            <div className="sm:col-span-2">
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 mb-1.5">
                Exam Pattern Format
              </label>
              <div className="grid grid-cols-3 gap-2">
                {["Multiple Choice", "Short Answer", "Hybrid Case-Study"].map((p) => (
                  <button
                    key={p}
                    onClick={() => setPattern(p)}
                    className={`py-2 px-3 rounded-xl text-xs font-bold border text-center transition cursor-pointer ${
                      pattern === p
                        ? "bg-blue-600 text-white border-blue-600 shadow-md"
                        : "bg-slate-50 dark:bg-slate-800/80 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-300"
                    }`}
                  >
                    {p}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Action Button */}
          <div className="pt-2">
            <button
              onClick={handleGenerateExam}
              disabled={isGenerating}
              className="w-full py-4 rounded-2xl bg-gradient-to-r from-blue-600 via-indigo-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white font-black text-sm tracking-wide shadow-xl shadow-blue-500/25 flex items-center justify-center space-x-2 transition cursor-pointer"
            >
              {isGenerating ? (
                <>
                  <Sparkles className="w-5 h-5 animate-spin" />
                  <span>AI Synthesizing Exam Questions & Solutions...</span>
                </>
              ) : (
                <>
                  <Zap className="w-5 h-5 fill-white" />
                  <span>Generate AI Exam Paper</span>
                </>
              )}
            </button>
          </div>
        </div>
      )}

      {/* Generated Exam Paper / Active Test Mode */}
      {examGenerated && (
        <div className="mt-6 space-y-6">
          {/* Exam Status Banner */}
          <div className="flex flex-col sm:flex-row items-center justify-between p-4 rounded-2xl bg-blue-50 dark:bg-slate-800/80 border border-blue-200 dark:border-slate-700 gap-4">
            <div className="flex items-center space-x-3">
              <div className="p-2.5 rounded-xl bg-blue-600 text-white font-bold">
                <BookOpen className="w-5 h-5" />
              </div>
              <div>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white">
                  {subject} AI Mock Exam ({difficulty})
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  {questions.length} Questions • Pattern: {pattern} • Duration: {duration}
                </p>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {examStarted && !examSubmitted && (
                <div className="flex items-center space-x-2 px-3.5 py-1.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-600 dark:text-amber-400 font-mono font-bold text-sm">
                  <Clock className="w-4 h-4 animate-pulse" />
                  <span>{formatTime(secondsLeft)}</span>
                </div>
              )}

              {!examStarted && !examSubmitted && (
                <button
                  onClick={startExamTimer}
                  className="px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center space-x-2 shadow-md cursor-pointer transition"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Start Timed Exam</span>
                </button>
              )}

              {examStarted && !examSubmitted && (
                <button
                  onClick={handleSubmitExam}
                  className="px-5 py-2.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold text-xs shadow-md cursor-pointer transition"
                >
                  Submit Paper
                </button>
              )}
            </div>
          </div>

          {/* Active Questions Container */}
          {(!examStarted && !examSubmitted) ? (
            <div className="p-8 text-center bg-slate-50 dark:bg-slate-800/40 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700 space-y-3">
              <BrainCircuit className="w-12 h-12 text-blue-500 mx-auto animate-pulse" />
              <h3 className="font-bold text-base text-slate-800 dark:text-slate-200">
                Exam Paper Ready for Attempt
              </h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Click "Start Timed Exam" above when you are ready. The timer will countdown {duration} and evaluate your score in real-time.
              </p>
            </div>
          ) : (
            <div className="space-y-4">
              {questions.map((q, idx) => {
                const selectedOpt = selectedAnswers[q.id];
                const isCorrect = selectedOpt === q.correctIndex;

                return (
                  <div
                    key={q.id}
                    className={`p-5 rounded-2xl border transition-all ${
                      examSubmitted
                        ? isCorrect
                          ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-800/50"
                          : "bg-rose-50/50 dark:bg-rose-950/20 border-rose-300 dark:border-rose-800/50"
                        : "bg-slate-50 dark:bg-slate-800/50 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div className="flex items-center space-x-2">
                        <span className="w-6 h-6 rounded-full bg-blue-600 text-white font-bold text-xs flex items-center justify-center">
                          {idx + 1}
                        </span>
                        <span className="text-xs font-bold uppercase tracking-wider text-blue-600 dark:text-blue-400 bg-blue-50 dark:bg-blue-900/30 px-2.5 py-0.5 rounded-full border border-blue-200 dark:border-blue-800">
                          {q.topic}
                        </span>
                      </div>

                      {examSubmitted && (
                        <div>
                          {isCorrect ? (
                            <span className="text-emerald-600 dark:text-emerald-400 font-bold text-xs flex items-center gap-1">
                              <CheckCircle2 className="w-4 h-4" /> Correct (+1)
                            </span>
                          ) : (
                            <span className="text-rose-600 dark:text-rose-400 font-bold text-xs flex items-center gap-1">
                              <XCircle className="w-4 h-4" /> Incorrect
                            </span>
                          )}
                        </div>
                      )}
                    </div>

                    <p className="font-semibold text-xs sm:text-sm text-slate-800 dark:text-slate-100 mb-4 leading-relaxed">
                      {q.question}
                    </p>

                    {/* Option Grid */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {q.options.map((opt, oIdx) => {
                        const isThisSelected = selectedOpt === oIdx;
                        const isThisCorrect = q.correctIndex === oIdx;

                        let btnStyle = "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-300 hover:border-blue-400";

                        if (examSubmitted) {
                          if (isThisCorrect) {
                            btnStyle = "bg-emerald-500 text-white border-emerald-500 font-bold";
                          } else if (isThisSelected && !isThisCorrect) {
                            btnStyle = "bg-rose-500 text-white border-rose-500 font-bold";
                          }
                        } else if (isThisSelected) {
                          btnStyle = "bg-blue-600 text-white border-blue-600 font-bold shadow-md";
                        }

                        return (
                          <button
                            key={oIdx}
                            onClick={() => handleSelectOption(q.id, oIdx)}
                            disabled={examSubmitted}
                            className={`p-3 rounded-xl border text-xs text-left transition flex items-center justify-between cursor-pointer ${btnStyle}`}
                          >
                            <span>
                              <strong className="mr-2">{String.fromCharCode(65 + oIdx)}.</strong> {opt}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    {/* Explanation Box on Submit */}
                    {examSubmitted && (
                      <div className="mt-3 p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-xs text-slate-600 dark:text-slate-300">
                        <strong className="text-blue-600 dark:text-blue-400 block mb-1">
                          💡 AI Solution & Explanation:
                        </strong>
                        {q.explanation}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* AI Evaluation & Analytics Section (Shown after submission) */}
          {examSubmitted && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-8 pt-8 border-t border-slate-200 dark:border-slate-800 space-y-6"
            >
              <div className="p-6 rounded-3xl bg-gradient-to-br from-blue-900 via-indigo-950 to-slate-900 text-white shadow-2xl space-y-6">
                <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
                  <div>
                    <span className="px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-cyan-500/20 text-cyan-300 border border-cyan-400/30">
                      Instant AI Evaluation
                    </span>
                    <h3 className="text-2xl font-black mt-1">
                      Final Score: {scorePct}% ({correctCount}/{questions.length})
                    </h3>
                    <p className="text-xs text-slate-300">
                      Predicted Final Board Exam Target: <strong className="text-cyan-300">{Math.min(100, scorePct + 8)}%</strong>
                    </p>
                  </div>

                  <div className="flex items-center space-x-3 bg-slate-900/80 px-5 py-3 rounded-2xl border border-slate-800">
                    <Award className="w-8 h-8 text-amber-400 animate-bounce" />
                    <div>
                      <span className="text-[10px] text-slate-400 uppercase font-bold block">Performance Tag</span>
                      <span className="text-sm font-black text-amber-300">
                        {scorePct >= 80 ? "Mastery Achieved" : scorePct >= 60 ? "Proficient" : "Revision Needed"}
                      </span>
                    </div>
                  </div>
                </div>

                {/* AI Detailed Feedback */}
                <div className="p-4 rounded-2xl bg-slate-900/80 border border-slate-800 text-xs text-slate-200 space-y-2">
                  <h4 className="font-bold text-cyan-300 flex items-center gap-1.5">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                    Personalized AI Exam Diagnostics
                  </h4>
                  <p className="leading-relaxed">
                    {scorePct >= 80
                      ? `Exceptional accuracy in ${subject}. You demonstrated sharp conceptual command in ${questions[0]?.topic || "core topics"}. Keep maintaining timed practice routines.`
                      : `You lost key marks primarily in ${questions.find((q) => selectedAnswers[q.id] !== q.correctIndex)?.topic || "concept application"}. We recommend focusing 30 minutes on formula derivation and active recall drills.`}
                  </p>

                  <div className="pt-2 flex flex-wrap gap-1.5">
                    <span className="text-[10px] text-slate-400 font-bold uppercase self-center mr-2">Weak Topics:</span>
                    {questions
                      .filter((q) => selectedAnswers[q.id] !== q.correctIndex)
                      .map((q, i) => (
                        <span key={i} className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-rose-500/20 text-rose-300 border border-rose-500/30">
                          {q.topic}
                        </span>
                      ))}
                    {questions.every((q) => selectedAnswers[q.id] === q.correctIndex) && (
                      <span className="px-2.5 py-1 rounded-full text-[11px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                        None! All Topics Mastered 🎉
                      </span>
                    )}
                  </div>
                </div>

                {/* Recharts Analytics Charts */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
                  {/* Topic Performance Bar Chart */}
                  <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
                    <h5 className="text-xs font-bold text-slate-300 mb-3 flex items-center gap-1.5">
                      <BarChart2 className="w-4 h-4 text-cyan-400" />
                      Topic-Wise Performance (%)
                    </h5>
                    <div className="h-44">
                      <ResponsiveContainer width="100%" height="100%">
                        <BarChart data={topicPerformanceData}>
                          <XAxis dataKey="topic" stroke="#94a3b8" fontSize={10} />
                          <YAxis stroke="#94a3b8" fontSize={10} domain={[0, 100]} />
                          <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderRadius: "12px", border: "1px solid #334155" }} />
                          <Bar dataKey="score" fill="#3b82f6" radius={[6, 6, 0, 0]}>
                            {topicPerformanceData.map((entry, index) => (
                              <Cell key={`cell-${index}`} fill={entry.score === 100 ? "#10b981" : "#f43f5e"} />
                            ))}
                          </Bar>
                        </BarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>

                  {/* Skills Radar Chart */}
                  <div className="bg-slate-950/80 p-4 rounded-2xl border border-slate-800">
                    <h5 className="text-xs font-bold text-slate-300 mb-3 flex items-center gap-1.5">
                      <BrainCircuit className="w-4 h-4 text-cyan-400" />
                      Cognitive Skills Matrix
                    </h5>
                    <div className="h-44">
                      <ResponsiveContainer width="100%" height="100%">
                        <RadarChart data={radarData}>
                          <PolarGrid stroke="#334155" />
                          <PolarAngleAxis dataKey="subject" stroke="#94a3b8" fontSize={10} />
                          <PolarRadiusAxis angle={30} domain={[0, 100]} stroke="#334155" />
                          <Radar name="Student Score" dataKey="score" stroke="#06b6d4" fill="#06b6d4" fillOpacity={0.4} />
                        </RadarChart>
                      </ResponsiveContainer>
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </div>
      )}
    </div>
  );
};
