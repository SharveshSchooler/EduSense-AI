import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Target,
  Clock,
  Settings,
  Play,
  Pause,
  FastForward,
  Zap,
  Gamepad2,
  Layers,
  Swords,
  BrainCircuit,
  Sparkles,
  CheckCircle2,
  X,
  RotateCcw,
  Plus,
} from "lucide-react";

interface StudyTreeGrowthWidgetProps {
  initialHours?: number;
  studentName?: string;
  onStudyTimeAdded?: (addedHours: number) => void;
  onOpenAiTutor?: (prompt?: string) => void;
}

interface QuickQuizQuestion {
  q: string;
  options: string[];
  answer: number;
  explanation: string;
}

const MATH_QUESTIONS: QuickQuizQuestion[] = [
  {
    q: "If f(x) = 3x² - 5x + 2, what is the derivative f'(2)?",
    options: ["5", "7", "9", "12"],
    answer: 1,
    explanation: "f'(x) = 6x - 5, so f'(2) = 6(2) - 5 = 7.",
  },
  {
    q: "What is the value of sin²(30°) + cos²(30°)?",
    options: ["0", "0.5", "1", "2"],
    answer: 2,
    explanation: "By the Pythagorean identity sin²θ + cos²θ = 1 for any angle θ.",
  },
  {
    q: "Solve for x: log₂(x) = 4",
    options: ["8", "12", "16", "32"],
    answer: 2,
    explanation: "log₂(x) = 4 means 2⁴ = x, which equals 16.",
  },
  {
    q: "What is the determinant of the 2×2 matrix [[4, 2], [3, 5]]?",
    options: ["10", "14", "20", "26"],
    answer: 1,
    explanation: "det = (4 × 5) - (2 × 3) = 20 - 6 = 14.",
  },
  {
    q: "What is the integral ∫ 2x dx?",
    options: ["x² + C", "2x² + C", "x + C", "2 + C"],
    answer: 0,
    explanation: "Using the power rule for integration, ∫ 2x dx = x² + C.",
  },
];

const FLASHCARDS = [
  {
    front: "Fundamental Theorem of Calculus",
    back: "If F'(x) = f(x), then ∫[a to b] f(x) dx = F(b) - F(a).",
    subject: "Mathematics",
  },
  {
    front: "Newton's Second Law of Motion",
    back: "Net force equals mass times acceleration: F = m · a.",
    subject: "Physics",
  },
  {
    front: "Ideal Gas Law Equation",
    back: "PV = nRT (Pressure × Volume = moles × gas constant × Temperature).",
    subject: "Chemistry",
  },
  {
    front: "Binary Search Time Complexity",
    back: "O(log n) — halves the search interval on every comparison.",
    subject: "Computer Science",
  },
];

