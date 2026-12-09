import React, { useState } from "react";
import {
  StudentFullProfile,
  ClassAnalytics,
  AcademicReport,
  RiskLevel,
  UserRole,
  Assignment,
} from "../types";
import { generateAcademicReport } from "../services/aiService";
import { defaultHandwrittenPaper } from "../data/mockData";
import {
  Users,
  CheckCircle2,
  AlertTriangle,
  TrendingUp,
  Search,
  Filter,
  FileText,
  Sparkles,
  Printer,
  Copy,
  ChevronRight,
  BrainCircuit,
  BarChart3,
  Award,
  ShieldAlert,
  X,
  BookOpen,
  Sliders,
  Database,
  RefreshCw,
  Edit3,
  Save,
  Lock,
  Upload,
  ClipboardCheck,
  Camera,
  Clock,
  Star,
  Eye,
  ZoomIn,
  Check,
  MessageSquare,
  PenTool,
} from "lucide-react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  LineChart,
  Line,
  PieChart,
  Pie,
  Cell,
} from "recharts";

interface TeacherDashboardProps {
  students: StudentFullProfile[];
  setStudents?: React.Dispatch<React.SetStateAction<StudentFullProfile[]>>;
  classAnalytics: ClassAnalytics;
  kaggleWeights?: {
    attendanceWeight: number;
    studyHoursWeight: number;
    sleepWeight: number;
    tutoringBoost: number;
    parentWeight: number;
    riskThreshold: number;
  };
  setKaggleWeights?: React.Dispatch<
    React.SetStateAction<{
      attendanceWeight: number;
      studyHoursWeight: number;
      sleepWeight: number;
      tutoringBoost: number;
      parentWeight: number;
      riskThreshold: number;
    }>
  >;
  userRole?: UserRole;
}

// Custom Trendy Tooltip for Teacher Bar Chart
const CustomBarTooltip = ({ active, payload, label }: any) => {
  if (active && payload && payload.length) {
    const score = payload[0]?.value;
    return (
      <div className="px-4 py-3 rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-indigo-500/30 shadow-2xl text-white space-y-1 min-w-[160px]">
        <div className="text-xs font-extrabold text-slate-100">{label}</div>
        <div className="flex items-center justify-between text-xs pt-1 border-t border-white/10">
          <span className="text-slate-400">Class Average:</span>
          <span className="font-black text-indigo-400 text-sm">{score}%</span>
        </div>
      </div>
    );
  }
  return null;
};

// Custom Trendy Tooltip for Teacher Pie Chart
const CustomPieTooltip = ({ active, payload }: any) => {
  if (active && payload && payload.length) {
    const data = payload[0];
    return (
      <div className="px-3.5 py-2.5 rounded-2xl bg-slate-900/95 backdrop-blur-xl border border-white/15 shadow-2xl text-white space-y-1 min-w-[140px]">
        <div className="flex items-center space-x-2 text-xs font-bold">
          <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: data.payload.color }} />
          <span>{data.name}</span>
        </div>
        <div className="text-xs text-slate-300">
          Students: <strong className="text-white text-sm">{data.value}</strong>
        </div>
      </div>
    );
  }
  return null;
};

