import React, { useState } from "react";
import { SubjectDetail, SubjectPortion } from "../types";
import { getSubjectPortions } from "../data/subjectPortionsData";
import {
  X,
  CheckCircle2,
  Clock,
  BookOpen,
  Target,
  Sparkles,
  Award,
  AlertTriangle,
  ArrowRight,
  BrainCircuit,
  Calendar,
  CheckSquare,
  BarChart3,
  FlaskConical,
  Atom,
  Ruler,
  Laptop,
  FileText,
  Search,
  ChevronDown,
  ChevronUp,
  HelpCircle,
  Lightbulb,
  BookMarked,
  Copy,
  Check,
} from "lucide-react";

interface SubjectPortionsModalProps {
  subject: SubjectDetail;
  studentName?: string;
  onClose: () => void;
  onOpenAiTutor?: (topicPrompt: string) => void;
}

export const SubjectPortionsModal: React.FC<SubjectPortionsModalProps> = ({
  subject,
  studentName = "Student",
  onClose,
  onOpenAiTutor,
}) => {
  const [filterTab, setFilterTab] = useState<"all" | "completed" | "remaining">("all");
  const [viewMode, setViewMode] = useState<"portions" | "notes-reader">("portions");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [expandedNotesId, setExpandedNotesId] = useState<string | null>(null);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const portions: SubjectPortion[] =
    subject.portions && subject.portions.length > 0
      ? subject.portions
      : getSubjectPortions(subject.name);

  const completedPortions = portions.filter((p) => p.status === "Completed");
  const remainingPortions = portions.filter((p) => p.status !== "Completed");

  const completionPct = Math.round((completedPortions.length / portions.length) * 100) || 0;

  const filteredByTab =
    filterTab === "completed"
      ? completedPortions
      : filterTab === "remaining"
      ? remainingPortions
      : portions;

  const displayedPortions = filteredByTab.filter((item) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    const matchTopic = item.topicName.toLowerCase().includes(q);
    const matchChapter = item.chapter.toLowerCase().includes(q);
    const matchNotes = item.notes?.toLowerCase().includes(q);
    const matchKeyPoints = item.detailedNotes?.keyPoints.some((k) => k.toLowerCase().includes(q));
    const matchFormulas = item.detailedNotes?.formulasOrDefinitions?.some((f) =>
      f.toLowerCase().includes(q)
    );
    return matchTopic || matchChapter || matchNotes || matchKeyPoints || matchFormulas;
  });

  const getSubjectIcon = (subjectName: string, className = "w-6 h-6") => {
    const s = subjectName.toLowerCase();
    if (s.includes("math")) return <Ruler className={className} />;
    if (s.includes("chem")) return <FlaskConical className={className} />;
    if (s.includes("computer") || s.includes("cs")) return <Laptop className={className} />;
    if (s.includes("physic")) return <Atom className={className} />;
    if (s.includes("english") || s.includes("lit")) return <BookOpen className={className} />;
    return <BookOpen className={className} />;
  };

  const handleCopyNotes = (item: SubjectPortion) => {
    const textToCopy = `[${subject.name} - ${item.chapter}] ${item.topicName}\n\nSUMMARY:\n${
      item.detailedNotes?.summary || item.notes
    }\n\nKEY POINTS:\n${
      item.detailedNotes?.keyPoints.map((k) => `• ${k}`).join("\n") || "N/A"
    }\n\nFORMULAS & DEFINITIONS:\n${
      item.detailedNotes?.formulasOrDefinitions?.map((f) => `• ${f}`).join("\n") || "N/A"
    }\n\nBOARD EXAM TIP:\n${item.detailedNotes?.examTips || "N/A"}`;

    navigator.clipboard.writeText(textToCopy);
    setCopiedId(item.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-slate-950/70 backdrop-blur-md animate-fadeIn">
      <div className="bg-white dark:bg-slate-900 max-w-4xl w-full rounded-[28px] p-5 sm:p-7 space-y-5 shadow-2xl border border-slate-200 dark:border-slate-800 max-h-[92vh] overflow-y-auto custom-scrollbar relative">
        {/* Modal Header */}
        <div className="flex items-start justify-between border-b border-slate-200 dark:border-slate-800 pb-4">
          <div className="flex items-center space-x-3.5">
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-md ${subject.color || 'bg-[#2563EB]'}`}>
              {getSubjectIcon(subject.name, "w-6 h-6")}
            </div>
            <div>
              <div className="flex items-center space-x-2">
                <h2 className="text-xl font-black text-[#1F2937] dark:text-white tracking-tight">
                  {subject.name} Notes & Syllabus
                </h2>
                <span className="text-xs font-bold px-3 py-0.5 rounded-full bg-[#EFF6FF] text-[#2563EB] border border-[#2563EB]/20">
                  {subject.code}
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                Detailed notes & syllabus breakdown for every lesson • {studentName}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-full bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-500 dark:text-slate-300 transition cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* View Switcher: Portions vs Full Notes Reader */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-100 dark:bg-slate-800/60 p-1.5 rounded-2xl border border-slate-200/80 dark:border-slate-700/60">
          <div className="flex items-center space-x-1 w-full sm:w-auto">
            <button
              onClick={() => setViewMode("portions")}
              className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 cursor-pointer ${
                viewMode === "portions"
                  ? "bg-[#2563EB] text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-blue-600"
              }`}
            >
              <BarChart3 className="w-4 h-4" />
              <span>Portions & Notes Overview</span>
            </button>

            <button
              onClick={() => setViewMode("notes-reader")}
              className={`flex-1 sm:flex-initial px-4 py-2 rounded-xl text-xs font-bold transition flex items-center justify-center space-x-2 cursor-pointer ${
                viewMode === "notes-reader"
                  ? "bg-[#2563EB] text-white shadow-sm"
                  : "text-slate-600 dark:text-slate-300 hover:text-blue-600"
              }`}
            >
              <FileText className="w-4 h-4 text-amber-300" />
              <span>Full Subject Notes Library ({portions.length} Lessons)</span>
            </button>
          </div>

          {/* Search Box */}
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-2.5 text-slate-400" />
            <input
              type="text"
              placeholder="Search notes & formulas..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-8 pr-3 py-1.5 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-xs text-slate-800 dark:text-slate-200 placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        {/* Current Performance & Diagnostic Banner */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Current Score</span>
            <div className="text-2xl font-black text-slate-900 dark:text-white">{subject.currentScore}%</div>
            <span className="text-[10px] text-emerald-500 font-bold">Predicted Target: {subject.predictedScore}%</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Notes & Lessons</span>
            <div className="text-2xl font-black text-blue-600 dark:text-blue-400">
              {portions.length} Lessons Covered
            </div>
            <span className="text-[10px] text-slate-400">All NCERT/Board Chapters Included</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-white dark:bg-slate-800/70 border border-slate-200 dark:border-slate-700 flex flex-col justify-between space-y-1">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider">Syllabus Mastery</span>
            <div className="text-2xl font-black text-emerald-600 dark:text-emerald-400">{completionPct}%</div>
            <span className="text-[10px] text-slate-400">{completedPortions.length} Completed • {remainingPortions.length} Remaining</span>
          </div>
        </div>

        {/* AI Diagnostic Alert if present */}
        {subject.weaknessDiagnostic && (
          <div className="p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-xs space-y-1">
            <div className="flex items-center space-x-2 font-bold text-amber-700 dark:text-amber-300">
              <BrainCircuit className="w-4 h-4 text-amber-500" />
              <span>AI Weakness Diagnostic Alert:</span>
            </div>
            <p className="text-slate-700 dark:text-slate-300 text-xs italic">
              "{subject.weaknessDiagnostic}"
            </p>
          </div>
        )}

        {/* FILTER TAB BAR (for Portions view mode) */}
        {viewMode === "portions" && (
          <div className="flex rounded-2xl bg-slate-100 dark:bg-slate-800 p-1 border border-slate-200 dark:border-slate-700">
            <button
              onClick={() => setFilterTab("all")}
              className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition cursor-pointer ${
                filterTab === "all"
                  ? "bg-[#2563EB] text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              All Lessons ({portions.length})
            </button>

            <button
              onClick={() => setFilterTab("completed")}
              className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition flex items-center justify-center space-x-1 cursor-pointer ${
                filterTab === "completed"
                  ? "bg-emerald-600 text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-300" />
              <span>Completed ({completedPortions.length})</span>
            </button>

            <button
              onClick={() => setFilterTab("remaining")}
              className={`flex-1 py-1.5 text-xs font-bold rounded-xl transition flex items-center justify-center space-x-1 cursor-pointer ${
                filterTab === "remaining"
                  ? "bg-amber-600 text-white shadow-xs"
                  : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
              }`}
            >
              <Clock className="w-3.5 h-3.5 text-amber-300" />
              <span>Remaining ({remainingPortions.length})</span>
            </button>
          </div>
        )}

        {/* MAIN CONTENT AREA */}
        {viewMode === "portions" ? (
          /* PORTIONS TABLE WITH EXPLICIT DETAILED NOTES COLUMN */
          <div className="space-y-3">
            {displayedPortions.length === 0 ? (
              <div className="p-8 text-center text-slate-500 text-xs">
                No lessons found matching "{searchQuery}"
              </div>
            ) : (
              displayedPortions.map((item) => {
                const isCompleted = item.status === "Completed";
                const isInProgress = item.status === "In Progress";
                const isExpanded = expandedNotesId === item.id;

                return (
                  <div
                    key={item.id}
                    className={`p-4 rounded-2xl border transition-all duration-200 ${
                      isCompleted
                        ? "bg-emerald-50/50 dark:bg-emerald-950/20 border-emerald-200 dark:border-emerald-800/40"
                        : isInProgress
                        ? "bg-amber-50/50 dark:bg-amber-950/20 border-amber-200 dark:border-amber-800/40"
                        : "bg-white dark:bg-slate-800/50 border-slate-200 dark:border-slate-700"
                    }`}
                  >
                    {/* Header Row */}
                    <div className="flex flex-col md:flex-row md:items-start justify-between gap-3">
                      <div className="flex items-start space-x-3 flex-1">
                        <div
                          className={`w-8 h-8 rounded-xl flex items-center justify-center shrink-0 mt-0.5 ${
                            isCompleted
                              ? "bg-emerald-500/20 text-emerald-600 dark:text-emerald-400 border border-emerald-500/30"
                              : isInProgress
                              ? "bg-amber-500/20 text-amber-600 dark:text-amber-400 border border-amber-500/30"
                              : "bg-slate-200 dark:bg-slate-700 text-slate-500"
                          }`}
                        >
                          {isCompleted ? (
                            <CheckCircle2 className="w-4 h-4" />
                          ) : (
                            <Clock className="w-4 h-4" />
                          )}
                        </div>

                        <div className="space-y-1 flex-1">
                          <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                            <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-md uppercase tracking-wider bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200">
                              {item.chapter}
                            </span>
                            <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                              {item.topicName}
                            </h4>
                          </div>

                          {/* NOTES COLUMN - PROMINENT DISPLAY */}
                          <div className="mt-2 p-3 rounded-xl bg-slate-50 dark:bg-slate-900/80 border border-slate-200/80 dark:border-slate-700/80 space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-[11px] font-bold text-[#2563EB] dark:text-blue-400 flex items-center space-x-1">
                                <FileText className="w-3.5 h-3.5" />
                                <span>Subject Lesson Notes:</span>
                              </span>

                              <div className="flex items-center space-x-2">
                                <button
                                  onClick={() => handleCopyNotes(item)}
                                  className="text-[10px] font-bold text-slate-500 hover:text-slate-800 dark:hover:text-slate-200 flex items-center space-x-1 cursor-pointer"
                                  title="Copy lesson notes to clipboard"
                                >
                                  {copiedId === item.id ? (
                                    <>
                                      <Check className="w-3 h-3 text-emerald-500" />
                                      <span className="text-emerald-500">Copied</span>
                                    </>
                                  ) : (
                                    <>
                                      <Copy className="w-3 h-3" />
                                      <span>Copy Notes</span>
                                    </>
                                  )}
                                </button>

                                <button
                                  onClick={() =>
                                    setExpandedNotesId(isExpanded ? null : item.id)
                                  }
                                  className="text-[10px] font-bold px-2 py-0.5 rounded-lg bg-blue-100 dark:bg-blue-950 text-blue-700 dark:text-blue-300 hover:bg-blue-200 transition flex items-center space-x-1 cursor-pointer"
                                >
                                  <span>{isExpanded ? "Hide Details" : "View Detailed Notes"}</span>
                                  {isExpanded ? (
                                    <ChevronUp className="w-3 h-3" />
                                  ) : (
                                    <ChevronDown className="w-3 h-3" />
                                  )}
                                </button>
                              </div>
                            </div>

                            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
                              {item.notes}
                            </p>

                            {/* EXPANDABLE DETAILED NOTES SECTION */}
                            {isExpanded && item.detailedNotes && (
                              <div className="pt-3 border-t border-slate-200 dark:border-slate-800 space-y-3 animate-fadeIn">
                                {/* Summary */}
                                <div className="p-2.5 rounded-lg bg-white dark:bg-slate-800 text-xs text-slate-700 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60">
                                  <strong className="text-blue-600 dark:text-blue-400 font-bold block mb-1">
                                    📌 Core Summary:
                                  </strong>
                                  {item.detailedNotes.summary}
                                </div>

                                {/* Key Points */}
                                <div>
                                  <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 block mb-1">
                                    🔹 Key Concepts & Definitions:
                                  </span>
                                  <ul className="space-y-1 pl-2">
                                    {item.detailedNotes.keyPoints.map((kp, idx) => (
                                      <li
                                        key={idx}
                                        className="text-xs text-slate-600 dark:text-slate-300 flex items-start space-x-1.5"
                                      >
                                        <span className="text-blue-500 font-bold">•</span>
                                        <span>{kp}</span>
                                      </li>
                                    ))}
                                  </ul>
                                </div>

                                {/* Formulas */}
                                {item.detailedNotes.formulasOrDefinitions && (
                                  <div className="p-2.5 rounded-xl bg-blue-50/70 dark:bg-blue-950/40 border border-blue-200/60 dark:border-blue-900/40">
                                    <span className="text-[11px] font-bold text-blue-700 dark:text-blue-300 flex items-center space-x-1 mb-1">
                                      <Lightbulb className="w-3.5 h-3.5" />
                                      <span>Important Formulas & Equations:</span>
                                    </span>
                                    <div className="space-y-1">
                                      {item.detailedNotes.formulasOrDefinitions.map(
                                        (form, idx) => (
                                          <code
                                            key={idx}
                                            className="block text-xs font-mono font-semibold text-blue-900 dark:text-blue-200 bg-white dark:bg-slate-900 px-2 py-1 rounded-md border border-blue-200 dark:border-blue-800/50"
                                          >
                                            {form}
                                          </code>
                                        )
                                      )}
                                    </div>
                                  </div>
                                )}

                                {/* Exam Tip */}
                                {item.detailedNotes.examTips && (
                                  <div className="p-2.5 rounded-xl bg-amber-50/70 dark:bg-amber-950/40 border border-amber-200/60 dark:border-amber-900/40 text-xs text-amber-900 dark:text-amber-200">
                                    <strong className="font-bold flex items-center space-x-1 text-amber-700 dark:text-amber-300 mb-0.5">
                                      <Award className="w-3.5 h-3.5" />
                                      <span>Board Exam High Yield Tip:</span>
                                    </strong>
                                    {item.detailedNotes.examTips}
                                  </div>
                                )}

                                {/* Practice Questions */}
                                {item.detailedNotes.practiceQuestions && (
                                  <div>
                                    <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200 block mb-1">
                                      ❓ Sample Board Exam Practice Questions:
                                    </span>
                                    <div className="space-y-1.5">
                                      {item.detailedNotes.practiceQuestions.map((pq, idx) => (
                                        <div
                                          key={idx}
                                          className="p-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-700 dark:text-slate-300"
                                        >
                                          <strong className="text-slate-900 dark:text-white">
                                            Q{idx + 1}:{" "}
                                          </strong>
                                          {pq}
                                        </div>
                                      ))}
                                    </div>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        </div>
                      </div>

                      {/* Right Badges & AI Practice */}
                      <div className="flex md:flex-col items-center md:items-end justify-between md:justify-start gap-2 shrink-0">
                        {isCompleted ? (
                          <span className="px-2.5 py-1 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-300 text-xs font-bold border border-emerald-300 dark:border-emerald-800">
                            {item.masteryScore}% Mastery
                          </span>
                        ) : (
                          <span className="px-2.5 py-1 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-700 dark:text-amber-300 text-xs font-bold border border-amber-300 dark:border-amber-800">
                            {item.status}
                          </span>
                        )}

                        {onOpenAiTutor && (
                          <button
                            onClick={() =>
                              onOpenAiTutor(
                                `Help me revise ${item.topicName} (${item.chapter}) in ${subject.name}. Explain the main formulas, show 2 key examples, and quiz me.`
                              )
                            }
                            className="px-3 py-1.5 rounded-xl bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-xs shadow-xs transition flex items-center space-x-1 cursor-pointer"
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Ask AI Tutor</span>
                          </button>
                        )}
                      </div>
                    </div>
                  </div>
                );
              })
            )}
          </div>
        ) : (
          /* FULL SUBJECT NOTES LIBRARY VIEW MODE */
          <div className="space-y-4">
            <div className="p-3.5 rounded-2xl bg-blue-50 dark:bg-blue-950/40 border border-blue-200 dark:border-blue-900/40 flex items-center justify-between text-xs text-blue-900 dark:text-blue-200">
              <div className="flex items-center space-x-2">
                <BookMarked className="w-4 h-4 text-[#2563EB]" />
                <span className="font-semibold">
                  Viewing full revision notes library for {subject.name} ({displayedPortions.length} chapters)
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4">
              {displayedPortions.map((item) => (
                <div
                  key={item.id}
                  className="p-5 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-xs space-y-3"
                >
                  <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-700 pb-2">
                    <div className="flex items-center space-x-2">
                      <span className="px-2.5 py-0.5 rounded-md bg-[#2563EB] text-white text-[10px] font-extrabold uppercase">
                        {item.chapter}
                      </span>
                      <h3 className="text-base font-extrabold text-slate-900 dark:text-white">
                        {item.topicName}
                      </h3>
                    </div>

                    <button
                      onClick={() => handleCopyNotes(item)}
                      className="px-3 py-1 rounded-xl bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 text-xs font-bold text-slate-700 dark:text-slate-200 transition flex items-center space-x-1 cursor-pointer"
                    >
                      {copiedId === item.id ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-emerald-500" />
                          <span className="text-emerald-500">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" />
                          <span>Copy Chapter Notes</span>
                        </>
                      )}
                    </button>
                  </div>

                  {/* Summary */}
                  <div className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                    {item.detailedNotes?.summary || item.notes}
                  </div>

                  {/* Key Concepts */}
                  {item.detailedNotes?.keyPoints && (
                    <div className="space-y-1.5">
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white flex items-center space-x-1">
                        <CheckSquare className="w-3.5 h-3.5 text-[#2563EB]" />
                        <span>Key Concepts & Formula Rules:</span>
                      </h4>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                        {item.detailedNotes.keyPoints.map((kp, idx) => (
                          <div
                            key={idx}
                            className="p-2 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200/70 dark:border-slate-700/70 text-xs text-slate-700 dark:text-slate-300"
                          >
                            <span className="text-blue-500 font-bold mr-1">•</span>
                            {kp}
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Formulas */}
                  {item.detailedNotes?.formulasOrDefinitions && (
                    <div className="p-3 rounded-xl bg-blue-50/70 dark:bg-blue-950/30 border border-blue-200 dark:border-blue-900/40 space-y-1.5">
                      <h4 className="text-xs font-bold text-blue-900 dark:text-blue-300 flex items-center space-x-1">
                        <Lightbulb className="w-3.5 h-3.5 text-blue-600" />
                        <span>Core Formulas & Equations:</span>
                      </h4>
                      <div className="flex flex-wrap gap-2">
                        {item.detailedNotes.formulasOrDefinitions.map((form, idx) => (
                          <span
                            key={idx}
                            className="px-2.5 py-1 rounded-lg bg-white dark:bg-slate-900 text-xs font-mono font-bold text-blue-700 dark:text-blue-300 border border-blue-200 dark:border-blue-800"
                          >
                            {form}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Exam Tip */}
                  {item.detailedNotes?.examTips && (
                    <div className="p-3 rounded-xl bg-amber-50/70 dark:bg-amber-950/30 border border-amber-200 dark:border-amber-900/40 text-xs text-amber-900 dark:text-amber-200 font-medium">
                      <strong className="font-bold text-amber-800 dark:text-amber-300 flex items-center space-x-1 mb-1">
                        <Award className="w-3.5 h-3.5" />
                        <span>Board Exam Tip:</span>
                      </strong>
                      {item.detailedNotes.examTips}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Modal Bottom Actions */}
        <div className="pt-2 flex flex-col sm:flex-row items-center justify-between gap-3 border-t border-slate-200 dark:border-slate-800">
          <div className="text-xs text-slate-500 flex items-center space-x-1.5">
            <Sparkles className="w-4 h-4 text-blue-500 shrink-0" />
            <span>PIXO AI maintains detailed, NCERT-verified lesson notes for every subject.</span>
          </div>

          <div className="flex items-center space-x-2 w-full sm:w-auto justify-end">
            <button
              onClick={onClose}
              className="px-5 py-2.5 rounded-2xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 font-bold text-xs transition cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
