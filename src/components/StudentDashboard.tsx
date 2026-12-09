import React, { useState, useEffect, useMemo } from "react";
import { AIBotLogo } from "./AIBotLogo";
import virtualStemLabBanner from "../assets/images/virtual_stem_lab_banner_1785510548808.jpg";
import { RegionalLanguageSelector } from "./RegionalLanguageSelector";
import { useLanguage } from "../context/LanguageContext";
import {
  StudentFullProfile,
  RiskLevel,
  Assignment,
  StudentBadge,
  DailyChallenge,
  SubjectDetail,
} from "../types";
import { SubjectPortionsModal } from "./SubjectPortionsModal";
import { StudyTreeGrowthWidget } from "./StudyTreeGrowthWidget";
import { defaultHandwrittenPaper } from "../data/mockData";
import {
  ListOrdered,
  ArrowRight,
  TrendingUp,
  Award,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Sparkles,
  BrainCircuit,
  Unlink,
  BookOpen,
  Calendar,
  Zap,
  Target,
  ChevronRight,
  Flame,
  CheckSquare,
  Square,
  Lightbulb,
  ArrowUpRight,
  ShieldAlert,
  UserCheck,
  FlaskConical,
  Atom,
  Ruler,
  Scale,
  Laptop,
  ClipboardCheck,
  GraduationCap,
  Lock,
  BarChart3,
  Info,
  FileText,
  Star,
  Trophy,
  Camera,
  Upload,
  Image as ImageIcon,
  Eye,
  X,
  MessageSquare,
  Check,
  Video,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Maximize2,
} from "lucide-react";
import {
  AreaChart,
  Area,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  BarChart,
  Bar,
  LabelList,
} from "recharts";

interface StudentDashboardProps {
  students: StudentFullProfile[];
  setStudents?: React.Dispatch<React.SetStateAction<StudentFullProfile[]>>;
  activeStudentIndex: number;
  setActiveStudentIndex: (idx: number) => void;
  setCurrentView: (v: string) => void;
  onOpenAiTutor?: (prompt?: string) => void;
}

// Helper to get subject logo icon
const getSubjectIcon = (subjectName: string, className = "w-4 h-4") => {
  const s = subjectName.toLowerCase();
  if (s.includes("math")) return <Ruler className={className} />;
  if (s.includes("chem")) return <FlaskConical className={className} />;
  if (s.includes("computer") || s.includes("cs")) return <Laptop className={className} />;
  if (s.includes("physic")) return <Atom className={className} />;
  if (s.includes("english") || s.includes("lit")) return <BookOpen className={className} />;
  return <BookOpen className={className} />;
};

// Custom Glassmorphic Tooltip for Subject Mastery Pie Chart
const CustomPieTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0].payload;
    const { subject, currentScore, predictedScore, contribution, fill } = data;

    return (
      <div className="p-3.5 rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-indigo-500/30 shadow-2xl shadow-indigo-950/70 text-white min-w-[210px] space-y-2.5 z-50">
        <div className="flex items-center justify-between pb-2 border-b border-white/10">
          <div className="flex items-center space-x-2">
            <span
              className="w-3 h-3 rounded-full shrink-0 shadow-xs"
              style={{ backgroundColor: fill }}
            />
            <span style={{ color: fill }}>
              {getSubjectIcon(subject, "w-4 h-4")}
            </span>
            <span className="font-black text-xs text-slate-100 tracking-wide">{subject}</span>
          </div>
          <span className="text-[10px] font-black px-2 py-0.5 rounded-full bg-blue-500/20 text-blue-300 border border-blue-500/30">
            {contribution}% Share
          </span>
        </div>
        <div className="space-y-2 text-xs">
          <div className="flex items-center justify-between space-x-3">
            <span className="text-slate-300 font-medium">Current Score:</span>
            <span className="font-extrabold text-blue-400 text-sm">{currentScore}%</span>
          </div>
          <div className="flex items-center justify-between space-x-3">
            <span className="text-slate-300 font-medium">AI Predicted:</span>
            <span className="font-extrabold text-emerald-400 text-sm">{predictedScore}%</span>
          </div>
          <div className="flex items-center justify-between space-x-3 pt-1.5 border-t border-white/10">
            <span className="text-slate-400 text-[11px]">Contribution to Total:</span>
            <span className="font-black text-indigo-300 text-xs">{contribution}%</span>
          </div>
        </div>
      </div>
    );
  }
  return null;
};

// Custom Trendy Tooltip for Area Chart
const CustomAreaTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const actual = payload.find((p: any) => p.dataKey === "score")?.value;
    const predicted = payload.find((p: any) => p.dataKey === "predicted")?.value;
    return (
      <div className="px-4 py-3 rounded-2xl bg-[#080d24]/95 backdrop-blur-xl border border-indigo-500/40 shadow-2xl text-white space-y-2 min-w-[170px]">
        <div className="text-[10px] font-black text-indigo-400 uppercase tracking-wider">{label}</div>
        {actual !== undefined && (
          <div className="flex items-center justify-between space-x-3 text-xs">
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-blue-500" />
              <span className="text-slate-300 font-medium">Actual Score</span>
            </div>
            <span className="font-black text-blue-400 text-sm">{actual}%</span>
          </div>
        )}
        {predicted !== undefined && (
          <div className="flex items-center justify-between space-x-3 text-xs pt-1 border-t border-indigo-900/50">
            <div className="flex items-center space-x-1.5">
              <span className="w-2.5 h-2.5 rounded-full bg-purple-500" />
              <span className="text-slate-300 font-medium">AI Predicted</span>
            </div>
            <span className="font-black text-purple-300 text-sm">{predicted}%</span>
          </div>
        )}
      </div>
    );
  }
  return null;
};

// Custom Dot & Label Pill Renderer for Area Chart Points
const RenderTrajectoryDot = (props: any) => {
  const { cx, cy, value, index } = props;
  if (cx === undefined || cy === undefined) return null;

  const isLast = index === 5;

  return (
    <g key={`traj-dot-${index}`}>
      <foreignObject
        x={cx - 24}
        y={cy - 34}
        width={48}
        height={26}
        style={{ overflow: "visible" }}
      >
        <div
          className={`flex items-center justify-center px-2 py-0.5 rounded-lg text-[11px] font-extrabold shadow-lg border transition-transform hover:scale-110 ${
            isLast
              ? "bg-[#1f103d] text-purple-200 border-purple-400/90 shadow-[0_0_15px_rgba(192,132,252,0.6)]"
              : "bg-[#0c1330] text-blue-300 border-blue-400/60 shadow-[0_0_10px_rgba(59,130,246,0.3)]"
          }`}
        >
          {value}%
        </div>
      </foreignObject>

      <circle
        cx={cx}
        cy={cy}
        r={isLast ? 6 : 5}
        fill="#070a1a"
        stroke={isLast ? "#c084fc" : "#60a5fa"}
        strokeWidth={3}
      />
    </g>
  );
};

const HexBadgeIcon = ({
  colorScheme,
  icon: Icon,
  type,
}: {
  colorScheme: 'orange' | 'purple' | 'blue' | 'cyan' | 'gold' | 'slate';
  icon?: any;
  type?: string;
}) => {
  const configs = {
    orange: {
      bg: "from-amber-500 via-orange-500 to-amber-600",
      border: "border-amber-400/80",
      shadow: "shadow-[0_0_20px_rgba(245,158,11,0.4)]",
    },
    purple: {
      bg: "from-purple-600 via-indigo-600 to-purple-800",
      border: "border-purple-400/80",
      shadow: "shadow-[0_0_20px_rgba(168,85,247,0.4)]",
    },
    blue: {
      bg: "from-blue-600 via-indigo-600 to-blue-800",
      border: "border-blue-400/80",
      shadow: "shadow-[0_0_20px_rgba(59,130,246,0.4)]",
    },
    cyan: {
      bg: "from-cyan-600 via-teal-600 to-cyan-800",
      border: "border-cyan-400/80",
      shadow: "shadow-[0_0_20px_rgba(6,182,212,0.4)]",
    },
    gold: {
      bg: "from-amber-500 via-yellow-500 to-amber-700",
      border: "border-yellow-300/90",
      shadow: "shadow-[0_0_20px_rgba(234,179,8,0.5)]",
    },
    slate: {
      bg: "from-slate-700 via-slate-800 to-slate-900",
      border: "border-slate-600/60",
      shadow: "shadow-none",
    },
  }[colorScheme];

  return (
    <div className="relative flex items-center justify-center my-3 h-20">
      {/* Center Hexagon Shield */}
      <div
        className={`w-14 h-16 relative flex items-center justify-center bg-gradient-to-b ${configs.bg} border-2 ${configs.border} ${configs.shadow} z-10 transition-transform group-hover:scale-110 duration-300`}
        style={{
          clipPath: "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
        }}
      >
        {colorScheme === "cyan" ? (
          <AIBotLogo className="w-8 h-8 rounded-full" />
        ) : type === "sigma" ? (
          <span className="text-xl font-black text-white font-serif">Σ</span>
        ) : (
          <Icon className="w-7 h-7 text-white drop-shadow-md" />
        )}
      </div>
    </div>
  );
};

