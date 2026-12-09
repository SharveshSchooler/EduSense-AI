import React, { useState, useEffect, useRef } from "react";
import {
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
  Video,
  Clock,
  Calendar,
  BookOpen,
  Sparkles,
  CheckCircle2,
  ChevronRight,
  FileText,
  Youtube,
  MonitorPlay,
} from "lucide-react";

interface LectureSlide {
  timestampSec: number;
  chapterTitle: string;
  heading: string;
  formula: string;
  steps: string[];
  narration: string;
  highlightNote: string;
}

interface RecordedLecture {
  id: string;
  subject: string;
  classLevel: string;
  chapter: string;
  title: string;
  instructor: string;
  recordedDate: string;
  durationLabel: string;
  durationSec: number;
  youtubeEmbedUrl: string;
  accentColor: string;
  badgeBg: string;
  slides: LectureSlide[];
}

const CLASS_12_RECORDED_LECTURES: RecordedLecture[] = [
  {
    id: "math-12-integration",
    subject: "Mathematics",
    classLevel: "Class 12 · NCERT Ch 7",
    chapter: "Integrals & Calculus",
    title: "Integration by Parts & Definite Integrals Masterclass",
    instructor: "Prof. R. K. Verma",
    recordedDate: "Oct 8, 2026",
    durationLabel: "42:15",
    durationSec: 60,
    youtubeEmbedUrl: "https://www.youtube.com/embed/rfG8ce4nNh0",
    accentColor: "#2563EB",
    badgeBg: "bg-blue-500/15 text-blue-600 dark:text-blue-400 border-blue-500/30",
    slides: [
      {
        timestampSec: 0,
        chapterTitle: "01. The ILATE Rule & Integration by Parts Formula",
        heading: "Integration of Product of Two Functions",
        formula: "∫ u · v dx = u ∫ v dx − ∫ [ (du/dx) · ∫ v dx ] dx",
        steps: [
          "Step 1: Choose first function (u) using ILATE priority: Inverse, Logarithmic, Algebraic, Trigonometric, Exponential.",
          "Step 2: For I = ∫ x · eˣ dx, Algebraic (x) comes before Exponential (eˣ), so u = x and v = eˣ.",
          "Step 3: Differentiate u: du/dx = 1, and integrate v: ∫ eˣ dx = eˣ.",
        ],
        narration:
          "Welcome to Class 12 Mathematics. Today we are mastering Integration by Parts from NCERT Chapter 7. When integrating the product of two functions u and v, we use the ILATE priority order to select u.",
        highlightNote: "Board Exam Tip: Always write the ILATE selection explicitly for +1 step mark.",
      },
      {
        timestampSec: 20,
        chapterTitle: "02. Step-by-Step Solved Board Question: ∫ x · eˣ dx",
        heading: "Evaluating I = ∫ x · eˣ dx",
        formula: "I = x · eˣ − ∫ (1 · eˣ) dx = x · eˣ − eˣ + C = eˣ(x − 1) + C",
        steps: [
          "Substitute u = x and ∫ v dx = eˣ into the Integration by Parts formula.",
          "First term becomes x · eˣ.",
          "Second integral reduces to ∫ 1 · eˣ dx = eˣ.",
          "Factor out eˣ to obtain the final simplified primitive: eˣ(x − 1) + C.",
        ],
        narration:
          "Now let us substitute u equals x and v equals e to the power x. The first term gives x times e to the power x, minus the integral of 1 times e to the power x, which simplifies to e to the power x times x minus 1 plus C.",
        highlightNote: "Common Special Form: ∫ eˣ [f(x) + f'(x)] dx = eˣ · f(x) + C",
      },
      {
        timestampSec: 40,
        chapterTitle: "03. Definite Integral Property (King's Rule P4)",
        heading: "King's Property for Definite Integrals",
        formula: "∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx",
        steps: [
          "Example: Evaluate I = ∫₀^(π/2) √sin(x) / [√sin(x) + √cos(x)] dx  --- (Eq. 1)",
          "Apply P4: Replace x with (π/2 − x): I = ∫₀^(π/2) √cos(x) / [√cos(x) + √sin(x)] dx  --- (Eq. 2)",
          "Add (Eq. 1) + (Eq. 2): 2I = ∫₀^(π/2) 1 dx = π/2  ⇒  I = π/4.",
        ],
        narration:
          "Finally, let us review Property 4 of Definite Integrals, known as King's Rule. Replacing x with pi by 2 minus x converts sine to cosine. Adding both equations gives 2 I equals pi by 2, so I equals pi by 4.",
        highlightNote: "Guaranteed 5-Mark Question in CBSE Class 12 Board Examinations.",
      },
    ],
  },
  {
    id: "phys-12-lcr",
    subject: "Physics",
    classLevel: "Class 12 · NCERT Ch 7",
    chapter: "Alternating Current",
    title: "Series LCR Circuit, Impedance & Resonance Phasor Analysis",
    instructor: "Dr. S. Nair",
    recordedDate: "Oct 6, 2026",
    durationLabel: "38:40",
    durationSec: 60,
    youtubeEmbedUrl: "https://www.youtube.com/embed/ag6fc2h6G2A",
    accentColor: "#7C3AED",
    badgeBg: "bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30",
    slides: [
      {
        timestampSec: 0,
        chapterTitle: "01. Phasor Relationship in Series LCR Circuit",
        heading: "Voltage & Current Phase Angles in AC",
        formula: "V_R in phase with I  |  V_L leads I by π/2  |  V_C lags I by π/2",
        steps: [
          "In a series LCR circuit, the same alternating current I = I₀ sin(ωt) flows through R, L, and C.",
          "Inductive Reactance: X_L = ωL = 2πfL (opposes change in current).",
          "Capacitive Reactance: X_C = 1 / (ωC) = 1 / (2πfC).",
        ],
        narration:
          "In this recorded Class 12 Physics session, we analyze the Series LCR circuit. Across the resistor, voltage and current are in phase. Across the inductor, voltage leads current by 90 degrees, while across the capacitor, voltage lags by 90 degrees.",
        highlightNote: "Remember: ELI the ICE man — Voltage (E) leads Current (I) in Inductor (L).",
      },
      {
        timestampSec: 20,
        chapterTitle: "02. Impedance Triangle & Phase Angle (tan φ)",
        heading: "Total Impedance (Z) of Series LCR Circuit",
        formula: "Z = √[ R² + (X_L − X_C)² ]   |   tan φ = (X_L − X_C) / R",
        steps: [
          "Since V_L and V_C are 180° out of phase, net reactive voltage is |V_L − V_C|.",
          "By Pythagoras theorem on the voltage phasor triangle: V = √[ V_R² + (V_L − V_C)² ].",
          "Dividing by current I yields the Impedance formula Z = √[ R² + (X_L − X_C)² ].",
        ],
        narration:
          "Because inductive and capacitive voltages point in opposite directions along the vertical axis, we subtract them. Applying the Pythagorean theorem gives Impedance Z equals square root of R squared plus X L minus X C whole squared.",
        highlightNote: "Power Factor of the AC circuit is cos φ = R / Z.",
      },
      {
        timestampSec: 40,
        chapterTitle: "03. Electrical Resonance & Quality Factor (Q)",
        heading: "Resonant Frequency (ω₀) Condition",
        formula: "X_L = X_C  ⇒  ω₀ = 1 / √(L · C)   |   f₀ = 1 / [2π √(LC)]",
        steps: [
          "At resonance, X_L = X_C, so impedance is minimum (Z_min = R) and current I_max = V / R.",
          "Quality Factor Q = (ω₀L) / R = (1 / R) √(L / C) measures sharpness of resonance.",
          "Used in radio & communication receiver tuning circuits.",
        ],
        narration:
          "When inductive reactance equals capacitive reactance, electrical resonance occurs. Impedance drops to pure resistance R, and current reaches its maximum peak at resonant frequency 1 over 2 pi root L C.",
        highlightNote: "Higher Q-factor means sharper tuning and narrower bandwidth Δω.",
      },
    ],
  },
  {
    id: "chem-12-nernst",
    subject: "Chemistry",
    classLevel: "Class 12 · NCERT Ch 3",
    chapter: "Electrochemistry",
    title: "Nernst Equation, Gibbs Free Energy & Daniell Cell EMF",
    instructor: "Prof. M. Iyer",
    recordedDate: "Oct 4, 2026",
    durationLabel: "45:10",
    durationSec: 60,
    youtubeEmbedUrl: "https://www.youtube.com/embed/2P8_H5K2Q2g",
    accentColor: "#10B981",
    badgeBg: "bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30",
    slides: [
      {
        timestampSec: 0,
        chapterTitle: "01. Daniell Cell Representation & Standard EMF",
        heading: "Galvanic Cell: Zn(s) | Zn²⁺(aq) || Cu²⁺(aq) | Cu(s)",
        formula: "E°_cell = E°_cathode − E°_anode = (+0.34 V) − (−0.76 V) = +1.10 V",
        steps: [
          "Anode (Oxidation): Zn(s) → Zn²⁺(aq) + 2e⁻   (E° = −0.76 V)",
          "Cathode (Reduction): Cu²⁺(aq) + 2e⁻ → Cu(s)  (E° = +0.34 V)",
          "Number of electrons transferred in balanced cell reaction: n = 2.",
        ],
        narration:
          "Welcome to Class 12 Electrochemistry. In the Daniell cell, zinc undergoes oxidation at the anode and copper ions undergo reduction at the cathode, producing a standard cell potential of 1.10 Volts.",
        highlightNote: "LOAN Mnemonic: Left · Oxidation · Anode · Negative terminal.",
      },
      {
        timestampSec: 20,
        chapterTitle: "02. Nernst Equation at 298 K (25°C)",
        heading: "Calculating EMF at Non-Standard Concentrations",
        formula: "E_cell = E°_cell − (0.0591 / n) · log₁₀ ( [Zn²⁺] / [Cu²⁺] )",
        steps: [
          "General Nernst Eq: E_cell = E°_cell − (2.303 RT / nF) log Q.",
          "Substituting R = 8.314 J/K·mol, T = 298 K, F = 96500 C/mol gives constant 0.0591.",
          "If [Zn²⁺] = 0.1 M and [Cu²⁺] = 1.0 M: E_cell = 1.10 − (0.0591 / 2) log(0.1) = 1.1295 V.",
        ],
        narration:
          "To find cell potential at any ion concentration at 298 Kelvin, we apply the Nernst equation: E cell equals E naught cell minus 0.0591 divided by n times log of product ion concentration over reactant ion concentration.",
        highlightNote: "Pure solids Zn(s) and Cu(s) have activity = 1 and are omitted from log Q.",
      },
      {
        timestampSec: 40,
        chapterTitle: "03. Gibbs Free Energy (ΔG°) & Equilibrium Constant (Kc)",
        heading: "Thermodynamic Work & Equilibrium",
        formula: "ΔrG° = −n · F · E°_cell = −2.303 RT log₁₀(Kc)",
        steps: [
          "At chemical equilibrium, E_cell = 0 (cell is fully discharged).",
          "Therefore, E°_cell = (0.0591 / n) log₁₀(Kc) at 298 K.",
          "Positive E°_cell guarantees negative ΔG°, meaning a spontaneous redox reaction.",
        ],
        narration:
          "At equilibrium, the net cell voltage drops to zero, allowing us to relate E naught cell directly to the equilibrium constant K c and standard Gibbs free energy delta G naught equals minus n F E naught cell.",
        highlightNote: " ΔG° is an extensive property (depends on n), whereas E°_cell is intensive.",
      },
    ],
  },
  {
    id: "cs-12-python-stack",
    subject: "Computer Science",
    classLevel: "Class 12 · Python",
    chapter: "Data Structures & Files",
    title: "Stack Implementation (LIFO) & Binary File Handling in Python",
    instructor: "Mr. A. Kulkarni",
    recordedDate: "Oct 2, 2026",
    durationLabel: "36:20",
    durationSec: 60,
    youtubeEmbedUrl: "https://www.youtube.com/embed/kqtD5dpn9C8",
    accentColor: "#F59E0B",
    badgeBg: "bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30",
    slides: [
      {
        timestampSec: 0,
        chapterTitle: "01. Stack LIFO Principle & PUSH Operation in Python",
        heading: "Implementing Stack Using Python List",
        formula: "def push(stack, item): stack.append(item)",
        steps: [
          "Stack follows LIFO (Last-In, First-Out): insertions & deletions happen at the TOP end.",
          "In Python, list.append(item) pushes an element to the top in O(1) time.",
          "Overflow check is only required in fixed-size arrays; Python lists grow dynamically.",
        ],
        narration:
          "In Class 12 Computer Science, a Stack is a linear data structure following Last-In First-Out. We use Python's append method to push new elements onto the top of the stack.",
        highlightNote: "Board Exam Pattern: 3-mark coding question on push(stk, book) & pop(stk).",
      },
      {
        timestampSec: 20,
        chapterTitle: "02. Safe POP & PEEK Operations with Underflow Check",
        heading: "Preventing IndexError on Empty Stack",
        formula: "def pop_item(stk): return 'Underflow' if len(stk) == 0 else stk.pop()",
        steps: [
          "Always check `if not stk:` or `if len(stk) == 0:` before calling `stk.pop()`.",
          "If stack is empty, print 'Stack Underflow' and return None.",
          "PEEK / TOP inspection: `stk[-1]` returns the top element without removing it.",
        ],
        narration:
          "Before popping an item from a stack, always verify that the stack is not empty. Checking if length of stack equals zero prevents an IndexError and handles the Underflow condition gracefully.",
        highlightNote: "Remember: stk[-1] accesses the top-most element of a non-empty Python list.",
      },
      {
        timestampSec: 40,
        chapterTitle: "03. Binary File Handling with Python `pickle` Module",
        heading: "Writing & Reading Student Records (`pickle.dump` / `load`)",
        formula: "import pickle  |  pickle.dump(record, file_obj)  |  pickle.load(file_obj)",
        steps: [
          "Open binary file in write/append mode: `with open('student.dat', 'wb') as f:`",
          "Serialize Python dict/list to binary stream using `pickle.dump(data, f)`.",
          "Read records inside a `try...except EOFError:` loop using `pickle.load(f)`.",
        ],
        narration:
          "For binary file handling in Python, we import the pickle module. We use pickle dot dump to serialize objects into a dot dat file, and read them back inside a try-except EOFError loop using pickle dot load.",
        highlightNote: "Always close files or use the `with open(...) as f:` context manager.",
      },
    ],
  },
];