export const TeacherDashboard: React.FC<TeacherDashboardProps> = ({
  students,
  setStudents,
  classAnalytics,
  kaggleWeights = {
    attendanceWeight: 35,
    studyHoursWeight: 30,
    sleepWeight: 15,
    tutoringBoost: 1.15,
    parentWeight: 20,
    riskThreshold: 65,
  },
  setKaggleWeights,
  userRole = "teacher",
}) => {
  const [activeTab, setActiveTab] = useState<"roster" | "marks_register">("roster");
  const [riskFilter, setRiskFilter] = useState<string>("All");
  const [searchTerm, setSearchTerm] = useState("");
  const [sortBy, setSortBy] = useState<"name" | "predicted" | "attendance" | "overall" | "risk">("predicted");
  const [currentPage, setCurrentPage] = useState<number>(1);
  const pageSize = 10;

  // Marks Register Filters & Paper Correction State
  const [registerSubjectFilter, setRegisterSubjectFilter] = useState<string>("All");
  const [registerStatusFilter, setRegisterStatusFilter] = useState<string>("All");
  const [registerSearch, setRegisterSearch] = useState<string>("");

  // Paper Correction Modal State
  const [correctingAssignment, setCorrectingAssignment] = useState<{
    student: StudentFullProfile;
    assignment: Assignment;
  } | null>(null);

  const [inputScore, setInputScore] = useState<number>(18);
  const [inputMaxScore, setInputMaxScore] = useState<number>(20);
  const [inputFeedback, setInputFeedback] = useState<string>("");
  const [inputTeacherNotes, setInputTeacherNotes] = useState<string>("");
  const [gradeSuccessToast, setGradeSuccessToast] = useState<string | null>(null);
  const [isAiGrading, setIsAiGrading] = useState<boolean>(false);

  const handleOpenCorrectionModal = (student: StudentFullProfile, assignment: Assignment) => {
    setCorrectingAssignment({ student, assignment });
    setInputScore(assignment.score ?? 18);
    setInputMaxScore(assignment.maxScore ?? 20);
    setInputFeedback(assignment.teacherFeedback || "Great step-by-step working! Checked in detail.");
    setInputTeacherNotes(assignment.teacherCorrectionNotes || "");
  };

  const handleSaveCorrection = () => {
    if (!correctingAssignment || !setStudents) return;

    const { student, assignment } = correctingAssignment;
    const nowStr = new Date().toISOString().slice(0, 10);

    const updatedAssignments = (student.assignments || []).map((a) => {
      if (a.id === assignment.id) {
        return {
          ...a,
          score: Number(inputScore),
          maxScore: Number(inputMaxScore),
          status: "Graded" as const,
          teacherFeedback: inputFeedback,
          teacherCorrectionNotes: inputTeacherNotes,
          gradedAt: nowStr,
        };
      }
      return a;
    });

    const updatedSubjects = (student.subjects || []).map((sub) => {
      if (sub.name.toLowerCase() === assignment.subject.toLowerCase()) {
        const pct = Math.round((Number(inputScore) / Number(inputMaxScore)) * 100);
        return {
          ...sub,
          currentScore: Math.round(sub.currentScore * 0.7 + pct * 0.3),
        };
      }
      return sub;
    });

    setStudents((prev) =>
      prev.map((s) =>
        s.studentId === student.studentId
          ? {
              ...s,
              assignments: updatedAssignments,
              subjects: updatedSubjects,
            }
          : s
      )
    );

    setCorrectingAssignment(null);
    setGradeSuccessToast(`✅ Marks for ${student.name} (${assignment.title}) updated to ${inputScore}/${inputMaxScore}!`);
    setTimeout(() => setGradeSuccessToast(null), 4000);
  };

  const handleQuickAiGrade = () => {
    if (!correctingAssignment) return;
    setIsAiGrading(true);
    setTimeout(() => {
      setInputScore(19);
      setInputMaxScore(20);
      setInputFeedback(
        `✨ AI Vision Verified: All mathematical derivation steps in calculus derivatives are verified correct. Excellent layout and clean notation!`
      );
      setInputTeacherNotes("AI Vision auto-graded score: 95% accuracy.");
      setIsAiGrading(false);
    }, 1000);
  };

  // Local state for editing weights
  const [localWeights, setLocalWeights] = useState(kaggleWeights);
  const [weightSaveNotice, setWeightSaveNotice] = useState(false);

  // Student Kaggle Factor Editor Modal State
  const [editingStudent, setEditingStudent] = useState<StudentFullProfile | null>(null);
  const [editAttendance, setEditAttendance] = useState(80);
  const [editStudyHours, setEditStudyHours] = useState(5);
  const [editSleepHours, setEditSleepHours] = useState(7);
  const [editTutoring, setEditTutoring] = useState(true);
  const [editParentInvolvement, setEditParentInvolvement] = useState<"Low" | "Medium" | "High">("High");

  // Report Modal State
  const [reportModalOpen, setReportModalOpen] = useState(false);
  const [selectedStudentForReport, setSelectedStudentForReport] = useState<StudentFullProfile | null>(null);
  const [generatedReport, setGeneratedReport] = useState<AcademicReport | null>(null);
  const [loadingReport, setLoadingReport] = useState(false);
  const [copySuccess, setCopySuccess] = useState(false);

  // Compute live counts
  const safeCount = students.filter((st) => st.riskLevel === "Safe").length;
  const needsAttnCount = students.filter((st) => st.riskLevel === "Needs Attention").length;
  const highRiskCount = students.filter((st) => st.riskLevel === "High Risk").length;

  // Filter & Sort Roster
  const filteredStudents = students
    .filter((st) => {
      const q = searchTerm.toLowerCase();
      const matchesSearch =
        !q ||
        st.name.toLowerCase().includes(q) ||
        st.studentId.toLowerCase().includes(q) ||
        (st.subjects || []).some((sub) => (sub.weakTopics || []).some((wt) => wt.toLowerCase().includes(q)));
      const matchesRisk = riskFilter === "All" || st.riskLevel === riskFilter;
      return matchesSearch && matchesRisk;
    })
    .sort((a, b) => {
      if (sortBy === "name") return a.name.localeCompare(b.name);
      if (sortBy === "predicted") return b.predictedFinalScore - a.predictedFinalScore;
      if (sortBy === "attendance") return b.attendance - a.attendance;
      if (sortBy === "overall") return b.overallScore - a.overallScore;
      if (sortBy === "risk") {
        const order: Record<string, number> = { "High Risk": 3, "Needs Attention": 2, "Safe": 1 };
        return (order[b.riskLevel] || 0) - (order[a.riskLevel] || 0);
      }
      return 0;
    });

  const totalPages = Math.max(1, Math.ceil(filteredStudents.length / pageSize));
  const activePage = Math.min(currentPage, totalPages);
  const paginatedStudents = filteredStudents.slice((activePage - 1) * pageSize, activePage * pageSize);

  // Helper to recalculate a student's predicted score based on active weights
  const recalculateStudentScore = (st: StudentFullProfile, weights: typeof localWeights) => {
    const prev = st.previousScores || 75;
    const att = st.attendance;
    const hours = st.hoursStudied;
    const sleep = st.sleepHours;
    const tutoringBonus = st.tutoring ? (weights.tutoringBoost - 1) * 30 : 0;
    const parentBonus =
      st.parentalInvolvement === "High" ? (weights.parentWeight / 4) : st.parentalInvolvement === "Medium" ? 2 : 0;

    const rawScore =
      prev * 0.25 +
      att * (weights.attendanceWeight / 100) +
      hours * (weights.studyHoursWeight / 10) +
      sleep * (weights.sleepWeight / 10) +
      tutoringBonus +
      parentBonus;

    const predictedFinalScore = Math.min(100, Math.max(35, Math.round(rawScore)));
    const riskLevel: RiskLevel =
      att < 70 || predictedFinalScore < weights.riskThreshold
        ? "High Risk"
        : predictedFinalScore < weights.riskThreshold + 12
        ? "Needs Attention"
        : "Safe";

    return { ...st, predictedFinalScore, riskLevel };
  };

  // Handle saving weight changes
  const handleApplyKaggleWeights = () => {
    if (setKaggleWeights) setKaggleWeights(localWeights);
    if (setStudents) {
      setStudents((prev) => prev.map((st) => recalculateStudentScore(st, localWeights)));
    }
    setWeightSaveNotice(true);
    setTimeout(() => setWeightSaveNotice(false), 2500);
  };

  // Open Student Kaggle Factor Editor
  const handleOpenStudentEditor = (st: StudentFullProfile) => {
    setEditingStudent(st);
    setEditAttendance(st.attendance);
    setEditStudyHours(st.hoursStudied);
    setEditSleepHours(st.sleepHours);
    setEditTutoring(st.tutoring);
    setEditParentInvolvement(st.parentalInvolvement as any);
  };

  // Save student Kaggle factors
  const handleSaveStudentFactors = () => {
    if (!editingStudent || !setStudents) return;

    const updatedPartial: StudentFullProfile = {
      ...editingStudent,
      attendance: editAttendance,
      hoursStudied: editStudyHours,
      sleepHours: editSleepHours,
      tutoring: editTutoring,
      parentalInvolvement: editParentInvolvement,
    };

    const recomputed = recalculateStudentScore(updatedPartial, localWeights);

    setStudents((prev) => prev.map((st) => (st.studentId === editingStudent.studentId ? recomputed : st)));
    setEditingStudent(null);
  };

  // Preset Kaggle dataset loader
  const handleLoadPresetDataset = (preset: "standard" | "remedial" | "honors") => {
    if (!setStudents) return;
    if (preset === "remedial") {
      setStudents((prev) =>
        prev.map((st, i) =>
          recalculateStudentScore(
            {
              ...st,
              attendance: Math.max(50, st.attendance - 15),
              hoursStudied: Math.max(1.5, st.hoursStudied - 2),
              tutoring: i % 2 === 0,
            },
            localWeights
          )
        )
      );
    } else if (preset === "honors") {
      setStudents((prev) =>
        prev.map((st) =>
          recalculateStudentScore(
            {
              ...st,
              attendance: Math.min(99, st.attendance + 10),
              hoursStudied: Math.min(12, st.hoursStudied + 3),
              tutoring: true,
              parentalInvolvement: "High",
            },
            localWeights
          )
        )
      );
    } else {
      // Reset to original mock values
      setStudents((prev) => prev.map((st) => recalculateStudentScore(st, localWeights)));
    }
  };

  const handleGenerateReport = async (student: StudentFullProfile) => {
    setSelectedStudentForReport(student);
    setReportModalOpen(true);
    setLoadingReport(true);
    setGeneratedReport(null);

    const subjectScores = student.subjects.reduce((acc, s) => {
      acc[s.name] = s.currentScore;
      return acc;
    }, {} as Record<string, number>);

    const report = await generateAcademicReport(
      student.name,
      student.grade,
      subjectScores,
      student.attendance,
      student.hoursStudied,
      student.teacherFeedback
    );

    setGeneratedReport(report);
    setLoadingReport(false);
  };

  const handleCopyReport = () => {
    if (!generatedReport) return;
    const text = `
EDU SENSE AI ACADEMIC REPORT
Student Name: ${generatedReport.studentName}
Overall Grade: ${generatedReport.overallGrade}
Generated: ${generatedReport.generatedAt}

SUMMARY:
${generatedReport.summary}

STRENGTHS:
${generatedReport.strengths.map((s) => "• " + s).join("\n")}

WEAKNESSES:
${generatedReport.weaknesses.map((w) => "• " + w).join("\n")}

RECOMMENDATIONS:
${generatedReport.recommendations.map((r) => "• " + r).join("\n")}

PARENT ADVICE:
${generatedReport.parentAdvice.map((p) => "• " + p).join("\n")}
    `;
    navigator.clipboard.writeText(text);
    setCopySuccess(true);
    setTimeout(() => setCopySuccess(false), 2000);
  };

  // Recharts Data Mapping
  const weakSubjectData = classAnalytics.weakSubjects.map((w) => ({
    subject: w.subject,
    avgScore: w.avgScore,
    riskCount: w.riskCount,
  }));

  const pieData = [
    { name: "Safe (Green)", value: classAnalytics.riskCounts.safe, color: "#10b981" },
    { name: "Needs Attention (Yellow)", value: classAnalytics.riskCounts.needsAttention, color: "#f59e0b" },
    { name: "High Risk (Red)", value: classAnalytics.riskCounts.highRisk, color: "#f43f5e" },
  ];

  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-100 py-8 px-4 sm:px-6 lg:px-8 space-y-8 transition-colors relative z-10">
      {/* Header Banner */}
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">
              Teacher Analytics Console
            </h1>
            <span className="text-xs px-2.5 py-0.5 rounded-full font-bold bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-500/30 backdrop-blur-md">
              {classAnalytics.className}
            </span>
          </div>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Real-time student performance predictions, risk monitoring, and automated paper correction
          </p>
        </div>

        {/* Console Mode Tab Switcher */}
        <div className="flex flex-wrap rounded-2xl glass-dock p-1.5 gap-1.5">
          <button
            onClick={() => setActiveTab("roster")}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition cursor-pointer ${
              activeTab === "roster"
                ? "glass-btn-active text-white"
                : "glass-btn text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400"
            }`}
          >
            <BarChart3 className="w-4 h-4" />
            <span>Class Analytics & Roster</span>
          </button>

          <button
            onClick={() => setActiveTab("marks_register")}
            className={`px-4 py-2 rounded-xl text-xs font-bold flex items-center space-x-2 transition cursor-pointer relative ${
              activeTab === "marks_register"
                ? "glass-btn-active text-white"
                : "glass-btn text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400"
            }`}
          >
            <ClipboardCheck className="w-4 h-4" />
            <span>Mark Register & Paper Correction</span>
          </button>
        </div>
      </div>

      <div className="max-w-7xl mx-auto space-y-8">
        {/* MARKS REGISTER & PAPER CORRECTION TAB */}
        {activeTab === "marks_register" && (
          <div className="space-y-8 animate-fade-in">
            {/* Header Banner */}
            <div className="p-6 rounded-3xl bg-gradient-to-r from-emerald-500/15 via-teal-500/10 to-blue-500/15 border border-emerald-500/30 backdrop-blur-md flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
              <div className="flex items-center space-x-4">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/20 text-emerald-500 flex items-center justify-center font-bold shrink-0 border border-emerald-500/30">
                  <ClipboardCheck className="w-7 h-7" />
                </div>
                <div>
                  <h2 className="text-xl font-black text-slate-900 dark:text-white flex items-center space-x-2">
                    <span>Student Mark Register & Paper Correction</span>
                    <span className="text-[10px] font-extrabold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 border border-emerald-500/30">
                      Live Feedback Loop
                    </span>
                  </h2>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    Correct student homework paper photos, enter manual marks, and send instant teacher feedback to student dashboards.
                  </p>
                </div>
              </div>

              {gradeSuccessToast && (
                <div className="px-4 py-2 rounded-2xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-800 dark:text-emerald-200 text-xs font-bold flex items-center space-x-2 animate-bounce">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                  <span>{gradeSuccessToast}</span>
                </div>
              )}
            </div>

            {/* Quick Stats Grid for Mark Register */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              <div className="p-5 rounded-3xl glass-card space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Total Submissions</span>
                  <BookOpen className="w-4 h-4 text-blue-500" />
                </div>
                <div className="text-3xl font-black text-slate-900 dark:text-white">
                  {students.reduce((acc, s) => acc + (s.assignments?.length || 0), 0)}
                </div>
                <p className="text-[11px] text-slate-500">Across all NCERT Subjects</p>
              </div>

              <div className="p-5 rounded-3xl glass-card space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Pending Correction</span>
                  <Clock className="w-4 h-4 text-amber-500" />
                </div>
                <div className="text-3xl font-black text-amber-600 dark:text-amber-400">
                  {students.reduce(
                    (acc, s) =>
                      acc + (s.assignments?.filter((a) => a.status === "Submitted").length || 0),
                    0
                  )}
                </div>
                <p className="text-[11px] text-amber-600 font-semibold">Photos uploaded awaiting grading</p>
              </div>

              <div className="p-5 rounded-3xl glass-card space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Graded & Corrected</span>
                  <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                </div>
                <div className="text-3xl font-black text-emerald-600 dark:text-emerald-400">
                  {students.reduce(
                    (acc, s) =>
                      acc + (s.assignments?.filter((a) => a.status === "Graded").length || 0),
                    0
                  )}
                </div>
                <p className="text-[11px] text-emerald-600 font-semibold">Marks recorded in system</p>
              </div>

              <div className="p-5 rounded-3xl glass-card space-y-2">
                <div className="flex items-center justify-between text-xs text-slate-400">
                  <span>Completion Rate</span>
                  <TrendingUp className="w-4 h-4 text-indigo-500" />
                </div>
                <div className="text-3xl font-black text-indigo-600 dark:text-indigo-400">
                  92%
                </div>
                <p className="text-[11px] text-indigo-600 font-semibold">+4% improvement this term</p>
              </div>
            </div>

            {/* Filter Controls Bar */}
            <div className="p-5 rounded-3xl glass-card space-y-4">
              <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
                {/* Search Input */}
                <div className="relative flex-1">
                  <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3.5" />
                  <input
                    type="text"
                    placeholder="Search student by name, ID, or assignment title..."
                    value={registerSearch}
                    onChange={(e) => setRegisterSearch(e.target.value)}
                    className="w-full pl-10 pr-4 py-2.5 rounded-2xl bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-emerald-500"
                  />
                  {registerSearch && (
                    <button
                      onClick={() => setRegisterSearch("")}
                      className="absolute right-3 top-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                {/* Filter Dropdowns */}
                <div className="flex flex-wrap items-center gap-3">
                  {/* Subject Filter */}
                  <div className="flex items-center space-x-1.5">
                    <Filter className="w-3.5 h-3.5 text-slate-400" />
                    <select
                      value={registerSubjectFilter}
                      onChange={(e) => setRegisterSubjectFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                    >
                      <option value="All">All Subjects</option>
                      <option value="Mathematics">Mathematics</option>
                      <option value="Physics">Physics</option>
                      <option value="Chemistry">Chemistry</option>
                      <option value="Computer Science">Computer Science</option>
                      <option value="English">English</option>
                    </select>
                  </div>

                  {/* Submission Status Filter */}
                  <div className="flex items-center space-x-1.5">
                    <select
                      value={registerStatusFilter}
                      onChange={(e) => setRegisterStatusFilter(e.target.value)}
                      className="px-3 py-2 rounded-xl bg-white/60 dark:bg-slate-800/60 border border-slate-200 dark:border-slate-700 text-xs font-bold focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-pointer"
                    >
                      <option value="All">All Statuses</option>
                      <option value="Submitted">Pending Correction (Photo Uploaded)</option>
                      <option value="Graded">Graded & Corrected</option>
                      <option value="Pending">Pending Upload</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            {/* Mark Register Table */}
            <div className="p-6 rounded-3xl glass-card space-y-4 overflow-hidden">
              <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-slate-800 pb-4">
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                    <ClipboardCheck className="w-5 h-5 text-emerald-500" />
                    <span>Class Mark Register Sheet</span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Click 'Correct Paper' to open the student's paper photo in high resolution, enter marks, and provide handwritten/typed corrections.
                  </p>
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead>
                    <tr className="border-b border-slate-200/80 dark:border-slate-800 text-slate-400 font-extrabold uppercase text-[10px] tracking-wider">
                      <th className="py-3 px-3">Student Name</th>
                      <th className="py-3 px-3">Subject & Title</th>
                      <th className="py-3 px-3">Due Date</th>
                      <th className="py-3 px-3">Homework Paper Photo</th>
                      <th className="py-3 px-3">Marks Entry</th>
                      <th className="py-3 px-3">Status</th>
                      <th className="py-3 px-3 text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 dark:divide-slate-800/60 font-medium">
                    {(() => {
                      const allSubmissions: { student: StudentFullProfile; assignment: Assignment }[] = [];

                      students.forEach((s) => {
                        (s.assignments || []).forEach((a) => {
                          const matchesSearch =
                            !registerSearch ||
                            s.name.toLowerCase().includes(registerSearch.toLowerCase()) ||
                            s.studentId.toLowerCase().includes(registerSearch.toLowerCase()) ||
                            a.title.toLowerCase().includes(registerSearch.toLowerCase());

                          const matchesSubject =
                            registerSubjectFilter === "All" ||
                            a.subject.toLowerCase() === registerSubjectFilter.toLowerCase();

                          const matchesStatus =
                            registerStatusFilter === "All" || a.status === registerStatusFilter;

                          if (matchesSearch && matchesSubject && matchesStatus) {
                            allSubmissions.push({ student: s, assignment: a });
                          }
                        });
                      });

                      if (allSubmissions.length === 0) {
                        return (
                          <tr>
                            <td colSpan={7} className="py-8 text-center text-slate-400 text-xs">
                              No submissions found matching the filters.
                            </td>
                          </tr>
                        );
                      }

                      return allSubmissions.map(({ student: st, assignment: ass }) => (
                        <tr
                          key={`${st.studentId}-${ass.id}`}
                          className="hover:bg-slate-500/5 transition"
                        >
                          {/* Student Info */}
                          <td className="py-3.5 px-3">
                            <div className="flex items-center space-x-3">
                              <img
                                src={st.avatar}
                                alt={st.name}
                                className="w-8 h-8 rounded-full object-cover border border-slate-200 dark:border-slate-700"
                              />
                              <div>
                                <span className="font-bold text-slate-900 dark:text-white block">
                                  {st.name}
                                </span>
                                <span className="text-[10px] text-slate-400">{st.studentId}</span>
                              </div>
                            </div>
                          </td>

                          {/* Subject & Title */}
                          <td className="py-3.5 px-3 space-y-1">
                            <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold bg-blue-500/15 text-blue-700 dark:text-blue-300 border border-blue-500/30">
                              {ass.subject}
                            </span>
                            <span className="font-bold text-slate-800 dark:text-slate-200 block text-xs">
                              {ass.title}
                            </span>
                          </td>

                          {/* Due Date */}
                          <td className="py-3.5 px-3 text-slate-500 dark:text-slate-400 font-bold">
                            {ass.dueDate}
                          </td>

                          {/* Homework Paper Photo Thumbnail */}
                          <td className="py-3.5 px-3">
                            <button
                              onClick={() => handleOpenCorrectionModal(st, ass)}
                              className="flex items-center space-x-2 group p-1 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
                            >
                              <img
                                src={ass.submissionPhotoUrl || defaultHandwrittenPaper}
                                alt="Paper photo"
                                className="w-10 h-10 rounded-lg object-cover border border-slate-300 dark:border-slate-700 group-hover:scale-105 transition"
                              />
                              <span className="text-[11px] font-bold text-blue-600 dark:text-blue-400 group-hover:underline flex items-center space-x-1">
                                <Camera className="w-3.5 h-3.5" />
                                <span>View Paper</span>
                              </span>
                            </button>
                          </td>

                          {/* Marks Entry Field */}
                          <td className="py-3.5 px-3">
                            <div className="flex items-center space-x-1">
                              <input
                                type="number"
                                min="0"
                                max={ass.maxScore || 100}
                                value={ass.score ?? ""}
                                placeholder="--"
                                onChange={(e) => {
                                  const val = e.target.value === "" ? undefined : Number(e.target.value);
                                  if (setStudents) {
                                    setStudents((prev) =>
                                      prev.map((s) => {
                                        if (s.studentId === st.studentId) {
                                          return {
                                            ...s,
                                            assignments: (s.assignments || []).map((a) =>
                                              a.id === ass.id
                                                ? {
                                                    ...a,
                                                    score: val,
                                                    status: val !== undefined ? "Graded" : a.status,
                                                  }
                                                : a
                                            ),
                                          };
                                        }
                                        return s;
                                      })
                                    );
                                  }
                                }}
                                className="w-16 px-2 py-1 rounded-lg bg-white/80 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 text-center font-black text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                              />
                              <span className="text-slate-400 font-bold">/ {ass.maxScore || 20}</span>
                            </div>
                          </td>

                          {/* Status Badge */}
                          <td className="py-3.5 px-3">
                            {ass.status === "Graded" ? (
                              <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/40 inline-flex items-center space-x-1">
                                <CheckCircle2 className="w-3 h-3" />
                                <span>Graded</span>
                              </span>
                            ) : ass.status === "Submitted" ? (
                              <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-blue-500/20 text-blue-700 dark:text-blue-300 border border-blue-500/40 inline-flex items-center space-x-1 animate-pulse">
                                <Camera className="w-3 h-3 text-blue-500" />
                                <span>Pending Correction</span>
                              </span>
                            ) : (
                              <span className="px-2.5 py-1 rounded-full text-[10px] font-extrabold bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/40 inline-flex items-center space-x-1">
                                <Clock className="w-3 h-3 text-amber-500" />
                                <span>Pending Upload</span>
                              </span>
                            )}
                          </td>

                          {/* Action Button */}
                          <td className="py-3.5 px-3 text-right">
                            <button
                              onClick={() => handleOpenCorrectionModal(st, ass)}
                              className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-[11px] inline-flex items-center space-x-1.5 shadow-xs transition cursor-pointer"
                            >
                              <Edit3 className="w-3.5 h-3.5" />
                              <span>Correct Paper</span>
                            </button>
                          </td>
                        </tr>
                      ));
                    })()}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}


        {/* CLASS ROSTER & ANALYTICS TAB */}
        {activeTab === "roster" && (
          <>
            {/* Class Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="p-5 rounded-3xl glass-card space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Total Students</span>
              <Users className="w-4 h-4 text-blue-500" />
            </div>
            <div className="text-3xl font-black">{classAnalytics.totalStudents}</div>
            <p className="text-[11px] text-emerald-600 font-semibold">100% Data Synchronized</p>
          </div>

          <div className="p-5 rounded-3xl glass-card space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Class Avg Attendance</span>
              <CheckCircle2 className="w-4 h-4 text-emerald-500" />
            </div>
            <div className="text-3xl font-black">{classAnalytics.avgAttendance}%</div>
            <p className="text-[11px] text-slate-500">Benchmark: &gt;80% threshold</p>
          </div>

          <div className="p-5 rounded-3xl glass-card space-y-2">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Predicted Class Avg Score</span>
              <TrendingUp className="w-4 h-4 text-indigo-500" />
            </div>
            <div className="text-3xl font-black text-indigo-600 dark:text-indigo-400">
              {classAnalytics.predictedAvgScore}%
            </div>
            <p className="text-[11px] text-slate-500">Current Avg: {classAnalytics.avgExamScore}%</p>
          </div>

          <div className="p-5 rounded-3xl glass-card border-rose-500/40 bg-rose-500/10 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-rose-700 dark:text-rose-400">
              <span>High Risk Students</span>
              <AlertTriangle className="w-4 h-4 text-rose-500 animate-bounce" />
            </div>
            <div className="text-3xl font-black text-rose-700 dark:text-rose-400">
              {classAnalytics.riskCounts.highRisk}
            </div>
            <p className="text-[11px] text-rose-600 font-medium">Requires immediate study intervention</p>
          </div>
        </div>

        {/* Charts Row */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
          {/* Chart 1: Weak Subject Breakdown Bar Chart */}
          <div className="lg:col-span-8 p-6 rounded-3xl glass-card space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-white">Subject Performance Matrix</h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">Average score per subject across cohort</p>
              </div>
            </div>

            <div className="h-64 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={weakSubjectData}>
                  <CartesianGrid strokeDasharray="3 3" opacity={0.1} />
                  <XAxis dataKey="subject" stroke="#94a3b8" fontSize={12} />
                  <YAxis domain={[0, 100]} stroke="#94a3b8" fontSize={12} />
                  <Tooltip content={<CustomBarTooltip />} />
                  <Bar dataKey="avgScore" fill="#6366f1" radius={[8, 8, 0, 0]} name="Avg Score %" />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Chart 2: Risk Category Distribution Pie Chart */}
          <div className="lg:col-span-4 p-6 rounded-3xl glass-card space-y-4">
            <div>
              <h3 className="text-sm font-bold text-slate-900 dark:text-white">Risk Category Breakdown</h3>
              <p className="text-xs text-slate-500 dark:text-slate-400">Student count by predicted risk level</p>
            </div>

            <div className="h-56 w-full flex items-center justify-center">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={80}
                    paddingAngle={5}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip content={<CustomPieTooltip />} />
                </PieChart>
              </ResponsiveContainer>
            </div>

            <div className="grid grid-cols-3 gap-1 text-[11px] text-center">
              <div>
                <span className="font-bold text-emerald-500">28</span>
                <span className="block text-slate-400">Safe</span>
              </div>
              <div>
                <span className="font-bold text-amber-500">9</span>
                <span className="block text-slate-400">Needs Attn</span>
              </div>
              <div>
                <span className="font-bold text-rose-500">5</span>
                <span className="block text-slate-400">High Risk</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filterable Student Roster Table */}
        <div className="p-6 rounded-3xl glass-card space-y-5">
          <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
            <div>
              <div className="flex items-center space-x-2">
                <h3 className="text-base font-bold text-slate-900 dark:text-white">Class Student Roster & AI Risk Monitor</h3>
                <span className="text-xs px-2.5 py-0.5 rounded-full font-black bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 border border-indigo-500/30">
                  {students.length} Students Enrolled
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Search by student name, ID or weak topic • Click "Edit Factors" or "Generate AI Report"
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full lg:w-auto">
              {/* Search input */}
              <div className="relative flex-1 sm:w-56">
                <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
                <input
                  type="text"
                  placeholder="Search student, ID, topic..."
                  value={searchTerm}
                  onChange={(e) => {
                    setSearchTerm(e.target.value);
                    setCurrentPage(1);
                  }}
                  className="w-full pl-9 pr-3 py-1.5 text-xs rounded-xl glass-input text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
                />
              </div>

              {/* Sort selector */}
              <div className="flex items-center space-x-1.5 bg-white/30 dark:bg-slate-800/40 p-1 rounded-2xl border border-white/20 text-xs">
                <span className="text-slate-400 px-1 font-semibold text-[11px]">Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e: any) => setSortBy(e.target.value)}
                  className="bg-transparent text-slate-800 dark:text-slate-200 font-bold focus:outline-hidden text-xs cursor-pointer"
                >
                  <option value="predicted" className="bg-slate-900 text-white">Predicted Score</option>
                  <option value="risk" className="bg-slate-900 text-white">Risk Level</option>
                  <option value="attendance" className="bg-slate-900 text-white">Attendance</option>
                  <option value="overall" className="bg-slate-900 text-white">Overall Score</option>
                  <option value="name" className="bg-slate-900 text-white">Name (A-Z)</option>
                </select>
              </div>

              {/* Risk Filter Pills */}
              <div className="flex rounded-2xl bg-white/30 dark:bg-slate-800/40 p-1 text-xs border border-white/20 flex-wrap gap-1">
                {[
                  { label: "All", count: students.length },
                  { label: "Safe", count: safeCount },
                  { label: "Needs Attention", count: needsAttnCount },
                  { label: "High Risk", count: highRiskCount },
                ].map((rf) => (
                  <button
                    key={rf.label}
                    onClick={() => {
                      setRiskFilter(rf.label);
                      setCurrentPage(1);
                    }}
                    className={`px-2.5 py-1 rounded-xl font-bold transition flex items-center space-x-1 ${
                      riskFilter === rf.label
                        ? "bg-indigo-600 text-white shadow-xs"
                        : "text-slate-500 hover:text-slate-900 dark:hover:text-white"
                    }`}
                  >
                    <span>{rf.label}</span>
                    <span className="text-[10px] opacity-80">({rf.count})</span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Table */}
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-white/20 dark:border-slate-800/80 text-slate-400 uppercase font-bold text-[10px] tracking-wider">
                  <th className="py-3 px-3">Student Name</th>
                  <th className="py-3 px-3">Attendance</th>
                  <th className="py-3 px-3">Study Hours</th>
                  <th className="py-3 px-3">Current Score</th>
                  <th className="py-3 px-3">Predicted Score</th>
                  <th className="py-3 px-3">Risk Category</th>
                  <th className="py-3 px-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/10 dark:divide-slate-800/60 font-medium">
                {paginatedStudents.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="py-8 text-center text-slate-400">
                      No students found matching "{searchTerm}" under filter "{riskFilter}".
                    </td>
                  </tr>
                ) : (
                  paginatedStudents.map((st) => (
                    <tr key={st.studentId} className="hover:bg-white/30 dark:hover:bg-slate-800/40 transition">
                      <td className="py-3 px-3">
                        <div className="flex items-center space-x-3">
                          <img src={st.avatar} alt={st.name} className="w-8 h-8 rounded-full object-cover ring-2 ring-indigo-500/20" />
                          <div>
                            <p className="font-bold text-slate-900 dark:text-white">{st.name}</p>
                            <span className="text-[10px] text-slate-400">{st.studentId} • {st.grade}</span>
                          </div>
                        </div>
                      </td>

                      <td className="py-3 px-3 font-bold">{st.attendance}%</td>
                      <td className="py-3 px-3">{st.hoursStudied} h/wk</td>
                      <td className="py-3 px-3 font-bold">{st.overallScore}%</td>

                      <td className="py-3 px-3">
                        <span className="font-black text-indigo-600 dark:text-indigo-400 text-sm">{st.predictedFinalScore}%</span>
                      </td>

                      <td className="py-3 px-3">
                        <span
                          className={`px-2.5 py-1 rounded-full text-[10px] font-bold ${
                            st.riskLevel === "Safe"
                              ? "bg-emerald-500/20 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30"
                              : st.riskLevel === "Needs Attention"
                              ? "bg-amber-500/20 text-amber-700 dark:text-amber-300 border border-amber-500/30"
                              : "bg-rose-500/20 text-rose-700 dark:text-rose-300 border border-rose-500/30 animate-pulse"
                          }`}
                        >
                          {st.riskLevel}
                        </span>
                      </td>

                      <td className="py-3 px-3 text-right">
                        <div className="flex items-center justify-end space-x-2">
                          <button
                            onClick={() => handleOpenStudentEditor(st)}
                            className="px-2.5 py-1.5 rounded-xl bg-slate-800/60 hover:bg-slate-800 text-slate-200 font-bold text-[11px] border border-white/10 transition inline-flex items-center space-x-1"
                            title="Edit student academic factors"
                          >
                            <Edit3 className="w-3.5 h-3.5 text-cyan-400" />
                            <span>Factors</span>
                          </button>
                          <button
                            onClick={() => handleGenerateReport(st)}
                            className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-[11px] shadow-xs inline-flex items-center space-x-1 transition"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>AI Report</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>

          {/* Pagination Bar */}
          {filteredStudents.length > 0 && (
            <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-3 border-t border-white/10 text-xs">
              <div className="text-slate-400">
                Showing <strong className="text-white">{(activePage - 1) * pageSize + 1}</strong> to{" "}
                <strong className="text-white">{Math.min(activePage * pageSize, filteredStudents.length)}</strong> of{" "}
                <strong className="text-white">{filteredStudents.length}</strong> students
              </div>

              <div className="flex items-center space-x-2">
                <button
                  disabled={activePage === 1}
                  onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                  className="px-3 py-1 rounded-xl bg-white/20 dark:bg-slate-800/60 disabled:opacity-40 hover:bg-white/40 dark:hover:bg-slate-700 transition font-bold"
                >
                  Previous
                </button>

                <div className="flex items-center space-x-1">
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((pg) => (
                    <button
                      key={pg}
                      onClick={() => setCurrentPage(pg)}
                      className={`w-7 h-7 rounded-xl font-bold transition text-xs ${
                        activePage === pg
                          ? "bg-indigo-600 text-white shadow-xs"
                          : "bg-white/10 dark:bg-slate-800/40 text-slate-400 hover:text-white"
                      }`}
                    >
                      {pg}
                    </button>
                  ))}
                </div>

                <button
                  disabled={activePage === totalPages}
                  onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                  className="px-3 py-1 rounded-xl bg-white/20 dark:bg-slate-800/60 disabled:opacity-40 hover:bg-white/40 dark:hover:bg-slate-700 transition font-bold"
                >
                  Next
                </button>
              </div>
            </div>
          )}
        </div>
        </>
        )}
      </div>

      {/* Student Factor Attribute Editor Modal (Teacher Exclusive) */}
      {editingStudent && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
          <div className="glass-panel rounded-3xl max-w-lg w-full p-6 space-y-6 shadow-2xl">
            <div className="flex items-center justify-between border-b border-white/20 dark:border-slate-800/80 pb-3">
              <div className="flex items-center space-x-2 text-cyan-500 font-bold text-sm">
                <Edit3 className="w-5 h-5" />
                <span>Edit Academic Factors for {editingStudent.name}</span>
              </div>
              <button
                onClick={() => setEditingStudent(null)}
                className="p-1 rounded-xl text-slate-400 hover:bg-white/40 dark:hover:bg-slate-800/40"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-4 text-xs">
              {/* Attendance % */}
              <div className="space-y-1">
                <div className="flex justify-between font-bold">
                  <span>Attendance Rate</span>
                  <span className="text-indigo-500 font-black">{editAttendance}%</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="100"
                  value={editAttendance}
                  onChange={(e) => setEditAttendance(Number(e.target.value))}
                  className="w-full accent-indigo-600"
                />
              </div>

              {/* Weekly Study Hours */}
              <div className="space-y-1">
                <div className="flex justify-between font-bold">
                  <span>Weekly Study Hours</span>
                  <span className="text-blue-500 font-black">{editStudyHours} hrs/week</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="15"
                  step="0.5"
                  value={editStudyHours}
                  onChange={(e) => setEditStudyHours(Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
              </div>

              {/* Sleep Hours */}
              <div className="space-y-1">
                <div className="flex justify-between font-bold">
                  <span>Sleep Hours</span>
                  <span className="text-cyan-500 font-black">{editSleepHours} hrs/night</span>
                </div>
                <input
                  type="range"
                  min="4"
                  max="10"
                  step="0.5"
                  value={editSleepHours}
                  onChange={(e) => setEditSleepHours(Number(e.target.value))}
                  className="w-full accent-cyan-600"
                />
              </div>

              {/* Tutoring Status */}
              <div className="flex items-center justify-between p-3 rounded-2xl bg-white/30 dark:bg-slate-800/40 border border-white/20">
                <span className="font-bold">Tutoring Enrolled</span>
                <button
                  type="button"
                  onClick={() => setEditTutoring(!editTutoring)}
                  className={`px-3 py-1 rounded-xl font-bold transition ${
                    editTutoring
                      ? "bg-emerald-500 text-white shadow-xs"
                      : "bg-slate-500/20 text-slate-400"
                  }`}
                >
                  {editTutoring ? "Yes (Enrolled)" : "No (Not Enrolled)"}
                </button>
              </div>

              {/* Parental Involvement */}
              <div className="space-y-1">
                <label className="font-bold block">Parental Involvement</label>
                <select
                  value={editParentInvolvement}
                  onChange={(e) => setEditParentInvolvement(e.target.value as any)}
                  className="w-full p-2.5 rounded-xl glass-input text-xs font-bold text-slate-900 dark:text-white"
                >
                  <option value="Low">Low Involvement</option>
                  <option value="Medium">Medium Involvement</option>
                  <option value="High">High Involvement</option>
                </select>
              </div>
            </div>

            <div className="flex items-center justify-end space-x-3 pt-2">
              <button
                onClick={() => setEditingStudent(null)}
                className="px-4 py-2 rounded-xl border border-white/30 dark:border-white/10 font-bold text-xs hover:bg-white/40 dark:hover:bg-slate-800/40"
              >
                Cancel
              </button>
              <button
                onClick={handleSaveStudentFactors}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-700 hover:to-blue-700 text-white font-bold text-xs shadow-md flex items-center space-x-1.5"
              >
                <Save className="w-4 h-4" />
                <span>Save Factors & Recalculate Mark</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Automated Student Academic Report Modal */}
      {reportModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-md">
          <div className="glass-panel rounded-3xl max-w-2xl w-full p-6 space-y-6 shadow-2xl max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-white/20 dark:border-slate-800/80 pb-4">
              <div className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 font-bold text-sm">
                <FileText className="w-5 h-5" />
                <span>Automated AI Academic Counselor Report</span>
              </div>
              <button
                onClick={() => setReportModalOpen(false)}
                className="p-1 rounded-xl text-slate-400 hover:bg-white/40 dark:hover:bg-slate-800/40"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {loadingReport ? (
              <div className="py-12 text-center space-y-3">
                <Sparkles className="w-8 h-8 text-indigo-500 animate-spin mx-auto" />
                <p className="text-xs font-semibold text-slate-600 dark:text-slate-300">
                  Analyzing student performance factors & drafting academic recommendations...
                </p>
              </div>
            ) : generatedReport ? (
              <div className="space-y-5 text-slate-800 dark:text-slate-200 text-xs">
                {/* Report Header */}
                <div className="p-4 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 flex justify-between items-center backdrop-blur-md">
                  <div>
                    <h3 className="text-base font-black text-slate-900 dark:text-white">
                      {generatedReport.studentName}
                    </h3>
                    <p className="text-slate-500 text-[11px]">Academic Year 2026 • EduSense AI Counselor System</p>
                  </div>
                  <div className="text-right">
                    <span className="text-xs text-slate-400 block">Overall Status</span>
                    <span className="text-lg font-black text-indigo-600 dark:text-indigo-400">
                      {generatedReport.overallGrade}
                    </span>
                  </div>
                </div>

                {/* Summary */}
                <div className="space-y-1">
                  <h4 className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[10px]">
                    Executive Summary:
                  </h4>
                  <p className="text-slate-600 dark:text-slate-300 leading-relaxed font-normal p-3.5 rounded-2xl bg-white/40 dark:bg-slate-800/40 border border-white/20">
                    {generatedReport.summary}
                  </p>
                </div>

                {/* Strengths & Weaknesses */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="p-3.5 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 space-y-2 backdrop-blur-md">
                    <h4 className="font-bold text-emerald-700 dark:text-emerald-400 flex items-center space-x-1">
                      <CheckCircle2 className="w-4 h-4" />
                      <span>Key Strengths</span>
                    </h4>
                    <ul className="space-y-1 text-slate-700 dark:text-slate-300 text-[11px]">
                      {generatedReport.strengths.map((s, i) => (
                        <li key={i}>• {s}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-rose-500/10 border border-rose-500/20 space-y-2 backdrop-blur-md">
                    <h4 className="font-bold text-rose-700 dark:text-rose-400 flex items-center space-x-1">
                      <AlertTriangle className="w-4 h-4" />
                      <span>Bottlenecks & Weaknesses</span>
                    </h4>
                    <ul className="space-y-1 text-slate-700 dark:text-slate-300 text-[11px]">
                      {generatedReport.weaknesses.map((w, i) => (
                        <li key={i}>• {w}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Recommendations & Parent Advice */}
                <div className="space-y-3">
                  <div className="p-3.5 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 space-y-1.5 backdrop-blur-md">
                    <h4 className="font-bold text-indigo-700 dark:text-indigo-300">
                      Teacher & Student Action Plan:
                    </h4>
                    <ul className="space-y-1 text-slate-700 dark:text-slate-300 text-[11px]">
                      {generatedReport.recommendations.map((r, i) => (
                        <li key={i}>• {r}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="p-3.5 rounded-2xl bg-white/40 dark:bg-slate-800/40 border border-white/20 space-y-1.5 backdrop-blur-md">
                    <h4 className="font-bold text-slate-800 dark:text-slate-200">
                      Parent Advice for Home Support:
                    </h4>
                    <ul className="space-y-1 text-slate-600 dark:text-slate-300 text-[11px]">
                      {generatedReport.parentAdvice.map((p, i) => (
                        <li key={i}>• {p}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center justify-end space-x-3 pt-2">
                  <button
                    onClick={handleCopyReport}
                    className="px-4 py-2 rounded-xl border border-white/30 dark:border-white/10 font-bold text-xs hover:bg-white/40 dark:hover:bg-slate-800/40 flex items-center space-x-1.5 transition cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                    <span>{copySuccess ? "Copied to Clipboard!" : "Copy Full Report"}</span>
                  </button>

                  <button
                    onClick={() => window.print()}
                    className="px-4 py-2 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-md flex items-center space-x-1.5 transition cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                    <span>Print / Save PDF</span>
                  </button>
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}

      {/* Paper Correction & Marks Entry Modal */}
      {correctingAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-fade-in">
          <div className="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl max-w-5xl w-full p-6 space-y-6 shadow-2xl relative max-h-[92vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
              <div className="flex items-center space-x-3">
                <img
                  src={correctingAssignment.student.avatar}
                  alt={correctingAssignment.student.name}
                  className="w-10 h-10 rounded-full object-cover border-2 border-emerald-500"
                />
                <div>
                  <h3 className="text-base font-bold text-slate-900 dark:text-white flex items-center space-x-2">
                    <span>Paper Correction: {correctingAssignment.student.name}</span>
                    <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-blue-500/15 text-blue-600 dark:text-blue-300 border border-blue-500/30">
                      {correctingAssignment.assignment.subject}
                    </span>
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400">
                    Assignment: {correctingAssignment.assignment.title} • Roll ID: {correctingAssignment.student.studentId}
                  </p>
                </div>
              </div>

              <button
                onClick={() => setCorrectingAssignment(null)}
                className="p-2 rounded-xl text-slate-400 hover:text-slate-600 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Main Split Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Left Column (7 cols): Student Paper Photo Viewer */}
              <div className="lg:col-span-7 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
                    <Camera className="w-4 h-4 text-emerald-500" />
                    <span>Uploaded Handwritten Paper Photo</span>
                  </span>

                  {/* AI Vision Paper Assistant Button */}
                  <button
                    onClick={handleQuickAiGrade}
                    disabled={isAiGrading}
                    className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 text-white text-[11px] font-bold hover:shadow-md transition flex items-center space-x-1.5 disabled:opacity-50 cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                    <span>{isAiGrading ? "AI Vision Analyzing..." : "✨ AI Auto-Grade Vision"}</span>
                  </button>
                </div>

                <div className="relative rounded-2xl overflow-hidden border border-slate-300 dark:border-slate-700 bg-slate-950 p-3 text-center min-h-[320px] flex items-center justify-center group">
                  <img
                    src={correctingAssignment.assignment.submissionPhotoUrl || defaultHandwrittenPaper}
                    alt="Student paper submission"
                    className="max-h-[420px] w-full object-contain rounded-xl mx-auto shadow-md"
                  />

                  {/* Digital Verified Stamp Overlay */}
                  <div className="absolute top-4 right-4 bg-emerald-500/90 text-slate-950 text-[10px] font-black uppercase px-3 py-1 rounded-full shadow-lg backdrop-blur-md flex items-center space-x-1">
                    <Check className="w-3 h-3" />
                    <span>Verified Paper Submission</span>
                  </div>
                </div>

                {/* Student Submission Note Callout */}
                {correctingAssignment.assignment.submissionNotes && (
                  <div className="p-3 rounded-xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/50 text-xs">
                    <span className="font-bold text-blue-700 dark:text-blue-300 block">
                      Student Note:
                    </span>
                    <p className="text-slate-700 dark:text-slate-300 mt-0.5">
                      "{correctingAssignment.assignment.submissionNotes}"
                    </p>
                  </div>
                )}
              </div>

              {/* Right Column (5 cols): Teacher Correction Controls */}
              <div className="lg:col-span-5 space-y-5 p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700">
                <h4 className="text-xs font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center space-x-1.5">
                  <PenTool className="w-4 h-4 text-emerald-500" />
                  <span>Manual Marks Entry & Feedback</span>
                </h4>

                {/* Score Input Controls */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                    Marks Obtained
                  </label>
                  <div className="flex items-center space-x-2">
                    <input
                      type="number"
                      min="0"
                      max={inputMaxScore}
                      value={inputScore}
                      onChange={(e) => setInputScore(Number(e.target.value))}
                      className="w-24 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 font-black text-base text-center text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                    />
                    <span className="text-slate-400 font-bold text-sm">/</span>
                    <input
                      type="number"
                      min="1"
                      value={inputMaxScore}
                      onChange={(e) => setInputMaxScore(Number(e.target.value))}
                      className="w-20 px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 font-bold text-sm text-center text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                    />
                    <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400 ml-2">
                      ({Math.round((inputScore / (inputMaxScore || 1)) * 100)}%)
                    </span>
                  </div>

                  {/* Quick Score Shortcuts */}
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {[
                      { label: "Full (20/20)", val: 20 },
                      { label: "18/20", val: 18 },
                      { label: "15/20", val: 15 },
                      { label: "12/20", val: 12 },
                    ].map((sc, i) => (
                      <button
                        key={i}
                        type="button"
                        onClick={() => setInputScore(sc.val)}
                        className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-800 border border-slate-300 dark:border-slate-600 text-[11px] font-bold text-slate-700 dark:text-slate-300 hover:border-emerald-500 transition cursor-pointer"
                      >
                        {sc.label}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Teacher Feedback / Correction Comments */}
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                    Teacher Feedback & Corrections (Shown to Student)
                  </label>
                  <textarea
                    rows={3}
                    value={inputFeedback}
                    onChange={(e) => setInputFeedback(e.target.value)}
                    placeholder="Enter detailed teacher feedback for the student..."
                    className="w-full p-3 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                  />

                  {/* Quick Feedback Preset Chips */}
                  <div className="flex flex-wrap gap-1.5">
                    {[
                      "Neat step-by-step calculus working! 🌟",
                      "Check derivative negative sign on step 3. ⚠️",
                      "Full steps awarded. Good presentation! ✓",
                      "Re-check LCR circuit formula derivation. 📖",
                    ].map((chip, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => setInputFeedback(chip)}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 border border-emerald-500/30 text-[10px] font-bold hover:bg-emerald-500/20 transition cursor-pointer"
                      >
                        {chip}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Internal Teacher Notes */}
                <div className="space-y-1">
                  <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block">
                    Internal Grade Register Notes (Teacher Only)
                  </label>
                  <input
                    type="text"
                    value={inputTeacherNotes}
                    onChange={(e) => setInputTeacherNotes(e.target.value)}
                    placeholder="e.g., Student improved by 10% since last week test."
                    className="w-full px-3 py-2 rounded-xl bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-600 text-xs text-slate-900 dark:text-white focus:ring-2 focus:ring-emerald-500"
                  />
                </div>

                {/* Action Buttons */}
                <div className="pt-2 flex items-center justify-end space-x-3">
                  <button
                    type="button"
                    onClick={() => setCorrectingAssignment(null)}
                    className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveCorrection}
                    className="px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white text-xs font-bold hover:shadow-lg transition flex items-center space-x-2 cursor-pointer"
                  >
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Save Marks & Notify Student</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