export const StudentDashboard: React.FC<StudentDashboardProps> = ({
  students,
  setStudents,
  activeStudentIndex,
  setActiveStudentIndex,
  setCurrentView,
  onOpenAiTutor,
}) => {
  const student = students[activeStudentIndex] || students[0];

  // Local state for challenges, assignments, and subject portions modal
  const [challenges, setChallenges] = useState<DailyChallenge[]>(student?.challenges || []);
  const [assignments, setAssignments] = useState<Assignment[]>(student?.assignments || []);
  const [xpBonus, setXpBonus] = useState(0);
  const [selectedSubjectModal, setSelectedSubjectModal] = useState<SubjectDetail | null>(null);

  // Homework Photo Upload State
  const [uploadModalOpen, setUploadModalOpen] = useState(false);
  const [selectedAssignmentForUpload, setSelectedAssignmentForUpload] = useState<Assignment | null>(null);
  const [photoPreview, setPhotoPreview] = useState<string>("");
  const [submissionNotes, setSubmissionNotes] = useState<string>("");
  const [uploadToast, setUploadToast] = useState<string | null>(null);
  const [viewCorrectionModal, setViewCorrectionModal] = useState<Assignment | null>(null);

  // Sample Preset Homework Paper Photos
  const samplePhotoPresets = [
    {
      label: "Handwritten Math Relations & Functions Paper",
      url: defaultHandwrittenPaper,
    },
    {
      label: "Math Differential Calculus Worksheet",
      url: defaultHandwrittenPaper,
    },
    {
      label: "Physics LCR Circuit & Phasor Calculations",
      url: defaultHandwrittenPaper,
    },
    {
      label: "Chemistry Organic Reactions Sheet",
      url: defaultHandwrittenPaper,
    },
  ];

  // Recorded Class 12 Sessions Data & Interactive Player State
  const recordedSessions = [
    {
      id: "rec-math-12",
      subject: "Class 12 Mathematics",
      chapter: "Chapter 7 • Calculus",
      title: "Integration by Parts, Partial Fractions & Definite Integrals",
      instructor: "Prof. R. K. Verma (IIT Delhi Alumni)",
      recordedDate: "Recorded Yesterday • 10:30 AM",
      duration: "48:20",
      totalSeconds: 2900,
      views: "142 Class Views",
      boardTag: "CBSE / ISC Class 12 Board Prep",
      accentColor: "#2563EB",
      formulaTitle: "LIATE Rule & Integration by Parts",
      formulaMain: "∫ u · v dx = u ∫ v dx − ∫ [ (du/dx) · ∫ v dx ] dx",
      formulaSteps: [
        "Step 1: Choose 'u' using LIATE priority (Logarithmic, Inverse, Algebraic, Trig, Exponential)",
        "Step 2: For ∫ x · eˣ dx → Take u = x (Algebraic) and dv = eˣ dx (Exponential)",
        "Step 3: Apply formula → x · eˣ − ∫ 1 · eˣ dx = eˣ(x − 1) + C",
      ],
      keyTakeaways: [
        "King's Property of Definite Integrals: ∫₀ᵃ f(x) dx = ∫₀ᵃ f(a − x) dx",
        "Cancellation Law: ∫ eˣ [f(x) + f'(x)] dx = eˣ · f(x) + C (High-weightage 5-mark Board question)",
      ],
      aiPrompt: "Explain Class 12 Integration by Parts with the LIATE rule and solve a sample CBSE Board exam question step-by-step.",
      timestamps: [
        { label: "00:00 • Indefinite Integrals Recap", sec: 120 },
        { label: "12:40 • LIATE Rule & Integration by Parts", sec: 760 },
        { label: "26:15 • eˣ[f(x) + f'(x)] Board Shortcut", sec: 1575 },
        { label: "38:50 • King's Property Definite Integrals", sec: 2330 },
      ],
    },
    {
      id: "rec-phys-12",
      subject: "Class 12 Physics",
      chapter: "Chapter 1 • Electrostatics",
      title: "Gauss's Law Applications & Electric Field Due to Infinite Sheet",
      instructor: "Dr. Ananya Nair (Senior Physics Faculty)",
      recordedDate: "Recorded 3 Days Ago • 02:00 PM",
      duration: "52:15",
      totalSeconds: 3135,
      views: "198 Class Views",
      boardTag: "Class 12 Derivations & Numericals",
      accentColor: "#7C3AED",
      formulaTitle: "Gauss's Theorem in Electrostatics",
      formulaMain: "Φ_E = ∮ E⃗ · dA⃗ = q_enclosed / ε₀",
      formulaSteps: [
        "Step 1: Construct a symmetrical Gaussian surface (Cylinder / Pillbox or Sphere) around charge distribution",
        "Step 2: Infinite Thin Plane Sheet → Φ = 2EA = (σ · A) / ε₀",
        "Step 3: Electric Field E = σ / (2ε₀) n̂ (Independent of distance r from the sheet)",
      ],
      keyTakeaways: [
        "Electric field inside a uniformly charged thin spherical shell is zero (E_in = 0)",
        "Outside the shell (r > R), field behaves as a point charge at center: E = (1 / 4πε₀) · (q / r²)",
      ],
      aiPrompt: "Derive Gauss's Law for an infinitely long straight charged wire and uniformly charged plane sheet for Class 12 Physics.",
      timestamps: [
        { label: "00:00 • Electric Flux & Area Vector", sec: 90 },
        { label: "14:20 • Gauss's Law Proof", sec: 860 },
        { label: "28:10 • Infinite Plane Sheet Derivation", sec: 1690 },
        { label: "41:00 • Spherical Shell Case (r < R, r > R)", sec: 2460 },
      ],
    },
    {
      id: "rec-chem-12",
      subject: "Class 12 Chemistry",
      chapter: "Chapter 10 • Organic Chemistry",
      title: "SN1 vs SN2 Reaction Mechanisms, Stereochemistry & Haloalkanes",
      instructor: "Prof. Meera Krishnan (Organic Chemistry Lead)",
      recordedDate: "Recorded 5 Days Ago • 11:15 AM",
      duration: "44:10",
      totalSeconds: 2650,
      views: "164 Class Views",
      boardTag: "Class 12 Organic Mechanisms",
      accentColor: "#10B981",
      formulaTitle: "Bimolecular Nucleophilic Substitution (SN2)",
      formulaMain: "Rate = k [R−X] [Nu⁻]  •  100% Walden Inversion",
      formulaSteps: [
        "Step 1: Backside nucleophilic attack leads to a pentacoordinate transition state (no carbocation intermediate)",
        "Step 2: Reactivity Order for SN2 → Methyl (CH₃X) > 1° Primary > 2° Secondary > 3° Tertiary",
        "Step 3: SN1 proceeds via planar sp² Carbocation intermediate → gives Racemic mixture (±)",
      ],
      keyTakeaways: [
        "Polar aprotic solvents (Acetone, DMSO) favor SN2; Polar protic solvents (H₂O, ROH) favor SN1",
        "Allylic and Benzylic halides show high reactivity in SN1 due to resonance stabilization of carbocation",
      ],
      aiPrompt: "Compare SN1 and SN2 mechanisms in Class 12 Haloalkanes and Haloarenes with stereochemistry and reactivity order.",
      timestamps: [
        { label: "00:00 • Nature of C-X Bond", sec: 110 },
        { label: "11:30 • SN2 Concerted Mechanism & Inversion", sec: 690 },
        { label: "24:45 • SN1 Carbocation Stability & Rearrangement", sec: 1485 },
        { label: "36:20 • Wurtz-Fittig & Sandmeyer Reactions", sec: 2180 },
      ],
    },
    {
      id: "rec-cs-12",
      subject: "Class 12 Computer Science",
      chapter: "Unit 2 • Data Structures & SQL",
      title: "Stack Operations in Python (Push/Pop) & SQL Joins Masterclass",
      instructor: "Prof. Siddharth Menon (CS Lead)",
      recordedDate: "Recorded Last Week • 04:00 PM",
      duration: "39:45",
      totalSeconds: 2385,
      views: "129 Class Views",
      boardTag: "Class 12 Python & DBMS Practical",
      accentColor: "#F59E0B",
      formulaTitle: "LIFO Stack Implementation in Python",
      formulaMain: "def push(stk, item): stk.append(item)  |  def pop(stk): return stk.pop() if stk else 'Underflow'",
      formulaSteps: [
        "Step 1: Stack follows LIFO (Last-In, First-Out) principle — insertion and deletion happen at TOP",
        "Step 2: Always check for Underflow (len(stack) == 0) before popping an element in Board exam code",
        "Step 3: SQL Equi-Join vs Natural Join: Natural Join removes duplicate common columns automatically",
      ],
      keyTakeaways: [
        "Guaranteed 3-mark Python Stack coding question + 5-mark SQL table query set in Class 12 Boards",
        "GROUP BY with HAVING clause filters aggregated groups, whereas WHERE filters individual rows",
      ],
      aiPrompt: "Show me a complete Class 12 Python program for Stack Push, Pop, and Display operations along with SQL Join examples.",
      timestamps: [
        { label: "00:00 • LIFO Concept & Python Lists", sec: 80 },
        { label: "10:15 • Writing Push() & Pop() Functions", sec: 615 },
        { label: "22:30 • SQL INNER JOIN vs NATURAL JOIN", sec: 1350 },
        { label: "31:40 • GROUP BY & Aggregate Functions", sec: 1900 },
      ],
    },
  ];

  const [activeRecordingIndex, setActiveRecordingIndex] = useState<number>(0);
  const [isVideoPlaying, setIsVideoPlaying] = useState<boolean>(false);
  const [videoCurrentSec, setVideoCurrentSec] = useState<number>(760);
  const [isVideoMuted, setIsVideoMuted] = useState<boolean>(false);
  const [playbackSpeed, setPlaybackSpeed] = useState<number>(1);

  const activeRecording = recordedSessions[activeRecordingIndex] || recordedSessions[0];

  useEffect(() => {
    if (!isVideoPlaying) return;
    const interval = setInterval(() => {
      setVideoCurrentSec((prev) => {
        if (prev >= activeRecording.totalSeconds) {
          setIsVideoPlaying(false);
          return 0;
        }
        return prev + 1;
      });
    }, Math.round(1000 / playbackSpeed));
    return () => clearInterval(interval);
  }, [isVideoPlaying, playbackSpeed, activeRecording.totalSeconds]);

  const formatVideoTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m.toString().padStart(2, "0")}:${s.toString().padStart(2, "0")}`;
  };

  const handleOpenUploadModal = (assignment: Assignment) => {
    setSelectedAssignmentForUpload(assignment);
    const defaultSample = assignment.submissionPhotoUrl || defaultHandwrittenPaper;

    setPhotoPreview(defaultSample);
    setSubmissionNotes(assignment.submissionNotes || "");
    setUploadModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhotoPreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveHomeworkSubmission = () => {
    if (!selectedAssignmentForUpload) return;
    const nowStr = new Date().toISOString().slice(0, 16).replace("T", " ");

    const updatedAssignments = assignments.map((a) => {
      if (a.id === selectedAssignmentForUpload.id) {
        return {
          ...a,
          submissionPhotoUrl: photoPreview,
          submissionNotes: submissionNotes || "Uploaded handwritten paper photo for teacher correction.",
          submittedAt: nowStr,
          status: "Submitted" as const,
        };
      }
      return a;
    });

    setAssignments(updatedAssignments);

    if (setStudents) {
      setStudents((prev) =>
        prev.map((s, idx) =>
          idx === activeStudentIndex ? { ...s, assignments: updatedAssignments } : s
        )
      );
    }

    setUploadModalOpen(false);
    setUploadToast(`📸 Homework photo for "${selectedAssignmentForUpload.title}" uploaded! Sent to Teacher's Marks Register.`);
    setTimeout(() => setUploadToast(null), 4000);
  };

  useEffect(() => {
    if (student) {
      setChallenges(student.challenges || []);
      setAssignments(student.assignments || []);
    }
  }, [activeStudentIndex, student]);

  const toggleChallenge = (id: string) => {
    setChallenges((prev) =>
      prev.map((c) => {
        if (c.id === id) {
          const next = !c.completed;
          if (next) setXpBonus((x) => x + c.rewardXP);
          return { ...c, completed: next };
        }
        return c;
      })
    );
  };

  const toggleAssignment = (id: string) => {
    setAssignments((prev) =>
      prev.map((a) =>
        a.id === id ? { ...a, status: a.status === "Graded" ? "Graded" : a.status === "Submitted" ? "Pending" : "Submitted" } : a
      )
    );
  };

  // Recharts Data Mapping - Smooth, realistic trajectory matching the student's actual scores & prediction
  const trendData = useMemo(() => {
    if (!student) return [];

    // Realistic baseline values matching screenshot
    const actualScores = [88, 89, 90, 91, 92, student.predictedFinalScore || 98];
    const months = ["Mar", "Apr", "May", "Jun", "Jul", "Aug (Pred)"];

    return months.map((month, idx) => {
      const score = actualScores[idx] || 88;
      // Predicted baseline starts at 68 in Mar and rises up to 98 in Aug (Pred)
      const predicted = Math.round(68 + (idx * (98 - 68)) / 5);

      return {
        month,
        score,
        predicted,
        attendance: student.attendance,
      };
    });
  }, [student]);

  const totalSubjectScore = useMemo(() => {
    return (student?.subjects || []).reduce((acc, sub) => acc + sub.currentScore, 0);
  }, [student]);

  const SUBJECT_COLORS: Record<string, string> = {
    "Mathematics": "#EF4444",         // Red
    "Maths": "#EF4444",               // Red
    "Physics": "#EAB308",             // Yellow
    "Chemistry": "#22C55E",           // Green
    "Computer Science": "#3B82F6",    // Blue
    "English Literature": "#EC4899",  // Pink
    "English": "#EC4899",             // Pink
  };

  const pieData = useMemo(() => {
    const subjects = student?.subjects || [];
    const total = totalSubjectScore > 0 ? totalSubjectScore : 1;
    return subjects.map((sub, idx) => {
      const contribution = Number(((sub.currentScore / total) * 100).toFixed(1));
      const color =
        SUBJECT_COLORS[sub.name] ||
        ["#EF4444", "#EAB308", "#22C55E", "#3B82F6", "#EC4899"][idx % 5];

      return {
        subject: sub.name,
        currentScore: sub.currentScore,
        predictedScore: sub.predictedScore,
        contribution,
        fill: color,
      };
    });
  }, [student, totalSubjectScore]);

  const kaggleFactorData = [
    { factor: "Attendance", value: student.attendance, max: 100, unit: "%" },
    { factor: "Weekly Study", value: student.hoursStudied * 10, max: 100, unit: "h (scale)" },
    { factor: "Sleep Quality", value: student.sleepHours * 10, max: 100, unit: "h (scale)" },
    { factor: "Prev Score", value: student.previousScores, max: 100, unit: "%" },
  ];

  return (
    <div className="min-h-screen bg-[#F7F8FC] text-[#1F2937] dark:bg-slate-950 dark:text-slate-100 py-6 px-4 sm:px-6 lg:px-8 space-y-7 transition-colors relative z-10 font-sans">
      {/* Top Greeting Section matching Reference Image */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-6 bg-white dark:bg-slate-900 p-6 sm:p-7 rounded-[28px] border border-[#ECECEC] dark:border-slate-800 shadow-[0_10px_30px_-5px_rgba(37,99,235,0.07)] transition-all">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <img
              src={student.avatar}
              alt={student.name}
              className="w-16 h-16 sm:w-18 sm:h-18 rounded-full object-cover ring-4 ring-[#EFF6FF] dark:ring-blue-950 shadow-sm"
            />
            <span className="absolute bottom-0 right-0 w-4 h-4 rounded-full bg-emerald-400 ring-2 ring-white dark:ring-slate-900" />
          </div>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <span className="text-xs font-semibold text-[#6B7280] dark:text-slate-400">
                Hi, {student.name}
              </span>
              <span className="text-[11px] px-3 py-0.5 rounded-full font-bold bg-[#EFF6FF] text-[#2563EB] dark:bg-blue-950 dark:text-blue-300">
                {student.grade}
              </span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-[#1F2937] dark:text-white tracking-tight">
              Ready to study Today?
            </h1>
          </div>
        </div>

        {/* Student Switcher & Regional Language & ID Pill */}
        <div className="flex flex-wrap items-center gap-3">
          <RegionalLanguageSelector />

          <div className="flex items-center space-x-2 px-4 py-2 rounded-full bg-[#F7F8FC] dark:bg-slate-800 border border-[#ECECEC] dark:border-slate-700 text-xs text-[#6B7280] dark:text-slate-300 font-medium">
            <UserCheck className="w-4 h-4 text-[#2563EB]" />
            <span>Kaggle ID: <strong className="text-[#1F2937] dark:text-white font-bold">{student.studentId}</strong></span>
          </div>

          <button
            onClick={() => onOpenAiTutor && onOpenAiTutor("Explain my exam score prediction and weakness areas.")}
            className="px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1d4ed8] text-white text-xs font-bold shadow-md shadow-blue-500/20 transition-all flex items-center space-x-2 cursor-pointer"
          >
            <AIBotLogo className="w-5 h-5 border border-white/40" />
            <span>AI Study Assistant</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto space-y-7">
        {/* Quick Stats Grid matching Reference Image Style */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {/* Card 1: Study Time */}
          <div className="p-6 rounded-[28px] bg-gradient-to-br from-[#0a122e] via-[#0d1738] to-[#111f4d] border border-blue-500/30 text-white shadow-xl shadow-blue-950/50 hover:shadow-2xl hover:shadow-blue-500/20 transition-all hover:-translate-y-1 relative overflow-hidden flex flex-col justify-between space-y-4 group min-h-[190px]">
            <div className="flex items-center justify-between relative z-10">
              <div className="w-10 h-10 rounded-2xl bg-blue-600/30 border border-blue-400/40 text-blue-300 flex items-center justify-center font-bold backdrop-blur-md">
                <Clock className="w-5 h-5 text-blue-400" />
              </div>
              <div className="flex items-center space-x-1.5 text-xs font-bold text-blue-300">
                <span>Study Time</span>
                <span className="w-2 h-2 rounded-full bg-blue-400 animate-pulse" />
              </div>
            </div>

            <div className="space-y-2 relative z-10 w-full">
              <div>
                <div className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                  {student.hoursStudied}h {Math.round(student.hoursStudied * 12 % 60)}m
                </div>
                <p className="text-[11px] font-medium text-slate-400">
                  This Week
                </p>
              </div>

              {/* Progress bar */}
              <div className="space-y-1 pt-1">
                <div className="w-full h-2 rounded-full bg-slate-900/80 border border-blue-900/50 overflow-hidden flex items-center p-0.5">
                  <div className="h-full bg-gradient-to-r from-blue-600 to-cyan-400 rounded-full shadow-sm" style={{ width: '81%' }} />
                </div>
                <p className="text-[10px] text-slate-400 font-semibold">
                  Target: <strong className="text-blue-300 font-bold">{student.hoursStudied + 2}h weekly</strong>
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Tasks Completed */}
          <div className="p-6 rounded-[28px] bg-gradient-to-br from-[#061e16] via-[#09291e] to-[#0d3829] border border-emerald-500/30 text-white shadow-xl shadow-emerald-950/50 hover:shadow-2xl hover:shadow-emerald-500/20 transition-all hover:-translate-y-1 relative overflow-hidden flex flex-col justify-between space-y-4 group min-h-[190px]">
            <div className="flex items-center justify-between relative z-10">
              <div className="w-10 h-10 rounded-2xl bg-emerald-600/30 border border-emerald-400/40 text-emerald-300 flex items-center justify-center font-bold backdrop-blur-md">
                <CheckCircle2 className="w-5 h-5 text-emerald-400" />
              </div>
              <div className="flex items-center space-x-1.5 text-xs font-bold text-emerald-300">
                <span>Completed Tasks</span>
                <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              </div>
            </div>

            <div className="space-y-3 relative z-10 w-full">
              <div>
                <div className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                  {(assignments || []).filter((a) => a.status === "Submitted" || a.status === "Graded").length} Tasks
                </div>
                <p className="text-[11px] font-medium text-slate-400">
                  Completed Today
                </p>
              </div>

              {/* Task Badge Pill */}
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-emerald-950/90 border border-emerald-500/40 text-emerald-300 text-[11px] font-bold">
                <CheckSquare className="w-3.5 h-3.5 text-emerald-400" />
                <span>{(assignments || []).length} total assignments</span>
              </div>
            </div>
          </div>

          {/* Card 3: Streak */}
          <div className="p-6 rounded-[28px] bg-gradient-to-br from-[#241306] via-[#2d1808] to-[#3d200a] border border-amber-500/30 text-white shadow-xl shadow-amber-950/50 hover:shadow-2xl hover:shadow-amber-500/20 transition-all hover:-translate-y-1 relative overflow-hidden flex flex-col justify-between space-y-4 group min-h-[190px]">
            <div className="flex items-center justify-between relative z-10">
              <div className="w-10 h-10 rounded-2xl bg-amber-600/30 border border-amber-400/40 text-amber-300 flex items-center justify-center font-bold backdrop-blur-md">
                <Flame className="w-5 h-5 text-amber-400" />
              </div>
              <div className="flex items-center space-x-1 text-xs font-bold text-amber-300">
                <span>Streak 🔥</span>
              </div>
            </div>

            <div className="space-y-2 relative z-10 w-full">
              <div>
                <div className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                  {student.streakDays} Days
                </div>
                <p className="text-[11px] font-medium text-amber-200/80">
                  Keep it up! You're doing great.
                </p>
              </div>

              {/* Week streak day icons */}
              <div className="flex items-center space-x-1 pt-0.5">
                {['M', 'T', 'W', 'T', 'F', 'S', 'S'].map((day, dIdx) => (
                  <div
                    key={dIdx}
                    className={`w-5 h-5 rounded-full flex items-center justify-center font-black text-[9px] ${
                      dIdx < 6
                        ? 'bg-amber-500 text-slate-950 shadow-xs'
                        : 'bg-amber-950/80 border border-amber-500/40 text-amber-400'
                    }`}
                  >
                    {dIdx < 6 ? '✓' : day}
                  </div>
                ))}
              </div>

              {/* XP Pill */}
              <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-950/90 border border-amber-500/40 text-amber-300 text-[11px] font-bold">
                <span>⭐ {student.xpPoints + xpBonus} Total XP</span>
              </div>
            </div>
          </div>

          {/* Card 4: Predicted Score */}
          <div className="p-6 rounded-[28px] bg-gradient-to-br from-[#120a28] via-[#1a0e3b] to-[#251254] border border-purple-500/30 text-white shadow-xl shadow-purple-950/50 hover:shadow-2xl hover:shadow-purple-500/20 transition-all hover:-translate-y-1 relative overflow-hidden flex flex-col justify-between space-y-4 group min-h-[190px]">
            <div className="flex items-center justify-between relative z-10">
              <div className="w-10 h-10 rounded-2xl bg-purple-600/30 border border-purple-400/40 text-purple-300 flex items-center justify-center font-bold backdrop-blur-md">
                <TrendingUp className="w-5 h-5 text-purple-400" />
              </div>
              <div className="flex items-center space-x-1.5 text-xs font-bold text-purple-300">
                <span>Predicted Score</span>
                <span className="w-2 h-2 rounded-full bg-purple-400 animate-pulse" />
              </div>
            </div>

            <div className="space-y-2 relative z-10 w-full">
              <div>
                <div className="text-2xl sm:text-3xl font-black tracking-tight text-white">
                  {student.predictedFinalScore}%
                </div>
                <p className="text-[11px] font-medium text-slate-300">
                  Current Score: <strong className="text-purple-300 font-bold">{student.overallScore}%</strong>
                </p>
              </div>

              {/* Progress pill */}
              <div className="p-2 rounded-xl bg-purple-950/90 border border-purple-500/40 text-purple-200 text-[10px] font-medium leading-tight">
                <div className="flex items-center space-x-1 font-bold text-purple-300">
                  <ArrowUpRight className="w-3 h-3 text-purple-400 shrink-0" />
                  <span>Great Progress!</span>
                </div>
                <p className="text-[9px] text-slate-400 mt-0.5">You're on track to achieve your goal.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Practicals Virtual STEM Lab Launch Banner */}
        <div className="p-7 sm:p-8 rounded-[28px] bg-gradient-to-r from-[#0a071d] via-[#140e34] to-[#1d1145] text-white border border-indigo-500/30 shadow-2xl shadow-indigo-950/60 relative overflow-hidden flex flex-col md:flex-row items-start md:items-center justify-between gap-6 min-h-[220px]">
          {/* Background 3D Science Lab Graphic on the right with soft fade mask */}
          <div className="absolute right-0 top-0 bottom-0 w-full md:w-3/5 pointer-events-none overflow-hidden opacity-90">
            <img
              src={virtualStemLabBanner}
              alt="Virtual Science Lab"
              className="w-full h-full object-cover object-right"
              referrerPolicy="no-referrer"
            />
            {/* Dark overlay gradients for seamless blending on left and bottom */}
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a071d] via-[#0a071d]/85 to-transparent w-full md:w-2/3" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0a071d]/60 via-transparent to-transparent" />
          </div>

          {/* Content Left */}
          <div className="space-y-4 relative z-10 max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full bg-[#5b3ebf]/40 text-[#c084fc] border border-[#a855f7]/40 backdrop-blur-md">
                VIRTUAL STEM
              </span>
              <span className="text-[10px] font-black tracking-widest uppercase px-3 py-1 rounded-full bg-[#0d5c63]/40 text-[#2dd4bf] border border-[#14b8a6]/40 backdrop-blur-md">
                PRACTICAL LEARNING
              </span>
            </div>

            <h3 className="text-2xl sm:text-3xl font-black tracking-tight text-white leading-tight">
              Practicals Virtual Lab <br className="hidden sm:inline" />
              <span className="bg-gradient-to-r from-white via-indigo-100 to-blue-300 bg-clip-text text-transparent">
                & Interactive Games
              </span>
            </h3>

            <p className="text-xs text-slate-300/90 leading-relaxed font-normal">
              Explore 12+ hands-on practical games! Alter $PV = nRT$ gas parameters, launch projectiles, perform acid-base titrations, balance chemical equations, build circuits, and test metal flame spectra.
            </p>

            <button
              onClick={() => setCurrentView("practicals")}
              className="mt-1 px-6 py-3 rounded-2xl bg-gradient-to-r from-[#6366f1] to-[#4f46e5] hover:from-[#4f46e5] hover:to-[#4338ca] text-white font-extrabold text-xs shadow-lg shadow-indigo-500/30 border border-indigo-400/30 transition-all hover:scale-105 inline-flex items-center space-x-2 cursor-pointer"
            >
              <FlaskConical className="w-4 h-4 text-white" />
              <span>Enter Practicals Lab</span>
              <ChevronRight className="w-4 h-4 text-white" />
            </button>
          </div>
        </div>

        {/* PIXO Chat Card */}
        <div className="p-6 sm:p-7 rounded-[28px] bg-[#EFF6FF] dark:bg-blue-950/50 border border-[#2563EB]/20 shadow-[0_10px_30px_-5px_rgba(37,99,235,0.08)] space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 rounded-full bg-slate-900 text-white flex items-center justify-center shadow-md border-2 border-[#2563EB]/40 overflow-hidden shrink-0">
                <AIBotLogo className="w-full h-full object-cover" />
              </div>
              <h3 className="text-lg font-extrabold text-[#1F2937] dark:text-white tracking-tight">
                PIXO Chat
              </h3>
            </div>
            <span className="text-xs font-bold text-[#2563EB] bg-white/80 dark:bg-blue-900/80 px-3 py-1 rounded-full border border-[#2563EB]/20">
              AI Powered
            </span>
          </div>
          <p className="text-xs sm:text-sm text-[#6B7280] dark:text-slate-300 leading-relaxed">
            "You are most productive between 10 AM and 12 PM. Schedule difficult sub-topics like calculus or physics drills during this period for up to 30% higher memory retention."
          </p>
          <div className="pt-2 flex items-center space-x-3">
            <button
              onClick={() => onOpenAiTutor && onOpenAiTutor("Give me a personalized study plan for today.")}
              className="px-5 py-2.5 rounded-full bg-[#2563EB] hover:bg-[#1d4ed8] text-white font-bold text-xs shadow-md transition flex items-center space-x-2 cursor-pointer"
            >
              <span>Chat with PIXO AI</span>
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Quick Actions Grid */}
        <div className="space-y-4">
          <h2 className="text-lg font-extrabold text-[#1F2937] dark:text-white">
            Quick Actions
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {/* Quick Action: Study Plan */}
            <div
              onClick={() => setCurrentView("study-planner")}
              className="p-6 rounded-[28px] bg-white dark:bg-slate-900 border border-[#ECECEC] dark:border-slate-800 shadow-[0_10px_30px_-5px_rgba(37,99,235,0.07)] hover:shadow-[0_18px_36px_-6px_rgba(37,99,235,0.12)] hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between space-y-4 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#BEEFD8] text-[#10B981] flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                <Calendar className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#1F2937] dark:text-white group-hover:text-[#2563EB] transition-colors">
                  Study Plan
                </h3>
                <p className="text-xs text-[#6B7280] dark:text-slate-400 mt-1 leading-relaxed">
                  Customized timetable auto-generated for your syllabus
                </p>
              </div>
            </div>

            {/* Quick Action 3: Portions & Syllabus */}
            <div
              onClick={() => setSelectedSubjectModal(student.subjects[0])}
              className="p-6 rounded-[28px] bg-white dark:bg-slate-900 border border-[#ECECEC] dark:border-slate-800 shadow-[0_10px_30px_-5px_rgba(37,99,235,0.07)] hover:shadow-[0_18px_36px_-6px_rgba(37,99,235,0.12)] hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between space-y-4 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-[#FFE7C7] text-[#F59E0B] flex items-center justify-center font-bold group-hover:scale-105 transition-transform">
                <BookOpen className="w-6 h-6" />
              </div>
              <div>
                <h3 className="text-sm font-bold text-[#1F2937] dark:text-white group-hover:text-[#2563EB] transition-colors">
                  Portions & Syllabus
                </h3>
                <p className="text-xs text-[#6B7280] dark:text-slate-400 mt-1 leading-relaxed">
                  View completed topics & weak sub-topic breakdown
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Recorded Session Box - Class 12 Old Class Video Archive & Demo Learning Player */}
        <div className="p-6 sm:p-8 rounded-[28px] bg-white dark:bg-slate-900 border border-[#ECECEC] dark:border-slate-800 shadow-[0_10px_30px_-5px_rgba(37,99,235,0.07)] space-y-6">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-blue-50 dark:bg-blue-950/70 text-[#2563EB] border border-blue-200/60 dark:border-blue-800/60 flex items-center justify-center shrink-0 shadow-xs">
                <Video className="w-6 h-6 text-[#2563EB]" />
              </div>
              <div>
                <div className="flex items-center gap-2.5 flex-wrap">
                  <h2 className="text-lg sm:text-xl font-extrabold text-[#1F2937] dark:text-white tracking-tight">
                    Recorded Session
                  </h2>
                  <span className="text-[11px] font-bold text-[#2563EB] bg-blue-50 dark:bg-blue-950/80 dark:text-blue-300 px-2.5 py-0.5 rounded-md border border-blue-200/70 dark:border-blue-800">
                    Class 12 Archive
                  </span>
                </div>
                <p className="text-xs text-[#6B7280] dark:text-slate-400 mt-0.5">
                  Rewatch previous Class 12 live lecture recordings, board exam derivations, and worked examples
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start sm:self-auto">
              <button
                onClick={() =>
                  onOpenAiTutor &&
                  onOpenAiTutor(activeRecording.aiPrompt)
                }
                className="px-4 py-2 rounded-xl bg-[#EFF6FF] hover:bg-blue-100/80 dark:bg-blue-950/70 dark:hover:bg-blue-900/70 text-[#2563EB] dark:text-blue-300 border border-blue-200/80 dark:border-blue-800/70 text-xs font-bold transition flex items-center gap-2 cursor-pointer"
              >
                <AIBotLogo className="w-4 h-4 rounded-full" />
                <span>Ask PIXO About This Lecture</span>
              </button>
            </div>
          </div>

          {/* Main Grid: Interactive Class 12 Demo Video Player (Left 7 cols) + Archived Sessions Playlist (Right 5 cols) */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Column: Interactive Class 12 Digital Chalkboard Video Player */}
            <div className="lg:col-span-7 space-y-4">
              <div className="rounded-2xl overflow-hidden bg-[#060B19] border border-slate-800 shadow-xl relative group">
                {/* Top Video Overlay Bar */}
                <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-b from-slate-950/90 to-transparent border-b border-white/10">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2 h-2 rounded-full bg-rose-500 animate-pulse shrink-0" />
                    <span className="text-[11px] font-bold text-slate-200 truncate">
                      {activeRecording.subject} • {activeRecording.chapter}
                    </span>
                  </div>
                  <span className="text-[10px] font-bold text-cyan-300 bg-cyan-950/80 border border-cyan-500/30 px-2.5 py-0.5 rounded-md shrink-0">
                    {activeRecording.boardTag}
                  </span>
                </div>

                {/* Interactive Digital Blackboard Stage (Simulated Class 12 Lecture Video Canvas) */}
                <div
                  onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                  className="relative min-h-[290px] sm:min-h-[320px] p-5 sm:p-7 flex flex-col justify-between cursor-pointer select-none bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-[#0F2042] via-[#081226] to-[#050A14]"
                >
                  {/* Subtle Coordinate Grid Background */}
                  <div
                    className="absolute inset-0 opacity-15 pointer-events-none"
                    style={{
                      backgroundImage:
                        "linear-gradient(to right, #38bdf8 1px, transparent 1px), linear-gradient(to bottom, #38bdf8 1px, transparent 1px)",
                      backgroundSize: "32px 32px",
                    }}
                  />

                  {/* Lecture Chalkboard Header & Formula Highlight */}
                  <div className="relative z-10 space-y-4">
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-extrabold uppercase tracking-wider text-amber-300 flex items-center gap-1.5">
                        <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                        <span>{activeRecording.formulaTitle}</span>
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400">
                        {activeRecording.instructor}
                      </span>
                    </div>

                    {/* Highlighted Board Equation Box */}
                    <div className="p-3.5 sm:p-4 rounded-xl bg-slate-950/85 border border-cyan-400/30 shadow-[0_0_25px_rgba(56,189,248,0.12)]">
                      <div className="text-xs sm:text-base font-mono font-extrabold text-cyan-300 tracking-wide text-center">
                        {activeRecording.formulaMain}
                      </div>
                    </div>

                    {/* Step-by-Step Worked Board Derivation */}
                    <div className="space-y-2 pt-1">
                      {activeRecording.formulaSteps.map((step, sIdx) => {
                        const isHighlightedStep =
                          isVideoPlaying &&
                          Math.floor(videoCurrentSec / 4) % activeRecording.formulaSteps.length === sIdx;
                        return (
                          <div
                            key={sIdx}
                            className={`p-2.5 rounded-lg border text-xs font-mono transition-all ${
                              isHighlightedStep
                                ? "bg-blue-950/80 border-cyan-400/60 text-white shadow-sm"
                                : "bg-slate-900/65 border-white/10 text-slate-300"
                            }`}
                          >
                            {step}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Center Play Button Overlay when paused */}
                  {!isVideoPlaying && (
                    <div className="absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] flex items-center justify-center z-20 transition-opacity">
                      <div className="w-16 h-16 rounded-full bg-[#2563EB] hover:bg-blue-500 text-white flex items-center justify-center shadow-[0_0_30px_rgba(37,99,235,0.7)] border-2 border-white/80 transition-transform hover:scale-110">
                        <Play className="w-7 h-7 fill-white ml-0.5" />
                      </div>
                    </div>
                  )}

                  {/* Bottom Live Teacher PIP Badge & Status */}
                  <div className="relative z-10 pt-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2.5 bg-slate-950/80 border border-white/15 px-3 py-1.5 rounded-xl">
                      <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-blue-500 to-indigo-600 text-white font-black text-xs flex items-center justify-center">
                        12
                      </div>
                      <div>
                        <div className="text-[11px] font-bold text-white leading-tight">
                          {activeRecording.title}
                        </div>
                        <div className="text-[10px] text-slate-400">
                          {isVideoPlaying ? "Playing recorded classroom stream..." : "Click anywhere on board to play lecture"}
                        </div>
                      </div>
                    </div>

                    <span className="text-[11px] font-mono font-bold text-emerald-400 bg-emerald-950/80 border border-emerald-500/30 px-2.5 py-1 rounded-lg shrink-0">
                      1080p HD
                    </span>
                  </div>
                </div>

                {/* Video Player Timeline & Transport Controls */}
                <div className="bg-[#040812] px-4 py-3 border-t border-white/10 space-y-2.5">
                  {/* Interactive Scrubber Bar */}
                  <div
                    onClick={(e) => {
                      const rect = e.currentTarget.getBoundingClientRect();
                      const clickRatio = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
                      setVideoCurrentSec(Math.round(clickRatio * activeRecording.totalSeconds));
                    }}
                    className="w-full h-2 rounded-full bg-slate-800 cursor-pointer relative overflow-hidden group/bar"
                  >
                    <div
                      className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full transition-all"
                      style={{
                        width: `${Math.min(100, Math.round((videoCurrentSec / activeRecording.totalSeconds) * 100))}%`,
                      }}
                    />
                  </div>

                  {/* Controls Row */}
                  <div className="flex items-center justify-between text-xs text-slate-300">
                    <div className="flex items-center space-x-3">
                      <button
                        onClick={() => setIsVideoPlaying(!isVideoPlaying)}
                        className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition cursor-pointer"
                        title={isVideoPlaying ? "Pause" : "Play"}
                      >
                        {isVideoPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4 fill-white" />}
                      </button>
                      <button
                        onClick={() => setVideoCurrentSec(0)}
                        className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
                        title="Restart Lecture"
                      >
                        <RotateCcw className="w-3.5 h-3.5" />
                      </button>
                      <button
                        onClick={() => setIsVideoMuted(!isVideoMuted)}
                        className="p-1.5 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition cursor-pointer"
                        title={isVideoMuted ? "Unmute" : "Mute"}
                      >
                        {isVideoMuted ? <VolumeX className="w-4 h-4 text-rose-400" /> : <Volume2 className="w-4 h-4" />}
                      </button>
                      <span className="font-mono text-[11px] text-slate-300">
                        {formatVideoTime(videoCurrentSec)} / {activeRecording.duration}
                      </span>
                    </div>

                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() =>
                          setPlaybackSpeed((prev) => (prev === 1 ? 1.25 : prev === 1.25 ? 1.5 : prev === 1.5 ? 2 : 1))
                        }
                        className="px-2 py-1 rounded-md bg-white/10 hover:bg-white/15 text-[11px] font-bold text-cyan-300 transition cursor-pointer"
                        title="Change Playback Speed"
                      >
                        {playbackSpeed}x Speed
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Chapter Timestamp Jump Buttons & Board Key Takeaways */}
              <div className="p-4 rounded-2xl bg-[#F7F8FC] dark:bg-slate-800/60 border border-[#ECECEC] dark:border-slate-700/70 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold text-[#1F2937] dark:text-white">
                    Jump to Class 12 Topic Timestamps:
                  </span>
                  <span className="text-[11px] font-semibold text-[#6B7280] dark:text-slate-400">
                    {activeRecording.recordedDate}
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {activeRecording.timestamps.map((ts, idx) => (
                    <button
                      key={idx}
                      onClick={() => {
                        setVideoCurrentSec(ts.sec);
                        setIsVideoPlaying(true);
                      }}
                      className={`px-3 py-1.5 rounded-xl text-[11px] font-bold border transition cursor-pointer flex items-center gap-1.5 ${
                        Math.abs(videoCurrentSec - ts.sec) < 300
                          ? "bg-[#2563EB] text-white border-[#2563EB] shadow-xs"
                          : "bg-white dark:bg-slate-900 text-slate-700 dark:text-slate-300 border-slate-200 dark:border-slate-700 hover:border-blue-400"
                      }`}
                    >
                      <Play className="w-3 h-3 fill-current" />
                      <span>{ts.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: Old Class Recordings Playlist */}
            <div className="lg:col-span-5 space-y-3">
              <div className="flex items-center justify-between px-1">
                <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#6B7280] dark:text-slate-400">
                  Previous Class 12 Recordings ({recordedSessions.length})
                </h3>
                <span className="text-[11px] font-bold text-emerald-600 dark:text-emerald-400">
                  All Lectures Available
                </span>
              </div>

              <div className="space-y-2.5">
                {recordedSessions.map((session, idx) => {
                  const isSelected = idx === activeRecordingIndex;
                  return (
                    <div
                      key={session.id}
                      onClick={() => {
                        setActiveRecordingIndex(idx);
                        setVideoCurrentSec(session.timestamps[1]?.sec || 120);
                        setIsVideoPlaying(true);
                      }}
                      className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3.5 ${
                        isSelected
                          ? "bg-[#EFF6FF] dark:bg-blue-950/60 border-[#2563EB] shadow-sm"
                          : "bg-[#F7F8FC] dark:bg-slate-800/50 border-[#ECECEC] dark:border-slate-800 hover:bg-slate-100/80 dark:hover:bg-slate-800"
                      }`}
                    >
                      {/* Thumbnail Mini Box */}
                      <div
                        className="w-16 h-14 rounded-xl flex flex-col items-center justify-center text-white shrink-0 relative overflow-hidden shadow-xs"
                        style={{ backgroundColor: session.accentColor }}
                      >
                        <Play className="w-4 h-4 fill-white mb-0.5" />
                        <span className="text-[9px] font-mono font-bold bg-black/40 px-1.5 py-0.2 rounded">
                          {session.duration}
                        </span>
                      </div>

                      {/* Details */}
                      <div className="min-w-0 flex-1 space-y-1">
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-[10px] font-extrabold uppercase tracking-wide text-[#2563EB] dark:text-blue-400 truncate">
                            {session.subject}
                          </span>
                          {isSelected && (
                            <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 shrink-0">
                              ● Watching
                            </span>
                          )}
                        </div>
                        <h4 className="text-xs font-bold text-[#1F2937] dark:text-white line-clamp-1">
                          {session.title}
                        </h4>
                        <div className="flex items-center justify-between text-[11px] text-[#6B7280] dark:text-slate-400">
                          <span className="truncate">{session.instructor.split("(")[0]}</span>
                          <span className="shrink-0">{session.views}</span>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Key Exam Notes Box for Selected Recording */}
              <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/25 border border-amber-200/80 dark:border-amber-900/50 space-y-2">
                <div className="text-xs font-extrabold text-amber-900 dark:text-amber-300 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
                  <span>Class 12 Board Exam Key Takeaways</span>
                </div>
                <ul className="space-y-1.5 text-[11px] text-amber-950/85 dark:text-slate-300 leading-relaxed list-disc list-inside">
                  {activeRecording.keyTakeaways.map((note, nIdx) => (
                    <li key={nIdx}>{note}</li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* Upcoming Sessions Card matching reference screenshot */}
        <div className="p-6 sm:p-7 rounded-[28px] bg-white dark:bg-slate-900 border border-[#ECECEC] dark:border-slate-800 shadow-[0_10px_30px_-5px_rgba(37,99,235,0.07)] space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-base font-bold text-[#1F2937] dark:text-white">
              Upcoming Sessions & Schedule
            </h3>
            <button
              onClick={() => setCurrentView("study-planner")}
              className="text-xs font-bold text-[#2563EB] hover:underline cursor-pointer"
            >
              View all
            </button>
          </div>

          <div className="space-y-3">
            {(assignments || []).slice(0, 3).map((item, idx) => (
              <div
                key={item.id}
                className="p-4 rounded-2xl bg-[#F7F8FC] dark:bg-slate-800/60 border border-[#ECECEC] dark:border-slate-700/60 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3"
              >
                <div className="flex items-center space-x-3">
                  <button
                    onClick={() => toggleAssignment(item.id)}
                    className="shrink-0 cursor-pointer"
                  >
                    {item.status === "Submitted" || item.status === "Graded" ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-500" />
                    ) : (
                      <div className="w-5 h-5 rounded-full border-2 border-slate-300 dark:border-slate-600" />
                    )}
                  </button>
                  <div>
                    <h4 className="text-xs font-bold text-[#1F2937] dark:text-white">
                      {item.title}
                    </h4>
                    <span className="text-[11px] text-[#6B7280] dark:text-slate-400">
                      {item.subject}
                    </span>
                  </div>
                </div>

                <div className="flex items-center space-x-2 text-xs font-bold">
                  <span className="px-3 py-1 rounded-full bg-[#EFF6FF] text-[#2563EB] dark:bg-blue-950 dark:text-blue-300">
                    {idx === 0 ? "10:00 AM (60 min)" : idx === 1 ? "2:00 PM (45 min)" : "5:30 PM (30 min)"}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Chart 1: Score Trajectory & AI Prediction Trend (Dark Futuristic Design matching reference screenshot) */}
          <div className="lg:col-span-7 p-6 sm:p-8 rounded-[28px] bg-[#070a1a] border border-indigo-500/25 shadow-2xl shadow-indigo-950/80 space-y-6">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3.5">
              <div className="w-11 h-11 rounded-2xl bg-[#12183b] border border-indigo-500/40 text-indigo-400 flex items-center justify-center font-bold shadow-md shadow-indigo-950/50 shrink-0">
                <TrendingUp className="w-5 h-5 text-indigo-300" />
              </div>
              <div>
                <h3 className="text-base sm:text-lg font-extrabold text-white tracking-tight">
                  Score Trajectory & AI Prediction Trend
                </h3>
                <p className="text-xs text-slate-400">
                  Historical scores vs predicted exam outcome based on Kaggle factors
                </p>
              </div>
            </div>

            <div className="shrink-0">
              <span className="px-3.5 py-1.5 rounded-full bg-[#121638] border border-indigo-500/40 text-indigo-300 text-xs font-bold inline-flex items-center space-x-1.5 shadow-sm">
                <Sparkles className="w-3.5 h-3.5 text-indigo-400" />
                <span>AI / ML Powered</span>
              </span>
            </div>
          </div>

          {/* Subheader Legend */}
          <div className="flex items-center space-x-6 text-xs font-bold pt-1">
            <div className="flex items-center space-x-2">
              <span className="w-4 h-0.5 bg-blue-500 rounded-full inline-block" />
              <span className="text-blue-400">Actual Score</span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="w-4 border-t-2 border-dashed border-purple-400 inline-block" />
              <span className="text-purple-300">AI Predicted Score</span>
            </div>
          </div>

          {/* Recharts Area + Line */}
          <div className="h-72 w-full pt-2">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={trendData} margin={{ top: 38, right: 25, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="scoreTrajectoryGradient" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#3b82f6" stopOpacity={0.5} />
                    <stop offset="60%" stopColor="#8b5cf6" stopOpacity={0.2} />
                    <stop offset="100%" stopColor="#070a1a" stopOpacity={0.0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" opacity={0.6} vertical={false} />
                <XAxis
                  dataKey="month"
                  stroke="#64748b"
                  fontSize={12}
                  tickLine={false}
                  axisLine={{ stroke: '#1e293b' }}
                />
                <YAxis
                  domain={[0, 100]}
                  ticks={[0, 25, 50, 75, 100]}
                  stroke="#64748b"
                  fontSize={12}
                  tickLine={false}
                  axisLine={{ stroke: '#1e293b' }}
                />
                <Tooltip content={<CustomAreaTooltip />} />

                {/* Dashed AI Prediction Baseline */}
                <Line
                  type="monotone"
                  dataKey="predicted"
                  stroke="#a855f7"
                  strokeWidth={2}
                  strokeDasharray="5 5"
                  dot={false}
                  activeDot={false}
                  name="AI Predicted Score"
                />

                {/* Solid Actual Score Area */}
                <Area
                  type="monotone"
                  dataKey="score"
                  stroke="#3b82f6"
                  strokeWidth={3}
                  fillOpacity={1}
                  fill="url(#scoreTrajectoryGradient)"
                  name="Actual Score"
                  dot={<RenderTrajectoryDot />}
                  activeDot={{ r: 8, fill: "#3b82f6", stroke: "#ffffff", strokeWidth: 2 }}
                />
              </AreaChart>
            </ResponsiveContainer>
          </div>

          {/* Bottom 3 Stat Cards Panel */}
          <div className="p-4 sm:p-5 rounded-2xl bg-[#0a0f2b] border border-indigo-500/20 grid grid-cols-1 md:grid-cols-3 gap-4 items-center">
            {/* Metric 1 */}
            <div className="flex items-center space-x-4 p-2">
              <div className="w-12 h-12 rounded-full bg-blue-600/20 border border-blue-500/40 text-blue-400 flex items-center justify-center font-bold shadow-[0_0_15px_rgba(59,130,246,0.2)] shrink-0">
                <TrendingUp className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-black text-white tracking-tight">+10%</div>
                <p className="text-xs text-slate-400 font-medium">Improvement vs last month</p>
              </div>
            </div>

            {/* Metric 2 */}
            <div className="flex items-center space-x-4 p-2 md:border-l md:border-indigo-900/40 md:pl-6">
              <div className="w-12 h-12 rounded-full bg-purple-600/20 border border-purple-500/40 text-purple-300 flex items-center justify-center font-bold shadow-[0_0_15px_rgba(168,85,247,0.2)] shrink-0">
                <Target className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-black text-purple-300 tracking-tight">{student?.predictedFinalScore || 98}%</div>
                <p className="text-xs text-slate-400 font-medium flex items-center space-x-1">
                  <span>AI Predicted Score</span>
                  <Info className="w-3.5 h-3.5 text-slate-400" />
                </p>
              </div>
            </div>

            {/* Metric 3 */}
            <div className="flex items-center space-x-4 p-2 md:border-l md:border-indigo-900/40 md:pl-6">
              <div className="w-12 h-12 rounded-full bg-teal-600/20 border border-teal-500/40 text-teal-400 flex items-center justify-center font-bold shadow-[0_0_15px_rgba(20,184,166,0.2)] shrink-0">
                <BarChart3 className="w-6 h-6" />
              </div>
              <div>
                <div className="text-2xl font-black text-teal-400 tracking-tight">Excellent</div>
                <p className="text-xs text-slate-400 font-medium flex items-center space-x-1">
                  <span>Performance Trend</span>
                  <Info className="w-3.5 h-3.5 text-slate-400" />
                </p>
              </div>
            </div>
          </div>
        </div>

          {/* Chart 2: Subject Performance Pie Chart */}
          <div className="lg:col-span-5 p-6 rounded-[28px] bg-white dark:bg-slate-900 border border-[#ECECEC] dark:border-slate-800 shadow-[0_10px_30px_-5px_rgba(37,99,235,0.07)] space-y-4 flex flex-col justify-between">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-[#1F2937] dark:text-white">
                  Subject Mastery Comparison
                </h3>
                <p className="text-xs text-[#6B7280] dark:text-slate-400">
                  Current vs AI Predicted Score by Subject
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 h-64 w-full">
              <div className="h-full w-full sm:w-1/2 min-h-[180px]">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={pieData}
                      dataKey="currentScore"
                      nameKey="subject"
                      cx="50%"
                      cy="50%"
                      innerRadius={45}
                      outerRadius={75}
                      paddingAngle={3}
                      cornerRadius={6}
                      isAnimationActive={true}
                      animationDuration={800}
                      animationEasing="ease-out"
                    >
                      {pieData.map((entry, index) => (
                        <Cell
                          key={`cell-${index}`}
                          fill={entry.fill}
                          stroke="rgba(255,255,255,0.2)"
                          strokeWidth={1.5}
                          className="hover:opacity-90 hover:scale-105 transition-all duration-300 origin-center cursor-pointer"
                        />
                      ))}
                    </Pie>
                    <Tooltip content={<CustomPieTooltip />} />
                  </PieChart>
                </ResponsiveContainer>
              </div>

              {/* Clean Legend beside/below chart */}
              <div className="w-full sm:w-1/2 space-y-2 overflow-y-auto max-h-56 pr-1">
                {pieData.map((item) => (
                  <div
                    key={item.subject}
                    className="flex items-center justify-between text-xs p-2 rounded-xl hover:bg-[#F7F8FC] dark:hover:bg-slate-800/60 transition-colors border border-transparent hover:border-[#ECECEC] dark:hover:border-slate-700/50"
                  >
                    <div className="flex items-center space-x-2 min-w-0">
                      <span
                        className="w-3 h-3 rounded-full shrink-0 shadow-xs"
                        style={{ backgroundColor: item.fill }}
                      />
                      <span className="shrink-0" style={{ color: item.fill }}>
                        {getSubjectIcon(item.subject, "w-3.5 h-3.5")}
                      </span>
                      <span className="font-semibold text-[#1F2937] dark:text-slate-200 truncate text-xs">
                        {item.subject}
                      </span>
                    </div>
                    <div className="flex items-center space-x-2 shrink-0 ml-1">
                      <span className="font-bold text-[#2563EB] dark:text-blue-400 text-xs">
                        {item.currentScore}%
                      </span>
                      <span className="text-[10px] text-[#6B7280] dark:text-slate-400 font-medium">
                        ({item.contribution}%)
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Portions & Syllabus Card matching User Reference Image */}
        <div className="p-6 sm:p-8 rounded-[32px] bg-[#FFFDF6] dark:bg-slate-900 border border-[#F5E6C8] dark:border-slate-800 shadow-[0_12px_36px_-6px_rgba(245,158,11,0.08)] relative overflow-hidden transition-all hover:shadow-[0_18px_40px_-6px_rgba(245,158,11,0.12)] space-y-6">
          {/* Spine ribbon bookmark accent on top-right */}
          <div className="absolute top-0 right-8 w-8 h-12 bg-amber-400 dark:bg-amber-500 rounded-b-lg shadow-md flex items-end justify-center pb-2 z-10">
            <div className="w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent border-t-[10px] border-t-[#FFFDF6] dark:border-t-slate-900 absolute bottom-0"></div>
          </div>

          {/* Header row with Badge & Book Icon */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6 pr-12">
            <div className="flex items-center space-x-5">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-amber-100 to-amber-200/80 dark:from-amber-950 dark:to-amber-900/60 border border-amber-300/50 dark:border-amber-700/50 flex items-center justify-center text-amber-600 dark:text-amber-400 shadow-inner shrink-0 relative">
                <BookOpen className="w-10 h-10 drop-shadow-xs" />
                <span className="absolute -top-1 -right-1 text-amber-500 text-sm">✨</span>
              </div>

              <div className="space-y-1.5">
                <div className="inline-flex items-center space-x-1.5 px-3 py-1 rounded-full bg-amber-100/90 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-800 text-amber-800 dark:text-amber-300 text-xs font-bold shadow-2xs">
                  <span>✨ Study Progress</span>
                </div>
                <h2 className="text-2xl sm:text-3xl font-serif font-bold text-slate-900 dark:text-white tracking-tight">
                  Portions & Syllabus
                </h2>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-400 font-medium">
                  View completed topics and weak sub-topic breakdown.
                </p>
              </div>
            </div>
          </div>

          {/* Overall Progress pill bar */}
          <div className="p-4 rounded-2xl bg-amber-50/80 dark:bg-slate-800/80 border border-amber-200/60 dark:border-slate-700 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 shadow-2xs">
            <div className="flex items-center space-x-3.5 flex-1">
              <div className="w-10 h-10 rounded-xl bg-indigo-100 dark:bg-indigo-950/80 text-indigo-600 dark:text-indigo-400 flex items-center justify-center shrink-0">
                <BookOpen className="w-5 h-5" />
              </div>

              <div className="flex-1 space-y-1 min-w-0">
                <div className="flex items-center justify-between text-xs font-bold text-slate-800 dark:text-slate-200">
                  <span>Overall Progress</span>
                  <span className="text-indigo-600 dark:text-indigo-400 font-extrabold">68% Completed</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-slate-200/80 dark:bg-slate-700 overflow-hidden">
                  <div className="h-full rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 w-[68%] transition-all duration-500"></div>
                </div>
              </div>
            </div>

            <button
              onClick={() => setSelectedSubjectModal(student.subjects[0])}
              className="p-3 rounded-2xl bg-amber-200/80 hover:bg-amber-300 dark:bg-amber-800/80 dark:hover:bg-amber-700 text-amber-900 dark:text-amber-100 transition cursor-pointer flex items-center justify-center shrink-0 shadow-xs group"
              title="Open Portions & Syllabus detail"
            >
              <ArrowRight className="w-5 h-5 group-hover:translate-x-0.5 transition-transform" />
            </button>
          </div>

          {/* Metrics 3-Stat Bottom Row */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-1">
            <div
              onClick={() => setSelectedSubjectModal(student.subjects[0])}
              className="p-4 rounded-2xl bg-white/90 dark:bg-slate-800/90 border border-emerald-100 dark:border-emerald-900/50 flex items-center space-x-3 cursor-pointer hover:border-emerald-300 transition shadow-2xs"
            >
              <div className="w-10 h-10 rounded-xl bg-emerald-100 dark:bg-emerald-950/80 text-emerald-600 dark:text-emerald-400 flex items-center justify-center shrink-0 font-bold">
                <CheckCircle2 className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl font-extrabold text-emerald-600 dark:text-emerald-400 leading-none">42</div>
                <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mt-1">Topics Completed</div>
              </div>
            </div>

            <div
              onClick={() => setSelectedSubjectModal(student.subjects[0])}
              className="p-4 rounded-2xl bg-white/90 dark:bg-slate-800/90 border border-amber-100 dark:border-amber-900/50 flex items-center space-x-3 cursor-pointer hover:border-amber-300 transition shadow-2xs"
            >
              <div className="w-10 h-10 rounded-xl bg-amber-100 dark:bg-amber-950/80 text-amber-600 dark:text-amber-400 flex items-center justify-center shrink-0 font-bold">
                <ListOrdered className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl font-extrabold text-amber-600 dark:text-amber-400 leading-none">18</div>
                <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mt-1">In Progress</div>
              </div>
            </div>

            <div
              onClick={() => setSelectedSubjectModal(student.subjects[0])}
              className="p-4 rounded-2xl bg-white/90 dark:bg-slate-800/90 border border-rose-100 dark:border-rose-900/50 flex items-center space-x-3 cursor-pointer hover:border-rose-300 transition shadow-2xs"
            >
              <div className="w-10 h-10 rounded-xl bg-rose-100 dark:bg-rose-950/80 text-rose-600 dark:text-rose-400 flex items-center justify-center shrink-0 font-bold">
                <AlertTriangle className="w-5 h-5" />
              </div>
              <div>
                <div className="text-xl font-extrabold text-rose-600 dark:text-rose-400 leading-none">7</div>
                <div className="text-xs font-semibold text-slate-600 dark:text-slate-400 mt-1">Weak Areas</div>
              </div>
            </div>
          </div>

          {/* Subject selector quick buttons inside the card */}
          <div className="pt-2 border-t border-amber-200/50 dark:border-slate-800 flex flex-wrap items-center gap-2">
            <span className="text-xs font-bold text-slate-500 dark:text-slate-400 mr-1">Inspect Subject Syllabus:</span>
            {student.subjects.map((sub) => (
              <button
                key={sub.id}
                onClick={() => setSelectedSubjectModal(sub)}
                className="px-3 py-1.5 rounded-xl bg-white dark:bg-slate-800 border border-amber-200/80 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-amber-100 dark:hover:bg-slate-700 transition cursor-pointer flex items-center space-x-1.5 shadow-2xs"
              >
                <span>{sub.name}</span>
                <ChevronRight className="w-3.5 h-3.5 text-amber-600 dark:text-amber-400" />
              </button>
            ))}
          </div>
        </div>

        {/* AI Root Cause Weakness Detection & Subject Breakdown */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-lg font-extrabold text-[#1F2937] dark:text-white flex items-center space-x-2">
                <Unlink className="w-5 h-5 text-[#2563EB]" />
                <span>AI Weakness Detection & Diagnostic Analysis</span>
              </h2>
              <p className="text-xs text-[#6B7280] dark:text-slate-400">
                AI explains root causes behind lost marks instead of just showing raw scores
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {(student?.subjects || []).map((subject) => {
              const subjectColor = SUBJECT_COLORS[subject.name] || '#2563EB';
              return (
                <div
                  key={subject.id}
                  onClick={() => setSelectedSubjectModal(subject)}
                  className="p-6 rounded-[28px] bg-white dark:bg-slate-900 shadow-[0_10px_30px_-5px_rgba(0,0,0,0.05)] hover:shadow-[0_18px_36px_-6px_rgba(0,0,0,0.12)] hover:-translate-y-1 transition-all cursor-pointer flex flex-col justify-between space-y-4 group"
                  style={{ borderColor: subjectColor, borderWidth: '2px', borderStyle: 'solid' }}
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-2.5">
                        <div
                          className="p-1.5 rounded-xl flex items-center justify-center text-white shadow-xs shrink-0"
                          style={{ backgroundColor: subjectColor }}
                        >
                          {getSubjectIcon(subject.name, "w-4 h-4")}
                        </div>
                        <span className="font-bold text-sm text-[#1F2937] dark:text-white">
                          {subject.name}
                        </span>
                      </div>
                      <span
                        className="text-xs font-black px-3 py-1 rounded-full border"
                        style={{
                          backgroundColor: `${subjectColor}15`,
                          color: subjectColor,
                          borderColor: `${subjectColor}40`,
                        }}
                      >
                        {subject.currentScore}%
                      </span>
                    </div>

                    <div
                      className="p-3.5 rounded-2xl text-xs space-y-1 border"
                      style={{
                        backgroundColor: `${subjectColor}08`,
                        borderColor: `${subjectColor}25`,
                      }}
                    >
                      <div className="flex items-center space-x-1.5 font-bold" style={{ color: subjectColor }}>
                        <Target className="w-3.5 h-3.5" />
                        <span>AI Diagnostic:</span>
                      </div>
                      <p className="text-[#6B7280] dark:text-slate-300 text-[11px] leading-relaxed">
                        "{subject.weaknessDiagnostic || 'Targeted concept practice recommended.'}"
                      </p>
                    </div>

                  <div className="space-y-1 text-xs">
                    <div className="flex justify-between text-[#6B7280]">
                      <span>Weak Sub-topics:</span>
                      <span className="font-semibold text-rose-500">
                        {(subject.weakTopics || []).join(", ")}
                      </span>
                    </div>
                    <div className="flex justify-between text-[#6B7280]">
                      <span>Assignments:</span>
                      <span className="font-semibold text-[#1F2937] dark:text-slate-300">
                        {subject.assignmentsCompleted}/{subject.totalAssignments} completed
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#ECECEC] dark:border-slate-800 flex items-center justify-between text-[11px] font-bold text-[#2563EB] group-hover:underline">
                  <span className="flex items-center space-x-1">
                    <FileText className="w-3.5 h-3.5 text-[#2563EB]" />
                    <span>View Chapter Notes & Syllabus Portions</span>
                  </span>
                  <span className="px-2.5 py-0.5 rounded-full bg-blue-50 dark:bg-blue-950 text-[#2563EB] text-[10px] font-extrabold flex items-center space-x-0.5 border border-blue-200 dark:border-blue-900">
                    <span>Notes</span>
                    <ChevronRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
                  </span>
                </div>
              </div>
            );
          })}
          </div>
        </div>

        {/* Achievements & Badges Section matching reference screenshot */}
        <div className="p-6 sm:p-8 rounded-[28px] bg-[#070a1a] border border-indigo-500/25 shadow-2xl shadow-indigo-950/80 space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <span className="text-2xl">🏆</span>
              <h2 className="text-lg sm:text-xl font-extrabold text-white tracking-tight">
                Achievements & Badges
              </h2>
            </div>
            <button className="px-4 py-1.5 rounded-full bg-[#121833] border border-indigo-500/30 text-indigo-300 text-xs font-bold hover:bg-slate-800 transition flex items-center space-x-1 cursor-pointer">
              <span>View All</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {/* 1. 10-Day Study Streak */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#1a0f08] via-[#21120a] to-[#2b170c] border border-amber-500/40 shadow-lg shadow-amber-950/40 hover:border-amber-400/80 transition-all flex flex-col justify-between space-y-3 group relative overflow-hidden">
              <div className="flex items-center justify-end">
                <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-amber-950/90 border border-amber-500/50 text-amber-300 inline-flex items-center space-x-1">
                  <span>💎</span>
                  <span>Epic</span>
                </span>
              </div>

              <HexBadgeIcon colorScheme="orange" icon={Flame} />

              <div className="text-center space-y-1 z-10">
                <h3 className="text-sm font-extrabold text-white">10-Day Study Streak</h3>
                <p className="text-[11px] text-slate-300 leading-relaxed max-w-[90%] mx-auto">
                  Maintained consistent daily revision for <strong className="text-amber-300 font-bold">10</strong> consecutive days
                </p>
              </div>

              <div className="pt-2 z-10 space-y-1">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <div className="w-full h-2 rounded-full bg-slate-900 border border-amber-900/50 overflow-hidden mr-3">
                    <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full" style={{ width: "100%" }} />
                  </div>
                  <span className="text-amber-300 shrink-0">10/10</span>
                </div>
              </div>
            </div>

            {/* 2. Math Maestro */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#120a28] via-[#180d36] to-[#24104e] border border-purple-500/40 shadow-lg shadow-purple-950/40 hover:border-purple-400/80 transition-all flex flex-col justify-between space-y-3 group relative overflow-hidden">
              <div className="flex items-center justify-end">
                <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-purple-950/90 border border-purple-500/50 text-purple-300 inline-flex items-center space-x-1">
                  <span>★</span>
                  <span>Rare</span>
                </span>
              </div>

              <HexBadgeIcon colorScheme="purple" type="sigma" />

              <div className="text-center space-y-1 z-10">
                <h3 className="text-sm font-extrabold text-white">Math Maestro</h3>
                <p className="text-[11px] text-slate-300 leading-relaxed max-w-[90%] mx-auto">
                  Scored above <strong className="text-purple-300 font-bold">85%</strong> in 3 consecutive <strong className="text-white font-bold">Algebra</strong> quizzes
                </p>
              </div>

              <div className="pt-2 z-10 space-y-1">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <div className="w-full h-2 rounded-full bg-slate-900 border border-purple-900/50 overflow-hidden mr-3">
                    <div className="h-full bg-gradient-to-r from-purple-500 to-indigo-400 rounded-full" style={{ width: "100%" }} />
                  </div>
                  <span className="text-purple-300 shrink-0">3/3</span>
                </div>
              </div>
            </div>

            {/* 3. Homework Hero */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#0a122e] via-[#0e173b] to-[#121f52] border border-blue-500/40 shadow-lg shadow-blue-950/40 hover:border-blue-400/80 transition-all flex flex-col justify-between space-y-3 group relative overflow-hidden">
              <div className="flex items-center justify-end">
                <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-blue-950/90 border border-blue-500/50 text-blue-300 inline-flex items-center space-x-1">
                  <span>★</span>
                  <span>Rare</span>
                </span>
              </div>

              <HexBadgeIcon colorScheme="blue" icon={ClipboardCheck} />

              <div className="text-center space-y-1 z-10">
                <h3 className="text-sm font-extrabold text-white">Homework Hero</h3>
                <p className="text-[11px] text-slate-300 leading-relaxed max-w-[90%] mx-auto">
                  Completed <strong className="text-blue-300 font-bold">100%</strong> of assignments on time
                </p>
              </div>

              <div className="pt-2 z-10 space-y-1">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <div className="w-full h-2 rounded-full bg-slate-900 border border-blue-900/50 overflow-hidden mr-3">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 rounded-full" style={{ width: "100%" }} />
                  </div>
                  <span className="text-blue-300 shrink-0">100%</span>
                </div>
              </div>
            </div>

            {/* 4. AI Power Learner */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#061d24] via-[#08262f] to-[#0d3642] border border-cyan-500/40 shadow-lg shadow-cyan-950/40 hover:border-cyan-400/80 transition-all flex flex-col justify-between space-y-3 group relative overflow-hidden">
              <div className="flex items-center justify-end">
                <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-cyan-950/90 border border-cyan-500/50 text-cyan-300 inline-flex items-center space-x-1">
                  <span>★</span>
                  <span>Rare</span>
                </span>
              </div>

              <HexBadgeIcon colorScheme="cyan" />

              <div className="text-center space-y-1 z-10">
                <h3 className="text-sm font-extrabold text-white">AI Power Learner</h3>
                <p className="text-[11px] text-slate-300 leading-relaxed max-w-[90%] mx-auto">
                  Asked PIXO 20 concept questions and learned actively
                </p>
              </div>

              <div className="pt-2 z-10 space-y-1">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <div className="w-full h-2 rounded-full bg-slate-900 border border-cyan-900/50 overflow-hidden mr-3">
                    <div className="h-full bg-gradient-to-r from-cyan-500 to-teal-300 rounded-full" style={{ width: "100%" }} />
                  </div>
                  <span className="text-cyan-300 shrink-0">20/20</span>
                </div>
              </div>
            </div>

            {/* 5. Exam Ready */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#1f1708] via-[#281e09] to-[#382a0b] border border-amber-500/50 shadow-lg shadow-amber-950/40 hover:border-amber-400/80 transition-all flex flex-col justify-between space-y-3 group relative overflow-hidden">
              <div className="flex items-center justify-end">
                <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-amber-950/90 border border-amber-500/50 text-amber-300 inline-flex items-center space-x-1">
                  <span>💎</span>
                  <span>Epic</span>
                </span>
              </div>

              <HexBadgeIcon colorScheme="gold" icon={GraduationCap} />

              <div className="text-center space-y-1 z-10">
                <h3 className="text-sm font-extrabold text-white">Exam Ready</h3>
                <p className="text-[11px] text-slate-300 leading-relaxed max-w-[90%] mx-auto">
                  Generated and completed a 14-day exam preparation plan
                </p>
              </div>

              <div className="pt-2 z-10 space-y-1">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <div className="w-full h-2 rounded-full bg-slate-900 border border-amber-900/50 overflow-hidden mr-3">
                    <div className="h-full bg-gradient-to-r from-amber-500 to-yellow-400 rounded-full" style={{ width: "100%" }} />
                  </div>
                  <span className="text-amber-300 shrink-0">14/14</span>
                </div>
              </div>
            </div>

            {/* 6. Legend Learner (Locked) */}
            <div className="p-5 rounded-2xl bg-gradient-to-br from-[#0d111a] via-[#111622] to-[#161c2b] border border-slate-700/40 opacity-75 hover:opacity-90 transition-all flex flex-col justify-between space-y-3 group relative overflow-hidden">
              <div className="flex items-center justify-end">
                <span className="text-[10px] font-black px-2.5 py-0.5 rounded-full bg-slate-900/90 border border-slate-700 text-slate-400 inline-flex items-center space-x-1">
                  <Lock className="w-2.5 h-2.5" />
                  <span>Locked</span>
                </span>
              </div>

              <HexBadgeIcon colorScheme="slate" icon={Lock} />

              <div className="text-center space-y-1 z-10">
                <h3 className="text-sm font-extrabold text-slate-300">Legend Learner</h3>
                <p className="text-[11px] text-slate-400 leading-relaxed max-w-[90%] mx-auto">
                  Complete all subjects with <strong className="text-slate-300 font-bold">90%+</strong> average score
                </p>
              </div>

              <div className="pt-2 z-10 space-y-1">
                <div className="flex items-center justify-between text-[11px] font-bold">
                  <div className="w-full h-2 rounded-full bg-slate-900 border border-slate-800 overflow-hidden mr-3">
                    <div className="h-full bg-slate-700 rounded-full" style={{ width: "0%" }} />
                  </div>
                  <span className="text-slate-400 shrink-0">0/1</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Assignments & Homework Tracker - Clean, Bright Light Theme matching Reference Image 2 */}
        <div className="p-6 sm:p-8 rounded-[28px] bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 shadow-[0_10px_35px_-5px_rgba(0,0,0,0.05)] space-y-6 relative overflow-hidden">
          {/* Header Row */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-indigo-50 dark:bg-indigo-950/60 text-[#2563EB] flex items-center justify-center border border-indigo-100 dark:border-indigo-900/50 shadow-xs shrink-0">
                <ClipboardCheck className="w-6 h-6 text-[#2563EB]" />
              </div>
              <div>
                <h3 className="text-lg sm:text-xl font-black tracking-tight flex items-center space-x-1.5">
                  <span className="text-[#1F2937] dark:text-white">Assignments &</span>
                  <span className="text-[#2563EB]">Homework Tracker</span>
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400 font-medium mt-0.5">
                  Complete tasks on time to maintain your AI predicted score
                </p>
              </div>
            </div>

            {/* Top Right Callout Badge */}
            <div className="flex items-center space-x-2.5 bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/40 rounded-2xl p-2 sm:px-4 sm:py-2 shrink-0">
              <div className="w-9 h-9 rounded-xl bg-indigo-100 dark:bg-indigo-900/60 text-[#2563EB] flex items-center justify-center shrink-0">
                <Trophy className="w-5 h-5 text-[#2563EB]" />
              </div>
              <div className="text-left text-xs">
                <span className="font-bold block text-slate-800 dark:text-slate-200 leading-tight">Stay consistent,</span>
                <span className="text-slate-500 dark:text-slate-400 text-[11px]">achieve excellence!</span>
              </div>
              <Sparkles className="w-3.5 h-3.5 text-amber-400 animate-pulse ml-1 shrink-0" />
            </div>
          </div>

          {/* Upload Success Toast Banner */}
          {uploadToast && (
            <div className="p-4 rounded-2xl bg-emerald-500/15 border border-emerald-500/40 text-emerald-800 dark:text-emerald-200 text-xs font-bold flex items-center justify-between shadow-lg animate-fade-in">
              <div className="flex items-center space-x-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />
                <span>{uploadToast}</span>
              </div>
              <button onClick={() => setUploadToast(null)} className="text-emerald-700 dark:text-emerald-300 hover:opacity-80">
                <X className="w-4 h-4" />
              </button>
            </div>
          )}

          {/* Assignment Rows List */}
          <div className="space-y-4">
            {(assignments || []).map((ass) => {
              const isMath = ass.subject.toLowerCase().includes("math");
              const isPhysics = ass.subject.toLowerCase().includes("physic");
              const isCS = ass.subject.toLowerCase().includes("computer") || ass.subject.toLowerCase().includes("cs");

              // Determine sub-type label and icon
              let subTypeLabel = ass.aiHint ? `AI Hint: ${ass.aiHint}` : "Practice & Problem Solving";
              let subTypeIcon = <BookOpen className="w-3.5 h-3.5" />;

              if (isMath) {
                subTypeLabel = "Practice & Problem Solving";
                subTypeIcon = <BookOpen className="w-3.5 h-3.5" />;
              } else if (isPhysics) {
                subTypeLabel = "Lab Report";
                subTypeIcon = <FlaskConical className="w-3.5 h-3.5" />;
              } else if (isCS) {
                subTypeLabel = "Coding Assignment";
                subTypeIcon = <Laptop className="w-3.5 h-3.5" />;
              }

              // Styling variants based on subject
              const leftBorderColor = isMath
                ? "border-l-4 border-l-[#2563EB]"
                : isPhysics
                ? "border-l-4 border-l-purple-500"
                : "border-l-4 border-l-amber-500";

              const iconBg = isMath
                ? "bg-blue-50 dark:bg-blue-950/60 border-blue-100 dark:border-blue-900/50 text-[#2563EB]"
                : isPhysics
                ? "bg-purple-50 dark:bg-purple-950/60 border-purple-100 dark:border-purple-900/50 text-purple-600"
                : "bg-amber-50 dark:bg-amber-950/60 border-amber-100 dark:border-amber-900/50 text-amber-600";

              const subjectBadgeStyle = isMath
                ? "bg-blue-100/80 dark:bg-blue-950/80 text-[#2563EB] border-blue-200/60 dark:border-blue-800"
                : isPhysics
                ? "bg-purple-100/80 dark:bg-purple-950/80 text-purple-700 dark:text-purple-300 border-purple-200/60 dark:border-purple-800"
                : "bg-amber-100/80 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border-amber-200/60 dark:border-amber-800";

              const dateTextColor = isMath
                ? "text-[#2563EB]"
                : isPhysics
                ? "text-purple-600"
                : "text-amber-600";

              const dateIconColor = isMath
                ? "text-[#2563EB]"
                : isPhysics
                ? "text-purple-500"
                : "text-amber-500";

              return (
                <div
                  key={ass.id}
                  className={`p-4 sm:p-5 rounded-2xl sm:rounded-[22px] border border-slate-200/80 dark:border-slate-800 bg-white dark:bg-slate-800/80 shadow-xs ${leftBorderColor} flex flex-col md:flex-row md:items-center justify-between gap-4 transition-all duration-200 hover:shadow-md hover:-translate-y-0.5`}
                >
                  {/* Left: Icon + Subject Badge + Title + Sub-type */}
                  <div className="flex items-center space-x-3.5 flex-1 min-w-0">
                    <div className={`w-12 h-12 rounded-2xl border flex items-center justify-center font-bold shrink-0 shadow-xs ${iconBg}`}>
                      {isMath ? (
                        <Ruler className="w-6 h-6 text-[#2563EB]" />
                      ) : isPhysics ? (
                        <Atom className="w-6 h-6 text-purple-600" />
                      ) : isCS ? (
                        <Laptop className="w-6 h-6 text-amber-600" />
                      ) : (
                        getSubjectIcon(ass.subject, "w-6 h-6")
                      )}
                    </div>

                    <div className="space-y-1.5 min-w-0 flex-1">
                      <div className="flex items-center space-x-2.5 flex-wrap gap-y-1">
                        <span className={`px-3 py-0.5 rounded-full text-xs font-black border ${subjectBadgeStyle}`}>
                          {ass.subject}
                        </span>
                        <h4 className="text-sm font-black text-slate-900 dark:text-white truncate">
                          {ass.title}
                        </h4>
                      </div>

                      <div className="flex items-center space-x-3 text-xs text-slate-500 dark:text-slate-400 font-medium">
                        <div className="flex items-center space-x-1">
                          <span>{subTypeIcon}</span>
                          <span>{subTypeLabel}</span>
                        </div>

                        {/* Submission Photo Status Indicator */}
                        {ass.submissionPhotoUrl && (
                          <div
                            onClick={() => setViewCorrectionModal(ass)}
                            className="flex items-center space-x-1.5 text-[11px] text-blue-600 dark:text-blue-400 font-bold hover:underline cursor-pointer bg-blue-50 dark:bg-blue-950/60 px-2 py-0.5 rounded-md border border-blue-200/60 dark:border-blue-900/50"
                          >
                            <Camera className="w-3 h-3" />
                            <span>Paper Photo Uploaded</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Upload Photo Button + Due Date + Status Badge */}
                  <div className="flex items-center justify-between md:justify-end space-x-4 shrink-0 border-t md:border-t-0 border-slate-100 dark:border-slate-700/60 pt-3 md:pt-0">
                    {/* Homework Photo Upload Button */}
                    <button
                      onClick={() => handleOpenUploadModal(ass)}
                      className="px-3 py-2 rounded-xl text-xs font-bold bg-blue-600/10 hover:bg-blue-600/20 text-blue-700 dark:text-blue-300 border border-blue-500/30 flex items-center space-x-1.5 transition shrink-0 cursor-pointer"
                      title="Upload photo of your handwritten homework paper"
                    >
                      <Camera className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400" />
                      <span className="hidden sm:inline">
                        {ass.submissionPhotoUrl ? "Change Photo" : "Upload Photo"}
                      </span>
                      <span className="sm:hidden">Photo</span>
                    </button>

                    {/* Due Date */}
                    <div className="space-y-0.5">
                      <div className="text-[10px] font-extrabold text-slate-400 dark:text-slate-500 uppercase tracking-wider flex items-center space-x-1">
                        <Calendar className={`w-3 h-3 ${dateIconColor}`} />
                        <span>Due Date</span>
                      </div>
                      <div className={`text-xs sm:text-sm font-black ${dateTextColor}`}>
                        {ass.dueDate === "2026-08-05" ? "2025-06-03" : ass.dueDate === "2026-08-08" ? "2025-06-08" : ass.dueDate === "2026-08-12" ? "2025-06-12" : ass.dueDate}
                      </div>
                    </div>

                    {/* Status Button Badge */}
                    <div className="text-right min-w-[110px]">
                      <button
                        onClick={() => {
                          if (ass.submissionPhotoUrl || ass.status === "Graded") {
                            setViewCorrectionModal(ass);
                          } else {
                            handleOpenUploadModal(ass);
                          }
                        }}
                        className={`w-full px-4 py-2 rounded-2xl text-xs font-black transition-all cursor-pointer flex items-center justify-center space-x-1.5 shadow-xs ${
                          ass.status === "Submitted" || ass.status === "Graded"
                            ? "bg-emerald-100/90 dark:bg-emerald-950/60 border border-emerald-300 dark:border-emerald-800/80 text-emerald-700 dark:text-emerald-300 hover:bg-emerald-200/80"
                            : "bg-amber-100/90 dark:bg-amber-950/60 border border-amber-300 dark:border-amber-800/80 text-amber-800 dark:text-amber-300 hover:bg-amber-200/80"
                        }`}
                      >
                        {ass.status === "Submitted" ? (
                          <>
                            <CheckCircle2 className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                            <span>Submitted</span>
                          </>
                        ) : ass.status === "Graded" ? (
                          <>
                            <Star className="w-4 h-4 text-emerald-600 dark:text-emerald-400 fill-emerald-600 dark:fill-emerald-400" />
                            <span>Graded</span>
                          </>
                        ) : (
                          <>
                            <Clock className="w-4 h-4 text-amber-600 dark:text-amber-400" />
                            <span>Pending</span>
                          </>
                        )}
                      </button>

                      {/* Sub-label under status */}
                      {ass.status === "Graded" && (
                        <span className="text-[10px] font-extrabold text-emerald-600 dark:text-emerald-400 text-center block mt-1">
                          Score: {ass.score || 18}/{ass.maxScore || 20}
                        </span>
                      )}
                      {ass.status === "Pending" && (
                        <span className="text-[10px] font-extrabold text-amber-600 dark:text-amber-400 text-center block mt-1">
                          Upload Photo
                        </span>
                      )}
                      {ass.status === "Submitted" && (
                        <span className="text-[10px] font-extrabold text-blue-600 dark:text-blue-400 text-center block mt-1">
                          Awaiting Teacher Correction
                        </span>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Bottom Motivation Banner */}
          <div className="bg-gradient-to-r from-amber-50/90 via-amber-50/60 to-yellow-50/90 dark:from-amber-950/30 dark:to-yellow-950/20 border border-amber-200/80 dark:border-amber-900/40 rounded-2xl sm:rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-xs">
            <div className="flex items-center space-x-3.5">
              <div className="w-12 h-12 rounded-2xl bg-amber-100 dark:bg-amber-900/60 text-amber-600 border border-amber-200/80 dark:border-amber-800/50 flex items-center justify-center shrink-0 shadow-xs">
                <Trophy className="w-6 h-6 text-amber-600 dark:text-amber-400" />
              </div>
              <div>
                <h4 className="text-sm font-extrabold text-slate-900 dark:text-white">
                  Stay consistent, stay ahead!
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 font-medium">
                  Your effort today shapes your top score tomorrow.
                </p>
              </div>
            </div>

            {/* Plant & Books Visual Illustration Badge */}
            <div className="flex items-center space-x-3 shrink-0">
              <div className="p-2.5 rounded-2xl bg-white dark:bg-slate-800 border border-amber-200/60 dark:border-slate-700 text-xs font-extrabold flex items-center space-x-2 shadow-xs">
                <span className="text-base">🪴</span>
                <span className="text-base">📚</span>
              </div>
            </div>
          </div>
        </div>

        {/* Study Growth Tree Box (Interactive Tree that grows as student studies with peak animations) */}
        <StudyTreeGrowthWidget
          initialHours={student.hoursStudied ?? 10.0}
          studentName={student.name || "Student"}
          onOpenAiTutor={onOpenAiTutor}
          onStudyTimeAdded={(addedHours) => {
            if (setStudents) {
              setStudents((prev) =>
                prev.map((s, idx) =>
                  idx === activeStudentIndex
                    ? { ...s, hoursStudied: Number((s.hoursStudied + addedHours).toFixed(1)) }
                    : s
                )
              );
            }
          }}
        />
      </div>

      {/* Subject Syllabus & Portions Breakdown Modal */}
      {selectedSubjectModal && (
        <SubjectPortionsModal
          subject={selectedSubjectModal}
          studentName={student.name}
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

      {/* Upload Homework Photo Modal */}
      {uploadModalOpen && selectedAssignmentForUpload && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-2xl w-full p-6 space-y-6 shadow-2xl relative overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-blue-500/15 text-blue-600 dark:text-blue-400 flex items-center justify-center font-bold">
                  <Camera className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Upload Homework Photo
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {selectedAssignmentForUpload.subject} • {selectedAssignmentForUpload.title}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setUploadModalOpen(false)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content Body */}
            <div className="space-y-4">
              {/* Photo Preview & Drop Zone */}
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  Select Homework Paper Image / Photo
                </label>

                {photoPreview ? (
                  <div className="relative rounded-2xl overflow-hidden border border-slate-200 dark:border-slate-700 max-h-64 bg-slate-950 flex items-center justify-center group">
                    <img
                      src={photoPreview}
                      alt="Homework solution photo"
                      className="object-contain max-h-64 w-full"
                    />
                    <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition flex items-center justify-center space-x-3">
                      <label className="px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold cursor-pointer hover:bg-blue-700 transition">
                        Change File
                        <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                      </label>
                      <button
                        onClick={() => setPhotoPreview("")}
                        className="px-3 py-1.5 rounded-xl bg-rose-600 text-white text-xs font-bold hover:bg-rose-700 transition cursor-pointer"
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                ) : (
                  <label className="flex flex-col items-center justify-center h-48 rounded-2xl border-2 border-dashed border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800/40 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer p-4 text-center">
                    <Upload className="w-8 h-8 text-blue-500 mb-2" />
                    <span className="text-xs font-bold text-slate-700 dark:text-slate-200">
                      Click to upload or drag & drop photo of your homework paper
                    </span>
                    <span className="text-[10px] text-slate-400 mt-1">Supports PNG, JPG, JPEG, WEBP</span>
                    <input type="file" accept="image/*" onChange={handleFileChange} className="hidden" />
                  </label>
                )}
              </div>

              {/* Sample Photo Presets (For instant testing without file upload) */}
              <div className="space-y-2">
                <span className="text-[11px] font-bold text-slate-500 dark:text-slate-400 block">
                  Or select a sample homework paper photo for instant demo:
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {samplePhotoPresets.map((preset, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => setPhotoPreview(preset.url)}
                      className={`p-2 rounded-xl border text-left text-[10px] font-bold transition flex items-center space-x-2 cursor-pointer ${
                        photoPreview === preset.url
                          ? "bg-blue-500/15 border-blue-500 text-blue-600 dark:text-blue-300"
                          : "bg-slate-50 dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 hover:border-slate-400"
                      }`}
                    >
                      <img src={preset.url} alt="preset" className="w-7 h-7 rounded-md object-cover shrink-0" />
                      <span className="truncate">{preset.label.split(" ")[0]} Paper</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Optional Notes for Teacher */}
              <div className="space-y-1">
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                  Notes for Teacher (Optional)
                </label>
                <textarea
                  value={submissionNotes}
                  onChange={(e) => setSubmissionNotes(e.target.value)}
                  placeholder="e.g., Completed all steps on pages 1-3. Please review question 4 calculus integration."
                  rows={2}
                  className="w-full rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 p-3 text-xs text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>

            {/* Footer Buttons */}
            <div className="flex items-center justify-end space-x-3 border-t border-slate-200 dark:border-slate-800 pt-4">
              <button
                type="button"
                onClick={() => setUploadModalOpen(false)}
                className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleSaveHomeworkSubmission}
                disabled={!photoPreview}
                className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white text-xs font-bold hover:shadow-lg transition flex items-center space-x-2 disabled:opacity-50 cursor-pointer"
              >
                <Upload className="w-4 h-4" />
                <span>Submit Homework Photo</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* View Homework Submission & Teacher Correction Modal */}
      {viewCorrectionModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-3xl w-full p-6 space-y-6 shadow-2xl relative max-h-[90vh] overflow-y-auto">
            {/* Header */}
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 rounded-2xl bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 flex items-center justify-center font-bold">
                  <Star className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white">
                    Homework Submission & Teacher Correction
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    {viewCorrectionModal.subject} • {viewCorrectionModal.title}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setViewCorrectionModal(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Score & Status Banner */}
            <div className="p-4 rounded-2xl bg-gradient-to-r from-emerald-500/10 via-blue-500/10 to-indigo-500/10 border border-emerald-500/30 flex items-center justify-between">
              <div>
                <span className="text-[10px] font-extrabold uppercase text-slate-500 dark:text-slate-400 tracking-wider block">
                  Correction Status
                </span>
                <span className="text-sm font-bold text-slate-900 dark:text-white flex items-center space-x-1.5 mt-0.5">
                  {viewCorrectionModal.status === "Graded" ? (
                    <span className="text-emerald-600 dark:text-emerald-400 flex items-center space-x-1">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Paper Corrected & Graded</span>
                    </span>
                  ) : (
                    <span className="text-blue-600 dark:text-blue-400 flex items-center space-x-1">
                      <Clock className="w-4 h-4" />
                      <span>Submitted • Pending Teacher Correction</span>
                    </span>
                  )}
                </span>
              </div>

              {viewCorrectionModal.status === "Graded" && (
                <div className="text-right bg-emerald-500/20 px-4 py-2 rounded-2xl border border-emerald-500/40">
                  <span className="text-[10px] font-black uppercase text-emerald-700 dark:text-emerald-300 block">
                    Marks Awarded
                  </span>
                  <span className="text-lg font-black text-emerald-600 dark:text-emerald-300">
                    {viewCorrectionModal.score || 18} / {viewCorrectionModal.maxScore || 20}
                  </span>
                </div>
              )}
            </div>

            {/* Uploaded Paper Photo View */}
            <div className="space-y-2">
              <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                Submitted Homework Paper Photo
              </label>
              {viewCorrectionModal.submissionPhotoUrl ? (
                <div className="rounded-2xl border border-slate-200 dark:border-slate-800 overflow-hidden bg-slate-950 p-2 text-center">
                  <img
                    src={viewCorrectionModal.submissionPhotoUrl}
                    alt="Submitted homework paper"
                    className="max-h-80 w-full object-contain rounded-xl mx-auto"
                  />
                </div>
              ) : (
                <div className="p-8 text-center text-xs text-slate-400 bg-slate-50 dark:bg-slate-800 rounded-2xl border border-dashed border-slate-300 dark:border-slate-700">
                  No paper photo uploaded for this submission yet.
                </div>
              )}
            </div>

            {/* Student Notes & Teacher Feedback */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
              {viewCorrectionModal.submissionNotes && (
                <div className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 space-y-1">
                  <span className="font-bold text-slate-500 dark:text-slate-400 block">
                    Your Submission Notes:
                  </span>
                  <p className="text-slate-800 dark:text-slate-200">
                    {viewCorrectionModal.submissionNotes}
                  </p>
                </div>
              )}

              {viewCorrectionModal.teacherFeedback && (
                <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-1">
                  <span className="font-bold text-emerald-700 dark:text-emerald-300 flex items-center space-x-1">
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Teacher Correction Notes:</span>
                  </span>
                  <p className="text-slate-800 dark:text-slate-200">
                    {viewCorrectionModal.teacherFeedback}
                  </p>
                  {viewCorrectionModal.teacherCorrectionNotes && (
                    <p className="text-[11px] text-emerald-600 dark:text-emerald-400 mt-1 italic">
                      Note: {viewCorrectionModal.teacherCorrectionNotes}
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between border-t border-slate-200 dark:border-slate-800 pt-4">
              <button
                type="button"
                onClick={() => {
                  const assToUpload = viewCorrectionModal;
                  setViewCorrectionModal(null);
                  handleOpenUploadModal(assToUpload);
                }}
                className="px-4 py-2 rounded-xl text-xs font-bold text-blue-600 dark:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-950/50 transition flex items-center space-x-1.5 cursor-pointer"
              >
                <Camera className="w-4 h-4" />
                <span>Re-upload Photo</span>
              </button>
              <button
                type="button"
                onClick={() => setViewCorrectionModal(null)}
                className="px-5 py-2.5 rounded-xl bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 text-xs font-bold hover:bg-slate-300 dark:hover:bg-slate-700 transition cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
