import React, { useState } from "react";
import { StudyPlan } from "../types";
import { generateStudyPlan } from "../services/aiService";
import { getAccessToken, googleSignIn } from "../services/firebaseAuth";
import { createTask, createTaskList } from "../services/googleTasksService";
import {
  Calendar,
  Clock,
  Sparkles,
  BookOpen,
  CheckCircle2,
  Copy,
  Download,
  Flame,
  ArrowRight,
  BrainCircuit,
  CheckSquare,
  Check,
} from "lucide-react";

export const AIStudyPlanner: React.FC = () => {
  const [examDate, setExamDate] = useState("2026-08-15");
  const [dailyHours, setDailyHours] = useState(3.5);
  const [selectedSubjects, setSelectedSubjects] = useState<string[]>([
    "Mathematics",
    "Physics",
    "Chemistry",
    "Biology",
  ]);
  const [weakTopics, setWeakTopics] = useState("Algebraic Equations, Kinematics, Stoichiometry");

  const [loading, setLoading] = useState(false);
  const [studyPlan, setStudyPlan] = useState<StudyPlan | null>(null);
  const [copied, setCopied] = useState(false);
  const [syncingTasks, setSyncingTasks] = useState(false);
  const [tasksSynced, setTasksSynced] = useState(false);
  const [syncError, setSyncError] = useState<string | null>(null);

  const handleSyncToGoogleTasks = async () => {
    if (!studyPlan) return;
    setSyncingTasks(true);
    setSyncError(null);

    try {
      let token = getAccessToken();
      if (!token) {
        const authRes = await googleSignIn();
        if (!authRes?.accessToken) {
          throw new Error("Could not authenticate with Google.");
        }
        token = authRes.accessToken;
      }

      // Create a dedicated list for this study plan
      const newList = await createTaskList(token, `Study Plan (Exam: ${examDate})`);

      // Add tasks for each day slot
      for (const day of studyPlan.timetable) {
        for (const slot of day.slots) {
          await createTask(token, newList.id, {
            title: `[${day.day}] ${slot.subject}: ${slot.topic}`,
            notes: `Type: ${slot.type} | Allocated Time: ${slot.time}\nTarget Exam Date: ${examDate}`,
          });
        }
      }

      setTasksSynced(true);
      setTimeout(() => setTasksSynced(false), 5000);
    } catch (err: any) {
      console.error(err);
      setSyncError(err.message || "Failed to sync tasks to Google Tasks.");
    } finally {
      setSyncingTasks(false);
    }
  };

  const handleGeneratePlan = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStudyPlan(null);

    const plan = await generateStudyPlan(
      examDate,
      dailyHours,
      selectedSubjects,
      weakTopics.split(",").map((s) => s.trim())
    );

    setStudyPlan(plan);
    setLoading(false);
  };

  const handleCopyPlan = () => {
    if (!studyPlan) return;
    const text = `
EDU SENSE AI CUSTOM REVISION TIMETABLE
Target Exam Date: ${examDate}
Daily Study Target: ${dailyHours} hours/day
Strategy: ${studyPlan.strategy}

SCHEDULE:
${studyPlan.timetable
  .map(
    (day) =>
      `\n${day.day.toUpperCase()}:\n` +
      day.slots.map((s) => `  • ${s.time} | ${s.subject}: ${s.topic} (${s.type})`).join("\n")
  )
  .join("\n")}
    `;
    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-100 py-8 px-4 sm:px-6 lg:px-8 transition-colors relative z-10">
      <div className="max-w-5xl mx-auto space-y-8">
        {/* Header */}
        <div className="p-6 rounded-3xl bg-slate-900 dark:bg-slate-900 text-white border border-slate-800 shadow-xl flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center text-white shadow-md shrink-0">
              <Calendar className="w-7 h-7" />
            </div>
            <div className="space-y-1">
              <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">AI Study Schedule & Timetable Generator</h1>
              <p className="text-xs sm:text-sm text-slate-300 font-medium">
                AI creates spaced repetition study schedules based on your target exam date and weak sub-topics
              </p>
            </div>
          </div>
        </div>

        {/* Input Form */}
        <form
          onSubmit={handleGeneratePlan}
          className="p-6 rounded-3xl glass-card space-y-6 shadow-xl"
        >
          <h2 className="text-sm font-bold text-slate-900 dark:text-white uppercase tracking-wider flex items-center space-x-2">
            <BrainCircuit className="w-4 h-4 text-indigo-500" />
            <span>Configure Exam & Study Availability:</span>
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Target Exam Date
              </label>
              <input
                type="date"
                value={examDate}
                onChange={(e) => setExamDate(e.target.value)}
                className="w-full px-3.5 py-2.5 text-xs rounded-xl glass-input text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
                Available Daily Study Hours ({dailyHours} hrs/day)
              </label>
              <input
                type="range"
                min="1"
                max="8"
                step="0.5"
                value={dailyHours}
                onChange={(e) => setDailyHours(Number(e.target.value))}
                className="w-full accent-indigo-600 cursor-pointer h-2 bg-slate-200/50 dark:bg-slate-800/50 rounded-lg mt-3"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 dark:text-slate-300 mb-1">
              Weak Sub-Topics to Prioritize (comma separated)
            </label>
            <input
              type="text"
              value={weakTopics}
              onChange={(e) => setWeakTopics(e.target.value)}
              className="w-full px-3.5 py-2.5 text-xs rounded-xl glass-input text-slate-900 dark:text-white focus:ring-2 focus:ring-indigo-500 focus:outline-hidden"
            />
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 text-white font-bold text-xs shadow-lg transition flex items-center justify-center space-x-2"
          >
            <Sparkles className="w-4 h-4" />
            <span>{loading ? "Generating Optimized AI Timetable..." : "Generate AI Timetable"}</span>
          </button>
        </form>

        {/* Timetable Results */}
        {studyPlan && (
          <div className="p-6 rounded-3xl glass-card space-y-6 shadow-xl">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-white/20 dark:border-slate-800/80 pb-4">
              <div>
                <h3 className="text-base font-bold text-slate-900 dark:text-white">
                  Generated Spaced-Repetition Timetable
                </h3>
                <p className="text-xs text-slate-500 dark:text-slate-400">{studyPlan.strategy}</p>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleSyncToGoogleTasks}
                  disabled={syncingTasks}
                  className={`px-4 py-2 rounded-xl font-bold text-xs flex items-center space-x-2 transition backdrop-blur-md cursor-pointer border ${
                    tasksSynced
                      ? "bg-emerald-600 text-white border-emerald-500 shadow-xs"
                      : "bg-indigo-600 hover:bg-indigo-700 text-white border-indigo-500 shadow-xs"
                  }`}
                >
                  <CheckSquare className="w-4 h-4" />
                  <span>
                    {syncingTasks
                      ? "Syncing to Google Tasks..."
                      : tasksSynced
                      ? "Synced to Google Tasks!"
                      : "Sync to Google Tasks"}
                  </span>
                </button>

                <button
                  onClick={handleCopyPlan}
                  className="px-4 py-2 rounded-xl border border-white/30 dark:border-white/10 font-bold text-xs hover:bg-white/40 dark:hover:bg-slate-800/40 flex items-center space-x-2 transition backdrop-blur-md cursor-pointer text-slate-800 dark:text-slate-100"
                >
                  <Copy className="w-4 h-4 text-indigo-500" />
                  <span>{copied ? "Copied to Clipboard!" : "Copy Schedule"}</span>
                </button>
              </div>
            </div>

            {syncError && (
              <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/80 border border-rose-200 dark:border-rose-800 text-rose-700 dark:text-rose-300 text-xs font-semibold">
                {syncError}
              </div>
            )}

            {/* Daily Schedule Display */}
            <div className="space-y-6">
              {studyPlan.timetable.map((dayObj, dIdx) => (
                <div
                  key={dIdx}
                  className="p-4 rounded-2xl bg-white/40 dark:bg-slate-800/40 border border-white/30 dark:border-white/10 space-y-3 backdrop-blur-md"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-xs text-indigo-600 dark:text-indigo-400 uppercase tracking-wider">
                      {dayObj.day}
                    </span>
                    <span className="text-[10px] text-slate-400 font-medium">
                      {dayObj.slots.length} Slots Allocated
                    </span>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {dayObj.slots.map((slot, sIdx) => (
                      <div
                        key={sIdx}
                        className="p-3.5 rounded-xl bg-white/60 dark:bg-slate-900/60 border border-white/40 dark:border-white/10 text-xs space-y-1 shadow-xs backdrop-blur-md"
                      >
                        <div className="flex items-center justify-between text-slate-500 font-semibold text-[11px]">
                          <span className="flex items-center">
                            <Clock className="w-3.5 h-3.5 mr-1 text-indigo-500" />
                            {slot.time}
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-600 dark:text-indigo-300 font-bold text-[10px] border border-indigo-500/30">
                            {slot.type}
                          </span>
                        </div>
                        <h4 className="font-bold text-slate-900 dark:text-white">
                          {slot.subject}: {slot.topic}
                        </h4>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