interface RecordedSessionsBoxProps {
  onAskAiTutor?: (prompt: string) => void;
}

export const RecordedSessionsBox: React.FC<RecordedSessionsBoxProps> = ({
  onAskAiTutor,
}) => {
  const [selectedLectureId, setSelectedLectureId] = useState<string>(
    CLASS_12_RECORDED_LECTURES[0].id
  );
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [playbackRate, setPlaybackRate] = useState<number>(1);
  const [voiceEnabled, setVoiceEnabled] = useState<boolean>(false);
  const [videoMode, setVideoMode] = useState<"interactive" | "youtube">("interactive");
  const lastSpokenSlideRef = useRef<string>("");

  const activeLecture =
    CLASS_12_RECORDED_LECTURES.find((l) => l.id === selectedLectureId) ||
    CLASS_12_RECORDED_LECTURES[0];

  // Determine current slide based on currentTime
  const activeSlideIndex = (() => {
    for (let i = activeLecture.slides.length - 1; i >= 0; i--) {
      if (currentTime >= activeLecture.slides[i].timestampSec) {
        return i;
      }
    }
    return 0;
  })();

  const activeSlide = activeLecture.slides[activeSlideIndex] || activeLecture.slides[0];

  // Timer loop for interactive video playback
  useEffect(() => {
    if (!isPlaying || videoMode !== "interactive") return;
    const interval = setInterval(() => {
      setCurrentTime((prev) => {
        if (prev + 1 >= activeLecture.durationSec) {
          setIsPlaying(false);
          return activeLecture.durationSec;
        }
        return prev + 1;
      });
    }, Math.round(1000 / playbackRate));

    return () => clearInterval(interval);
  }, [isPlaying, playbackRate, activeLecture.durationSec, videoMode]);

  // Optional Web Speech API voiceover when playing & voiceEnabled is true
  useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const slideKey = `${activeLecture.id}-${activeSlideIndex}`;
    if (isPlaying && voiceEnabled && videoMode === "interactive") {
      if (lastSpokenSlideRef.current !== slideKey) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(activeSlide.narration);
        utterance.rate = Math.min(1.5, playbackRate);
        window.speechSynthesis.speak(utterance);
        lastSpokenSlideRef.current = slideKey;
      }
    } else if (!isPlaying || !voiceEnabled) {
      window.speechSynthesis.cancel();
    }
  }, [isPlaying, voiceEnabled, activeSlideIndex, activeLecture.id, activeSlide.narration, playbackRate, videoMode]);

  // Cleanup speech on unmount
  useEffect(() => {
    return () => {
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleSelectLecture = (id: string) => {
    setSelectedLectureId(id);
    setCurrentTime(0);
    setIsPlaying(true);
    lastSpokenSlideRef.current = "";
  };

  const formatTimestamp = (sec: number) => {
    // Scale 60s demo timeline to realistic 42-minute lecture display or MM:SS
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const progressPct = Math.min(
    100,
    Math.round((currentTime / activeLecture.durationSec) * 100)
  );

  return (
    <div className="p-6 sm:p-7 rounded-[28px] bg-white dark:bg-slate-900 border border-[#ECECEC] dark:border-slate-800 shadow-[0_10px_30px_-5px_rgba(37,99,235,0.07)] space-y-6">
      {/* Top Section Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center space-x-3.5">
          <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/70 text-[#2563EB] dark:text-blue-400 flex items-center justify-center border border-blue-200/70 dark:border-blue-800/60 shrink-0 shadow-xs">
            <Video className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2.5 flex-wrap">
              <h3 className="text-base sm:text-lg font-extrabold text-[#1F2937] dark:text-white tracking-tight">
                Recorded Session
              </h3>
              <span className="text-[11px] font-bold text-[#2563EB] dark:text-blue-300 bg-[#EFF6FF] dark:bg-blue-950 px-2.5 py-0.5 rounded-md border border-blue-200/70 dark:border-blue-800">
                Class 12 Archive
              </span>
            </div>
            <p className="text-xs text-[#6B7280] dark:text-slate-400 mt-0.5">
              Rewatch previous Class 12 board lectures with step-by-step derivations, chapter markers, and notes
            </p>
          </div>
        </div>

        {/* Mode Switcher: Interactive Chalkboard Demo vs YouTube Video */}
        <div className="flex items-center gap-1.5 p-1 rounded-xl bg-[#F7F8FC] dark:bg-slate-800 border border-[#ECECEC] dark:border-slate-700 self-start sm:self-auto">
          <button
            type="button"
            onClick={() => setVideoMode("interactive")}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
              videoMode === "interactive"
                ? "bg-[#2563EB] text-white shadow-xs"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <MonitorPlay className="w-3.5 h-3.5" />
            <span>Class 12 Smart Board</span>
          </button>
          <button
            type="button"
            onClick={() => {
              setIsPlaying(false);
              setVideoMode("youtube");
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1.5 transition cursor-pointer ${
              videoMode === "youtube"
                ? "bg-[#2563EB] text-white shadow-xs"
                : "text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white"
            }`}
          >
            <Youtube className="w-3.5 h-3.5" />
            <span>Video Stream</span>
          </button>
        </div>
      </div>

      {/* Main Split Grid: Video Player (Left 7 cols) + Recorded Class Playlist (Right 5 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left 7 Cols: Class 12 Demo Video Player */}
        <div className="lg:col-span-7 space-y-3">
          <div className="rounded-2xl overflow-hidden bg-[#070E22] border border-slate-800 shadow-xl relative">
            {videoMode === "youtube" ? (
              <div className="aspect-video w-full bg-slate-950">
                <iframe
                  src={`${activeLecture.youtubeEmbedUrl}?rel=0`}
                  title={activeLecture.title}
                  className="w-full h-full border-0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              /* Built-in Interactive Class 12 Smart Chalkboard Video Player */
              <div className="aspect-video w-full bg-gradient-to-br from-[#071026] via-[#0B1938] to-[#081C24] p-5 sm:p-7 flex flex-col justify-between relative overflow-hidden select-none">
                {/* Subtle Grid Backdrop */}
                <div
                  className="absolute inset-0 opacity-10 pointer-events-none"
                  style={{
                    backgroundImage:
                      "radial-gradient(circle, #60A5FA 1px, transparent 1px)",
                    backgroundSize: "24px 24px",
                  }}
                />

                {/* Top Overlay Bar inside Video */}
                <div className="relative z-10 flex items-center justify-between gap-2 border-b border-white/10 pb-3">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="px-2.5 py-0.5 rounded-md bg-blue-500/20 border border-blue-400/30 text-blue-300 text-[11px] font-bold shrink-0">
                      {activeLecture.classLevel}
                    </span>
                    <span className="text-xs font-bold text-slate-200 truncate">
                      {activeSlide.chapterTitle}
                    </span>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-[11px] text-emerald-300 font-semibold bg-emerald-500/15 border border-emerald-500/30 px-2.5 py-0.5 rounded-md">
                      {isPlaying ? "● PLAYING" : "PAUSED"}
                    </span>
                  </div>
                </div>

                {/* Center Smartboard Chalkboard Derivation Content */}
                <div className="relative z-10 my-auto py-3 space-y-3">
                  <div className="space-y-1">
                    <div className="text-[11px] font-semibold text-cyan-300 tracking-wide">
                      {activeLecture.subject} · {activeLecture.instructor}
                    </div>
                    <h4 className="text-base sm:text-xl font-extrabold text-white tracking-tight">
                      {activeSlide.heading}
                    </h4>
                  </div>

                  {/* Highlighted Formula Box */}
                  <div className="p-3 sm:p-3.5 rounded-xl bg-slate-950/85 border border-blue-400/30 font-mono text-xs sm:text-sm font-bold text-amber-300 shadow-inner overflow-x-auto">
                    {activeSlide.formula}
                  </div>

                  {/* Step-by-Step Board Lines */}
                  <div className="space-y-1.5">
                    {activeSlide.steps.map((step, idx) => (
                      <div
                        key={idx}
                        className="flex items-start gap-2 text-xs text-slate-200 leading-relaxed"
                      >
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{step}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Bottom Instructor PIP + Exam Note */}
                <div className="relative z-10 flex items-center justify-between gap-3 pt-2 border-t border-white/10">
                  <div className="text-[11px] text-blue-200/90 font-medium truncate">
                    💡 {activeSlide.highlightNote}
                  </div>
                  <div className="px-2.5 py-1 rounded-lg bg-white/10 backdrop-blur-md text-[11px] font-bold text-white shrink-0">
                    Slide {activeSlideIndex + 1} / {activeLecture.slides.length}
                  </div>
                </div>

                {/* Big Center Play Button Overlay when paused at 0:00 */}
                {!isPlaying && currentTime === 0 && (
                  <button
                    type="button"
                    onClick={() => setIsPlaying(true)}
                    className="absolute inset-0 z-20 bg-slate-950/40 backdrop-blur-[2px] flex flex-col items-center justify-center gap-2 group cursor-pointer transition"
                  >
                    <div className="w-16 h-16 rounded-full bg-[#2563EB] group-hover:bg-blue-500 text-white flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.7)] transition-transform group-hover:scale-110">
                      <Play className="w-7 h-7 fill-current ml-0.5" />
                    </div>
                    <span className="px-3.5 py-1 rounded-full bg-slate-900/90 border border-white/15 text-xs font-bold text-white shadow-md">
                      Play Class 12 Recorded Demo Lecture
                    </span>
                  </button>
                )}
              </div>
            )}

            {/* Video Player Control Bar (Active for Smart Board Mode) */}
            {videoMode === "interactive" && (
              <div className="bg-[#050A18] px-4 py-3 border-t border-slate-800 space-y-2.5">
                {/* Interactive Scrubber Timeline */}
                <div className="flex items-center gap-3">
                  <input
                    type="range"
                    min={0}
                    max={activeLecture.durationSec}
                    value={currentTime}
                    onChange={(e) => setCurrentTime(Number(e.target.value))}
                    className="w-full h-1.5 accent-blue-500 bg-slate-800 rounded-lg cursor-pointer"
                  />
                  <span className="text-[11px] font-mono text-slate-300 tabular-nums shrink-0">
                    {formatTimestamp(currentTime)} / {formatTimestamp(activeLecture.durationSec)}
                  </span>
                </div>

                {/* Controls Row */}
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => {
                        if (currentTime >= activeLecture.durationSec) {
                          setCurrentTime(0);
                        }
                        setIsPlaying(!isPlaying);
                      }}
                      className="px-3.5 py-1.5 rounded-xl bg-[#2563EB] hover:bg-blue-500 text-white text-xs font-bold inline-flex items-center gap-1.5 cursor-pointer transition"
                    >
                      {isPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5 fill-current" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-current" />
                          <span>Play Lecture</span>
                        </>
                      )}
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setIsPlaying(false);
                        setCurrentTime(0);
                      }}
                      className="p-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white cursor-pointer transition"
                      title="Restart Video"
                    >
                      <RotateCcw className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setVoiceEnabled(!voiceEnabled)}
                      className={`px-2.5 py-1.5 rounded-xl text-xs font-semibold inline-flex items-center gap-1.5 border cursor-pointer transition ${
                        voiceEnabled
                          ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                          : "bg-slate-800 border-slate-700 text-slate-300 hover:text-white"
                      }`}
                      title="Toggle Voiceover Narration"
                    >
                      {voiceEnabled ? (
                        <>
                          <Volume2 className="w-3.5 h-3.5" />
                          <span>Audio On</span>
                        </>
                      ) : (
                        <>
                          <VolumeX className="w-3.5 h-3.5" />
                          <span>Audio Muted</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Chapter Jump Buttons + Speed */}
                  <div className="flex items-center gap-1.5">
                    {activeLecture.slides.map((sl, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => {
                          setCurrentTime(sl.timestampSec);
                          setIsPlaying(true);
                        }}
                        className={`px-2 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition ${
                          activeSlideIndex === idx
                            ? "bg-blue-500/25 text-blue-300 border border-blue-400/40"
                            : "bg-slate-800/80 text-slate-400 hover:text-white"
                        }`}
                      >
                        Part {idx + 1}
                      </button>
                    ))}

                    <button
                      type="button"
                      onClick={() =>
                        setPlaybackRate((r) => (r === 1 ? 1.5 : r === 1.5 ? 2 : 1))
                      }
                      className="px-2.5 py-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-[11px] font-bold tabular-nums cursor-pointer"
                      title="Change Playback Speed"
                    >
                      {playbackRate}x
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Below-Player Active Video Info & Ask PIXO AI Action */}
          <div className="p-4 rounded-2xl bg-[#F7F8FC] dark:bg-slate-800/60 border border-[#ECECEC] dark:border-slate-700/60 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div className="space-y-0.5">
              <div className="flex items-center gap-2 text-xs font-bold text-[#1F2937] dark:text-white">
                <span>{activeLecture.title}</span>
              </div>
              <div className="text-[11px] text-[#6B7280] dark:text-slate-400 flex items-center gap-2 flex-wrap">
                <span>{activeLecture.instructor}</span>
                <span>·</span>
                <span>{activeLecture.classLevel}</span>
                <span>·</span>
                <span>Recorded {activeLecture.recordedDate}</span>
              </div>
            </div>

            {onAskAiTutor && (
              <button
                type="button"
                onClick={() =>
                  onAskAiTutor(
                    `Summarize the key Class 12 concepts and formulas from the recorded session "${activeLecture.title}" (${activeLecture.classLevel}).`
                  )
                }
                className="px-3.5 py-2 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white text-xs font-bold inline-flex items-center gap-1.5 shrink-0 cursor-pointer transition shadow-xs"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>Ask PIXO About This Class</span>
              </button>
            )}
          </div>
        </div>

        {/* Right 5 Cols: Previous Class 12 Recorded Sessions Playlist */}
        <div className="lg:col-span-5 space-y-3">
          <div className="flex items-center justify-between px-1">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400">
              Previous Class 12 Recordings ({CLASS_12_RECORDED_LECTURES.length})
            </span>
            <span className="text-[11px] font-semibold text-[#2563EB] dark:text-blue-400">
              Click to watch
            </span>
          </div>

          <div className="space-y-2.5">
            {CLASS_12_RECORDED_LECTURES.map((lecture) => {
              const isSelected = lecture.id === activeLecture.id;
              return (
                <button
                  key={lecture.id}
                  type="button"
                  onClick={() => handleSelectLecture(lecture.id)}
                  className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-start gap-3.5 cursor-pointer ${
                    isSelected
                      ? "bg-[#EFF6FF] dark:bg-blue-950/60 border-[#2563EB] shadow-sm"
                      : "bg-[#F7F8FC] dark:bg-slate-800/50 border-[#ECECEC] dark:border-slate-700/60 hover:bg-white dark:hover:bg-slate-800"
                  }`}
                >
                  {/* Video Thumbnail Box */}
                  <div
                    className={`w-16 h-14 rounded-xl flex flex-col items-center justify-center shrink-0 relative overflow-hidden border ${
                      isSelected
                        ? "bg-[#2563EB] text-white border-blue-400"
                        : "bg-slate-900 text-slate-200 border-slate-700"
                    }`}
                  >
                    <Play className="w-4 h-4 fill-current mb-0.5" />
                    <span className="text-[9px] font-mono font-bold tabular-nums opacity-90">
                      {lecture.durationLabel}
                    </span>
                  </div>

                  {/* Lecture Metadata */}
                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[10px] font-bold text-[#2563EB] dark:text-blue-400">
                        {lecture.subject} · {lecture.classLevel}
                      </span>
                      <span className="text-[10px] text-slate-400 shrink-0">
                        {lecture.recordedDate}
                      </span>
                    </div>

                    <h4 className="text-xs font-bold text-[#1F2937] dark:text-white leading-snug line-clamp-1">
                      {lecture.title}
                    </h4>

                    <div className="flex items-center justify-between text-[11px] text-[#6B7280] dark:text-slate-400">
                      <span>{lecture.instructor}</span>
                      {isSelected && (
                        <span className="text-[10px] font-bold text-[#2563EB] dark:text-blue-400">
                          Now Viewing
                        </span>
                      )}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
};