export const StudyTreeGrowthWidget: React.FC<StudyTreeGrowthWidgetProps> = ({
  initialHours = 10.0,
  studentName = "Student",
  onStudyTimeAdded,
  onOpenAiTutor,
}) => {
  // Focus Timer State (default 25:00 = 1500 seconds)
  const [focusDurationMinutes, setFocusDurationMinutes] = useState<number>(25);
  const [secondsRemaining, setSecondsRemaining] = useState<number>(25 * 60);
  const [isRunning, setIsRunning] = useState<boolean>(false);

  // Current Goal & Rewards State
  const [goalSubject, setGoalSubject] = useState<string>("Mathematics");
  const [goalTarget, setGoalTarget] = useState<number>(5);
  const [goalCompleted, setGoalCompleted] = useState<number>(2);
  const [xpEarned, setXpEarned] = useState<number>(0);
  const [treeLevel, setTreeLevel] = useState<number>(1);

  // Modals / Popovers
  const [settingsOpen, setSettingsOpen] = useState<boolean>(false);
  const [activeQuickMode, setActiveQuickMode] = useState<"quiz" | "flashcards" | "boss" | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Mini Quiz / Boss Battle / Flashcard State
  const [quizIndex, setQuizIndex] = useState<number>(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [bossHp, setBossHp] = useState<number>(100);
  const [flashcardIndex, setFlashcardIndex] = useState<number>(0);
  const [flashcardFlipped, setFlashcardFlipped] = useState<boolean>(false);

  // Countdown Timer Effect
  useEffect(() => {
    if (!isRunning) return;
    const timer = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          handleCompleteFocusSession();
          return focusDurationMinutes * 60;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [isRunning, focusDurationMinutes]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3200);
  };

  const handleCompleteFocusSession = () => {
    const addedHrs = Number((focusDurationMinutes / 60).toFixed(2));
    if (onStudyTimeAdded) onStudyTimeAdded(addedHrs);
    setXpEarned((prev) => prev + 50);
    setTreeLevel((prev) => Math.min(5, prev + 1));
    setGoalCompleted((prev) => Math.min(goalTarget, prev + 1));
    showToast("🌱 Focus session complete! +50 XP earned & your tree grew stronger!");
  };

  const handleSkipSession = () => {
    setIsRunning(false);
    setSecondsRemaining(focusDurationMinutes * 60);
    setXpEarned((prev) => prev + 50);
    setTreeLevel((prev) => Math.min(5, prev + 1));
    setGoalCompleted((prev) => (prev < goalTarget ? prev + 1 : 1));
    if (onStudyTimeAdded) onStudyTimeAdded(0.4);
    showToast("⚡ Session fast-forwarded! +50 XP added & sapling nourished!");
  };

  const handleIncrementGoal = () => {
    if (goalCompleted < goalTarget) {
      const next = goalCompleted + 1;
      setGoalCompleted(next);
      if (next === goalTarget) {
        setXpEarned((prev) => prev + 50);
        setTreeLevel((prev) => Math.min(5, prev + 1));
        showToast(`🎯 Goal complete! All ${goalTarget} questions in ${goalSubject} finished (+50 XP)!`);
      }
    } else {
      setGoalCompleted(1);
    }
  };

  // Format MM:SS
  const formatTime = (totalSec: number) => {
    const mins = Math.floor(totalSec / 60);
    const secs = totalSec % 60;
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`;
  };

  // Ring progress calculation
  const totalSeconds = focusDurationMinutes * 60;
  const elapsedFraction = (totalSeconds - secondsRemaining) / totalSeconds;
  // When at 25:00 initial state, show full glowing ring (100%), or dynamic progress while running
  const ringProgress = isRunning || secondsRemaining < totalSeconds ? Math.max(0.08, 1 - elapsedFraction) : 1;
  const radius = 96;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference * (1 - ringProgress);

  const goalProgressPct = Math.min(100, Math.round((goalCompleted / goalTarget) * 100));

  return (
    <div className="rounded-[32px] bg-gradient-to-b from-[#050C21] via-[#07112B] to-[#040918] border border-blue-500/20 text-white p-5 sm:p-8 shadow-[0_24px_60px_rgba(2,6,23,0.85)] space-y-5 relative overflow-hidden select-none">
      {/* Toast Notification */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.95 }}
            className="fixed bottom-6 right-6 z-50 px-5 py-3 rounded-2xl bg-[#0D1E47]/95 border border-cyan-400/40 text-cyan-100 text-xs sm:text-sm font-bold shadow-[0_12px_32px_rgba(0,229,255,0.25)] backdrop-blur-xl flex items-center gap-2.5"
          >
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Top Greeting Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-1">
        <div>
          <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-white flex items-center gap-2.5">
            <span>Good Morning, Student!</span>
            <span className="text-2xl sm:text-3xl drop-shadow-[0_0_12px_rgba(251,191,36,0.6)]">☀️</span>
          </h2>
          <p className="text-xs sm:text-sm text-slate-300/85 font-medium mt-1">
            Stay focused. Build your future.
          </p>
        </div>

        {xpEarned > 0 && (
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/15 border border-emerald-400/30 text-emerald-300 text-xs font-bold self-start sm:self-auto">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            <span>Session Bonus: +{xpEarned} XP ({studentName})</span>
          </div>
        )}
      </div>

      {/* Main Scenic Focus Mode Card */}
      <div className="relative rounded-[28px] border border-blue-400/25 bg-gradient-to-b from-[#071433] via-[#10214B] to-[#081A24] overflow-hidden shadow-inner p-6 sm:p-9">
        {/* Scenic Mountain & Twilight Valley Background SVG */}
        <svg
          viewBox="0 0 1200 720"
          preserveAspectRatio="xMidYMax slice"
          className="absolute inset-0 w-full h-full pointer-events-none"
        >
          <defs>
            <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#050F2C" />
              <stop offset="48%" stopColor="#122352" />
              <stop offset="78%" stopColor="#1C2E63" />
              <stop offset="100%" stopColor="#071B20" />
            </linearGradient>
            <radialGradient id="centerGlow" cx="50%" cy="48%" r="45%">
              <stop offset="0%" stopColor="#38BDF8" stopOpacity="0.22" />
              <stop offset="50%" stopColor="#8B5CF6" stopOpacity="0.1" />
              <stop offset="100%" stopColor="#050F2C" stopOpacity="0" />
            </radialGradient>
            <radialGradient id="saplingGlow" cx="50%" cy="76%" r="22%">
              <stop offset="0%" stopColor="#4ADE80" stopOpacity="0.32" />
              <stop offset="60%" stopColor="#22C55E" stopOpacity="0.08" />
              <stop offset="100%" stopColor="#071B20" stopOpacity="0" />
            </radialGradient>
            <linearGradient id="mtnFar" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#1E2D5F" />
              <stop offset="100%" stopColor="#111C3D" />
            </linearGradient>
            <linearGradient id="mtnMid" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#15244A" />
              <stop offset="100%" stopColor="#0B1830" />
            </linearGradient>
            <linearGradient id="forestGrad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0F2D37" />
              <stop offset="100%" stopColor="#06161E" />
            </linearGradient>
          </defs>

          {/* Sky Base */}
          <rect width="1200" height="720" fill="url(#skyGrad)" />
          <rect width="1200" height="720" fill="url(#centerGlow)" />
          <rect width="1200" height="720" fill="url(#saplingGlow)" />

          {/* Subtle Twinkling Stars */}
          <circle cx="190" cy="88" r="1.5" fill="#93C5FD" opacity="0.6" />
          <circle cx="340" cy="60" r="1.2" fill="#E0F2FE" opacity="0.5" />
          <circle cx="880" cy="70" r="1.5" fill="#C4B5FD" opacity="0.5" />
          <circle cx="1040" cy="110" r="1.8" fill="#93C5FD" opacity="0.6" />
          <circle cx="760" cy="130" r="1.2" fill="#E0F2FE" opacity="0.4" />

          {/* Soft Twilight Clouds Left & Right */}
          <g fill="#3B4F8A" opacity="0.28">
            <ellipse cx="90" cy="240" rx="135" ry="36" />
            <ellipse cx="160" cy="225" rx="90" ry="28" />
            <ellipse cx="1110" cy="210" rx="145" ry="40" />
            <ellipse cx="1020" cy="195" rx="95" ry="30" />
            <ellipse cx="1140" cy="285" rx="120" ry="26" />
          </g>

          {/* Distant Mountain Range */}
          <polygon
            points="0,470 140,320 290,410 460,290 610,420 790,275 960,390 1110,300 1200,370 1200,720 0,720"
            fill="url(#mtnFar)"
          />

          {/* Midground Mountain Ridges */}
          <polygon
            points="0,510 95,410 230,465 385,375 560,480 730,395 905,465 1065,370 1200,445 1200,720 0,720"
            fill="url(#mtnMid)"
          />

          {/* Valley Mist Layer */}
          <rect x="0" y="450" width="1200" height="120" fill="#1E3A5F" opacity="0.18" />

          {/* Rolling Forest Hills & Pine Silhouettes */}
          <path
            d="M0,535 Q220,485 470,540 T940,525 T1200,545 L1200,720 L0,720 Z"
            fill="url(#forestGrad)"
          />
          <path
            d="M0,585 Q300,545 600,575 T1200,565 L1200,720 L0,720 Z"
            fill="#06171F"
          />

          {/* Lush Left & Right Foreground Foliage */}
          <g fill="#0D332B" opacity="0.85">
            <circle cx="35" cy="540" r="55" />
            <circle cx="85" cy="575" r="45" />
            <circle cx="1165" cy="530" r="60" />
            <circle cx="1115" cy="570" r="48" />
          </g>
        </svg>

        {/* Top-Left Motivational Quote */}
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-start gap-2.5">
            <svg viewBox="0 0 36 36" className="w-7 h-7 shrink-0 mt-0.5 drop-shadow-[0_0_8px_rgba(52,211,153,0.6)]">
              <path
                d="M18 30 V16"
                stroke="#34D399"
                strokeWidth="2.5"
                strokeLinecap="round"
              />
              <path
                d="M18 20 C10 20 6 13 10 8 C15 8 18 13 18 20 Z"
                fill="#38BDF8"
              />
              <path
                d="M18 16 C26 16 30 9 26 4 C21 4 18 9 18 16 Z"
                fill="#34D399"
              />
            </svg>
            <p className="text-xs sm:text-sm italic text-blue-100/90 leading-snug font-medium">
              Focus today,
              <br />
              stronger tomorrow.”
            </p>
          </div>

          {/* Center-Aligned Focus Mode Pill (visually centered on desktop) */}
          <div className="sm:absolute sm:left-1/2 sm:-translate-x-1/2 sm:top-0">
            <div className="inline-flex items-center gap-2 px-5 py-1.5 rounded-full bg-[#132356]/90 border border-blue-400/35 shadow-[0_0_25px_rgba(59,130,246,0.3)] backdrop-blur-md">
              <Target className="w-4 h-4 text-cyan-400" />
              <span className="text-xs sm:text-sm font-bold text-white tracking-wide">
                Focus Mode
              </span>
            </div>
          </div>
        </div>

        {/* Center Title & Subtitle */}
        <div className="relative z-10 text-center mt-5 sm:mt-4 space-y-1.5">
          <h3 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight drop-shadow-sm">
            Stay Focused
          </h3>
          <p className="text-xs sm:text-sm text-blue-100/85 font-medium">
            Complete your study session and help your tree grow!
          </p>
        </div>

        {/* Glowing Circular Timer Ring */}
        <div className="relative z-10 flex justify-center my-6 sm:my-7">
          <div className="relative w-52 h-52 sm:w-60 sm:h-60 flex items-center justify-center">
            {/* Outer Ambient Neon Halo */}
            <div className="absolute inset-2 rounded-full bg-gradient-to-tr from-cyan-400/25 via-blue-500/20 to-purple-500/30 blur-xl pointer-events-none" />

            <svg className="w-full h-full -rotate-90" viewBox="0 0 220 220">
              <defs>
                <linearGradient id="focusRingGradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#00F2FE" />
                  <stop offset="45%" stopColor="#38BDF8" />
                  <stop offset="100%" stopColor="#A855F7" />
                </linearGradient>
                <filter id="ringGlow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="4" result="blur" />
                  <feComposite in="SourceGraphic" in2="blur" operator="over" />
                </filter>
              </defs>

              {/* Inner Dark Glass Disc */}
              <circle
                cx="110"
                cy="110"
                r="88"
                fill="rgba(10, 20, 50, 0.78)"
              />

              {/* Background Track Ring */}
              <circle
                cx="110"
                cy="110"
                r={radius}
                fill="none"
                stroke="rgba(59, 130, 246, 0.18)"
                strokeWidth="12"
              />

              {/* Glowing Gradient Progress Arc */}
              <circle
                cx="110"
                cy="110"
                r={radius}
                fill="none"
                stroke="url(#focusRingGradient)"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeDashoffset}
                filter="url(#ringGlow)"
                className="transition-all duration-500 ease-out"
              />
            </svg>

            {/* Timer Readout Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <Clock className="w-6 h-6 text-blue-300/90 mb-1.5" />
              <div className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight tabular-nums drop-shadow-[0_2px_10px_rgba(255,255,255,0.2)]">
                {formatTime(secondsRemaining)}
              </div>
              <span className="text-xs sm:text-sm text-blue-200/80 font-medium mt-1">
                Focus Time
              </span>
            </div>
          </div>
        </div>

        {/* Middle Section: Current Goal Card (Left) + Glowing Sapling on Mound (Center) + Rewards Card (Right) */}
        <div className="relative z-10 grid grid-cols-1 md:grid-cols-12 items-end gap-5 mt-2">
          {/* Left Glass Card: Current Goal */}
          <div className="md:col-span-4 bg-[#0B1736]/85 backdrop-blur-xl border border-blue-400/25 rounded-2xl p-4 sm:p-5 shadow-[0_12px_32px_rgba(0,0,0,0.45)] space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Target className="w-4 h-4 text-cyan-400 shrink-0" />
                <span className="text-xs sm:text-sm font-bold text-white">
                  Current Goal
                </span>
              </div>
              <button
                type="button"
                onClick={handleIncrementGoal}
                title="Log 1 completed question"
                className="px-2 py-0.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500/30 border border-emerald-400/30 text-emerald-300 text-[11px] font-bold inline-flex items-center gap-1 cursor-pointer transition"
              >
                <Plus className="w-3 h-3" />
                <span>Log +1</span>
              </button>
            </div>

            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed font-medium">
              Complete {goalTarget} questions
              <br />
              in {goalSubject}
            </p>

            <div className="flex items-center gap-3 pt-1">
              <div className="flex-1 h-2.5 rounded-full bg-slate-800/90 overflow-hidden p-0.5 border border-white/5">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${goalProgressPct}%` }}
                  transition={{ duration: 0.4 }}
                  className="h-full rounded-full bg-gradient-to-r from-lime-400 to-emerald-400 shadow-[0_0_10px_rgba(74,222,128,0.8)]"
                />
              </div>
              <span className="text-xs font-bold text-slate-300 tabular-nums shrink-0">
                {goalCompleted} / {goalTarget}
              </span>
            </div>
          </div>

          {/* Center Glowing Sapling on Rocky Soil Mound */}
          <div className="md:col-span-4 flex flex-col items-center justify-end relative h-52 sm:h-56">
            {/* Floating Firefly Particles around Sapling */}
            <div className="absolute inset-0 pointer-events-none">
              {[
                { left: "28%", top: "18%", delay: 0 },
                { left: "68%", top: "24%", delay: 0.6 },
                { left: "36%", top: "48%", delay: 1.2 },
                { left: "64%", top: "52%", delay: 1.8 },
                { left: "50%", top: "10%", delay: 0.9 },
              ].map((dot, idx) => (
                <motion.div
                  key={idx}
                  animate={{
                    y: [0, -10, 0],
                    opacity: [0.35, 1, 0.35],
                    scale: [0.85, 1.25, 0.85],
                  }}
                  transition={{
                    duration: 2.8,
                    repeat: Infinity,
                    delay: dot.delay,
                    ease: "easeInOut",
                  }}
                  style={{ left: dot.left, top: dot.top }}
                  className="absolute w-1.5 h-1.5 rounded-full bg-lime-300 shadow-[0_0_8px_#84cc16]"
                />
              ))}
            </div>

            <motion.svg
              viewBox="0 0 280 230"
              className="w-60 sm:w-64 h-52 sm:h-56 overflow-visible drop-shadow-[0_12px_24px_rgba(0,0,0,0.65)]"
              animate={{ scale: 1 + (treeLevel - 1) * 0.03 }}
              transition={{ duration: 0.5 }}
            >
              <defs>
                <radialGradient id="plantAura" cx="50%" cy="45%" r="45%">
                  <stop offset="0%" stopColor="#84CC16" stopOpacity="0.4" />
                  <stop offset="65%" stopColor="#22C55E" stopOpacity="0.1" />
                  <stop offset="100%" stopColor="#000000" stopOpacity="0" />
                </radialGradient>
                <linearGradient id="leafMain" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#BEF264" />
                  <stop offset="50%" stopColor="#4ADE80" />
                  <stop offset="100%" stopColor="#15803D" />
                </linearGradient>
                <linearGradient id="leafSide" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#A3E635" />
                  <stop offset="60%" stopColor="#22C55E" />
                  <stop offset="100%" stopColor="#166534" />
                </linearGradient>
                <linearGradient id="rockTop" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#78716C" />
                  <stop offset="55%" stopColor="#44403C" />
                  <stop offset="100%" stopColor="#1C1917" />
                </linearGradient>
              </defs>

              {/* Ambient Bioluminescent Aura */}
              <circle cx="140" cy="105" r="78" fill="url(#plantAura)" />

              {/* Layered Rocky Pedestal Mound */}
              <ellipse cx="140" cy="202" rx="118" ry="22" fill="#09191E" opacity="0.85" />
              <path
                d="M 32 192 Q 45 162 88 158 L 192 158 Q 235 162 248 192 Q 225 212 140 212 Q 55 212 32 192 Z"
                fill="url(#rockTop)"
              />
              {/* Rock Facet Highlights */}
              <path
                d="M 48 184 Q 68 166 105 164 L 175 164 Q 212 166 232 184 Q 190 198 140 198 Q 90 198 48 184 Z"
                fill="#57534E"
                opacity="0.65"
              />

              {/* Moss Patches & Small Side Sprouts on Mound */}
              <ellipse cx="75" cy="168" rx="22" ry="7" fill="#3F6212" />
              <ellipse cx="205" cy="168" rx="24" ry="7" fill="#3F6212" />
              {/* Small Left & Right Grass Tuft Sprouts */}
              <path d="M 65 166 Q 58 152 48 154 Q 56 164 65 166 Z" fill="#65A30D" />
              <path d="M 72 165 Q 70 150 62 148 Q 66 160 72 165 Z" fill="#84CC16" />
              <path d="M 212 166 Q 220 152 230 154 Q 222 164 212 166 Z" fill="#65A30D" />
              <path d="M 204 165 Q 208 150 216 148 Q 212 160 204 165 Z" fill="#84CC16" />

              {/* Rich Dark Soil Mound in Center */}
              <path
                d="M 96 174 Q 115 148 140 148 Q 165 148 184 174 Q 165 184 140 184 Q 115 184 96 174 Z"
                fill="#29170B"
              />
              <path
                d="M 106 172 Q 122 154 140 154 Q 158 154 174 172 Q 156 179 140 179 Q 124 179 106 172 Z"
                fill="#3E2211"
              />

              {/* Animated Living Sapling Stem & Leaves */}
              <motion.g
                animate={{ rotate: [-1.2, 1.2, -1.2] }}
                transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
                style={{ transformOrigin: "140px 160px" }}
              >
                {/* Main Stem */}
                <path
                  d="M 140 162 Q 138 118 140 72"
                  stroke="#65A30D"
                  strokeWidth="6"
                  strokeLinecap="round"
                  fill="none"
                />
                <path
                  d="M 140 162 Q 138 118 140 72"
                  stroke="#BEF264"
                  strokeWidth="2"
                  strokeLinecap="round"
                  fill="none"
                  opacity="0.7"
                />

                {/* Lower Left Petiole & Leaf */}
                <path d="M 139 124 Q 122 116 112 108" stroke="#65A30D" strokeWidth="3.5" fill="none" />
                <path
                  d="M 118 112 C 92 114 78 96 86 78 C 106 78 122 92 118 112 Z"
                  fill="url(#leafSide)"
                />
                <path d="M 116 110 Q 100 96 88 82" stroke="#D9F99D" strokeWidth="1.3" fill="none" opacity="0.75" />

                {/* Lower Right Petiole & Leaf */}
                <path d="M 141 118 Q 158 112 168 104" stroke="#65A30D" strokeWidth="3.5" fill="none" />
                <path
                  d="M 162 108 C 188 112 204 94 196 76 C 176 76 158 90 162 108 Z"
                  fill="url(#leafSide)"
                />
                <path d="M 164 106 Q 180 92 193 79" stroke="#D9F99D" strokeWidth="1.3" fill="none" opacity="0.75" />

                {/* Upper Left Large Glowing Leaf */}
                <path
                  d="M 139 76 C 102 74 84 42 96 18 C 124 20 142 46 139 76 Z"
                  fill="url(#leafMain)"
                />
                <path d="M 137 73 Q 116 48 99 23" stroke="#ECFCCB" strokeWidth="1.6" fill="none" opacity="0.85" />

                {/* Upper Right Large Glowing Leaf */}
                <path
                  d="M 141 76 C 178 74 196 42 184 18 C 156 20 138 46 141 76 Z"
                  fill="url(#leafMain)"
                />
                <path d="M 143 73 Q 164 48 181 23" stroke="#ECFCCB" strokeWidth="1.6" fill="none" opacity="0.85" />

                {/* Bonus Top Crown Shoot when user levels up tree */}
                {treeLevel >= 2 && (
                  <g>
                    <path
                      d="M 140 68 C 128 45 132 22 140 8 C 148 22 152 45 140 68 Z"
                      fill="url(#leafMain)"
                    />
                    <circle cx="140" cy="6" r="3" fill="#FEF08A" />
                  </g>
                )}
              </motion.g>
            </motion.svg>
          </div>

          {/* Right Glass Card: Rewards */}
          <div className="md:col-span-4 bg-[#0B1736]/85 backdrop-blur-xl border border-blue-400/25 rounded-2xl p-4 sm:p-5 shadow-[0_12px_32px_rgba(0,0,0,0.45)] space-y-3">
            <div className="flex items-center gap-2">
              <span className="text-base leading-none drop-shadow-[0_0_8px_rgba(251,191,36,0.6)]">⭐</span>
              <span className="text-xs sm:text-sm font-bold text-white">
                Rewards
              </span>
            </div>

            <div className="space-y-2.5 pt-0.5">
              <div className="flex items-center gap-2.5">
                <span className="w-5 h-5 rounded-full bg-gradient-to-br from-cyan-400 to-teal-500 flex items-center justify-center shadow-[0_0_10px_rgba(45,212,191,0.5)] shrink-0">
                  <span className="w-2 h-2 rotate-45 bg-white inline-block" />
                </span>
                <span className="text-xs sm:text-sm font-semibold text-slate-100">
                  + 50 XP
                </span>
              </div>

              <div className="flex items-center gap-2.5">
                <span className="text-base leading-none shrink-0">🌱</span>
                <span className="text-xs sm:text-sm font-semibold text-slate-100">
                  Grow your tree
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Control Buttons Row: Settings · Start Focus · Skip */}
        <div className="relative z-10 flex flex-wrap items-center justify-center gap-4 sm:gap-6 mt-7 sm:mt-8">
          {/* Settings Button */}
          <button
            type="button"
            onClick={() => setSettingsOpen(!settingsOpen)}
            className="h-12 px-7 sm:px-8 rounded-full bg-[#0C1938]/90 hover:bg-[#132654] border border-blue-400/25 text-slate-200 hover:text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-lg backdrop-blur-md transition cursor-pointer"
          >
            <Settings className="w-4 h-4 text-blue-300" />
            <span>Settings</span>
          </button>

          {/* Primary Start / Pause Focus Pill Button */}
          <button
            type="button"
            onClick={() => setIsRunning(!isRunning)}
            className="h-13 sm:h-14 px-10 sm:px-14 rounded-full bg-gradient-to-r from-[#3B82F6] via-[#5B6BF9] to-[#7C3AED] hover:from-[#2563EB] hover:to-[#6D28D9] text-white text-sm sm:text-base font-bold inline-flex items-center justify-center gap-2.5 shadow-[0_0_32px_rgba(91,107,249,0.6)] border border-blue-300/35 transition-all hover:scale-[1.02] active:scale-[0.99] cursor-pointer"
          >
            {isRunning ? (
              <>
                <Pause className="w-4 h-4 fill-current" />
                <span>Pause Focus</span>
              </>
            ) : (
              <>
                <Play className="w-4 h-4 fill-current" />
                <span>Start Focus</span>
              </>
            )}
          </button>

          {/* Skip Button */}
          <button
            type="button"
            onClick={handleSkipSession}
            className="h-12 px-8 sm:px-9 rounded-full bg-[#0C1938]/90 hover:bg-[#132654] border border-blue-400/25 text-slate-200 hover:text-white text-xs sm:text-sm font-semibold inline-flex items-center justify-center gap-2 shadow-lg backdrop-blur-md transition cursor-pointer"
          >
            <FastForward className="w-4 h-4 text-blue-300" />
            <span>Skip</span>
          </button>
        </div>

        {/* Inline Focus Settings Popover */}
        <AnimatePresence>
          {settingsOpen && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              className="relative z-20 mt-5 max-w-xl mx-auto p-4 sm:p-5 rounded-2xl bg-[#091533]/95 border border-blue-400/30 backdrop-blur-xl shadow-2xl space-y-4"
            >
              <div className="flex items-center justify-between border-b border-white/10 pb-2.5">
                <span className="text-xs font-bold text-blue-200 flex items-center gap-2">
                  <Settings className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Customize Focus Session & Goal</span>
                </span>
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  className="text-slate-400 hover:text-white cursor-pointer"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
                <div className="space-y-1.5">
                  <label className="text-slate-300 font-semibold block">
                    Focus Duration (Minutes)
                  </label>
                  <div className="flex items-center gap-1.5">
                    {[15, 25, 45, 60].map((mins) => (
                      <button
                        key={mins}
                        type="button"
                        onClick={() => {
                          setFocusDurationMinutes(mins);
                          setSecondsRemaining(mins * 60);
                          setIsRunning(false);
                        }}
                        className={`px-3 py-1.5 rounded-xl font-bold transition cursor-pointer ${
                          focusDurationMinutes === mins
                            ? "bg-blue-600 text-white shadow-sm"
                            : "bg-slate-800/80 text-slate-300 hover:bg-slate-700"
                        }`}
                      >
                        {mins}m
                      </button>
                    ))}
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-slate-300 font-semibold block">
                    Target Subject
                  </label>
                  <select
                    value={goalSubject}
                    onChange={(e) => setGoalSubject(e.target.value)}
                    className="w-full px-3 py-1.5 rounded-xl bg-slate-900 border border-blue-400/30 text-white font-semibold focus:outline-none"
                  >
                    <option value="Mathematics">Mathematics</option>
                    <option value="Physics">Physics</option>
                    <option value="Chemistry">Chemistry</option>
                    <option value="Computer Science">Computer Science</option>
                    <option value="English">English</option>
                  </select>
                </div>
              </div>

              <div className="flex items-center justify-between pt-1 text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setIsRunning(false);
                    setSecondsRemaining(focusDurationMinutes * 60);
                  }}
                  className="text-slate-400 hover:text-white inline-flex items-center gap-1 cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Timer</span>
                </button>
                <button
                  type="button"
                  onClick={() => setSettingsOpen(false)}
                  className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold cursor-pointer"
                >
                  Done
                </button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Bottom Bar: Quick Start Learning Modes */}
      <div className="rounded-[26px] bg-[#071028]/95 border border-blue-400/20 p-4 sm:p-5 flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 shadow-xl">
        {/* Left Title & Lightning Icon */}
        <div className="flex items-center gap-3.5">
          <div className="w-11 h-11 rounded-2xl bg-purple-500/15 border border-purple-500/30 flex items-center justify-center shrink-0 shadow-[0_0_20px_rgba(168,85,247,0.3)]">
            <Zap className="w-6 h-6 text-purple-400 fill-purple-400" />
          </div>
          <div>
            <h4 className="text-sm sm:text-base font-extrabold text-white tracking-tight">
              Quick Start
            </h4>
            <p className="text-xs text-slate-400 leading-snug">
              Choose how you want to learn
            </p>
          </div>
        </div>

        {/* 4 Colored Glass Mode Buttons */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 w-full lg:w-auto">
          {/* 1. Quiz */}
          <button
            type="button"
            onClick={() => {
              setSelectedAnswer(null);
              setActiveQuickMode(activeQuickMode === "quiz" ? null : "quiz");
            }}
            className={`px-5 py-3 rounded-2xl bg-[#0A1E46]/90 hover:bg-[#102B63] border transition-all flex flex-col items-center justify-center gap-1.5 min-w-[115px] cursor-pointer hover:-translate-y-0.5 shadow-md ${
              activeQuickMode === "quiz"
                ? "border-blue-400 ring-2 ring-blue-400/30"
                : "border-blue-500/40"
            }`}
          >
            <Gamepad2 className="w-5 h-5 text-blue-400" />
            <span className="text-xs font-bold text-slate-100 whitespace-nowrap">
              Quiz
            </span>
          </button>

          {/* 2. Flashcards */}
          <button
            type="button"
            onClick={() => {
              setFlashcardFlipped(false);
              setActiveQuickMode(activeQuickMode === "flashcards" ? null : "flashcards");
            }}
            className={`px-5 py-3 rounded-2xl bg-[#1E1442]/90 hover:bg-[#2A1C5E] border transition-all flex flex-col items-center justify-center gap-1.5 min-w-[115px] cursor-pointer hover:-translate-y-0.5 shadow-md ${
              activeQuickMode === "flashcards"
                ? "border-purple-400 ring-2 ring-purple-400/30"
                : "border-purple-500/40"
            }`}
          >
            <Layers className="w-5 h-5 text-purple-400" />
            <span className="text-xs font-bold text-slate-100 whitespace-nowrap">
              Flashcards
            </span>
          </button>

          {/* 3. Boss Battle */}
          <button
            type="button"
            onClick={() => {
              setSelectedAnswer(null);
              setActiveQuickMode(activeQuickMode === "boss" ? null : "boss");
            }}
            className={`px-5 py-3 rounded-2xl bg-[#3A1228]/90 hover:bg-[#4F1837] border transition-all flex flex-col items-center justify-center gap-1.5 min-w-[115px] cursor-pointer hover:-translate-y-0.5 shadow-md ${
              activeQuickMode === "boss"
                ? "border-rose-400 ring-2 ring-rose-400/30"
                : "border-rose-500/40"
            }`}
          >
            <Swords className="w-5 h-5 text-rose-400" />
            <span className="text-xs font-bold text-slate-100 whitespace-nowrap">
              Boss Battle
            </span>
          </button>

          {/* 4. AI Study Buddy */}
          <button
            type="button"
            onClick={() => {
              if (onOpenAiTutor) {
                onOpenAiTutor(`Help me complete my current goal: ${goalTarget} questions in ${goalSubject}.`);
              } else {
                showToast("🤖 Opening AI Study Buddy for " + goalSubject + "!");
              }
            }}
            className="px-5 py-3 rounded-2xl bg-[#0B2D36]/90 hover:bg-[#10404D] border border-emerald-500/40 transition-all flex flex-col items-center justify-center gap-1.5 min-w-[115px] cursor-pointer hover:-translate-y-0.5 shadow-md"
          >
            <BrainCircuit className="w-5 h-5 text-teal-300" />
            <span className="text-xs font-bold text-slate-100 whitespace-nowrap">
              AI Study Buddy
            </span>
          </button>
        </div>
      </div>

      {/* Interactive Quick Start Activity Drawer (Quiz / Flashcards / Boss Battle) */}
      <AnimatePresence>
        {activeQuickMode && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="rounded-2xl bg-[#091534]/95 border border-blue-400/30 p-5 space-y-4 overflow-hidden"
          >
            <div className="flex items-center justify-between border-b border-white/10 pb-3">
              <div className="flex items-center gap-2 text-sm font-bold text-white">
                {activeQuickMode === "quiz" && (
                  <>
                    <Gamepad2 className="w-4 h-4 text-blue-400" />
                    <span>Quick Practice Quiz · {goalSubject}</span>
                  </>
                )}
                {activeQuickMode === "flashcards" && (
                  <>
                    <Layers className="w-4 h-4 text-purple-400" />
                    <span>Active Recall Flashcards</span>
                  </>
                )}
                {activeQuickMode === "boss" && (
                  <>
                    <Swords className="w-4 h-4 text-rose-400" />
                    <span>Calculus Guardian Boss Battle (Boss HP: {bossHp}%)</span>
                  </>
                )}
              </div>
              <button
                type="button"
                onClick={() => setActiveQuickMode(null)}
                className="p-1 rounded-lg text-slate-400 hover:text-white cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {(activeQuickMode === "quiz" || activeQuickMode === "boss") && (
              <div className="space-y-3 text-xs sm:text-sm">
                {activeQuickMode === "boss" && (
                  <div className="w-full h-2.5 rounded-full bg-slate-800 overflow-hidden">
                    <div
                      className="h-full bg-gradient-to-r from-rose-500 to-amber-500 transition-all duration-300"
                      style={{ width: `${bossHp}%` }}
                    />
                  </div>
                )}

                <p className="font-bold text-white">
                  Q{quizIndex + 1}: {MATH_QUESTIONS[quizIndex].q}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {MATH_QUESTIONS[quizIndex].options.map((opt, idx) => {
                    const isCorrect = idx === MATH_QUESTIONS[quizIndex].answer;
                    const isSelected = selectedAnswer === idx;
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setSelectedAnswer(idx);
                          if (isCorrect) {
                            handleIncrementGoal();
                            if (activeQuickMode === "boss") {
                              setBossHp((hp) => Math.max(0, hp - 35));
                            }
                          }
                        }}
                        className={`p-3 rounded-xl border text-left font-semibold transition cursor-pointer ${
                          selectedAnswer !== null
                            ? isCorrect
                              ? "bg-emerald-500/20 border-emerald-400 text-emerald-200"
                              : isSelected
                              ? "bg-rose-500/20 border-rose-400 text-rose-200"
                              : "bg-slate-900/60 border-white/10 text-slate-400"
                            : "bg-slate-900/80 hover:bg-blue-950/80 border-blue-400/25 text-slate-200"
                        }`}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {selectedAnswer !== null && (
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-xs text-cyan-300">
                      {MATH_QUESTIONS[quizIndex].explanation}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedAnswer(null);
                        setQuizIndex((i) => (i + 1) % MATH_QUESTIONS.length);
                      }}
                      className="px-4 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white text-xs font-bold cursor-pointer shrink-0 ml-3"
                    >
                      Next Question →
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeQuickMode === "flashcards" && (
              <div className="space-y-3">
                <div
                  onClick={() => setFlashcardFlipped(!flashcardFlipped)}
                  className="p-6 rounded-2xl bg-gradient-to-br from-purple-950/70 to-indigo-950/70 border border-purple-400/30 text-center cursor-pointer transition hover:border-purple-400/60"
                >
                  <span className="text-[11px] font-bold text-purple-300 block mb-1">
                    {FLASHCARDS[flashcardIndex].subject} · Click card to flip
                  </span>
                  <p className="text-sm sm:text-base font-bold text-white">
                    {flashcardFlipped
                      ? FLASHCARDS[flashcardIndex].back
                      : FLASHCARDS[flashcardIndex].front}
                  </p>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-400">
                    Card {flashcardIndex + 1} of {FLASHCARDS.length}
                  </span>
                  <button
                    type="button"
                    onClick={() => {
                      setFlashcardFlipped(false);
                      setFlashcardIndex((i) => (i + 1) % FLASHCARDS.length);
                    }}
                    className="px-4 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold cursor-pointer"
                  >
                    Next Card →
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
