import React, { useState } from "react";
import {
  BrainCircuit,
  GraduationCap,
  Users,
  UserCheck,
  ShieldCheck,
  ArrowRight,
  Lock,
  Shield,
  Zap,
  Mail,
  Sparkles,
  Presentation,
  CheckCircle2,
} from "lucide-react";
import { UserRole, StudentFullProfile } from "../types";

interface LoginPageProps {
  students: StudentFullProfile[];
  setCurrentView: (v: string) => void;
  setUserRole: (role: UserRole) => void;
  setActiveStudentIndex: (idx: number) => void;
}

export const LoginPage: React.FC<LoginPageProps> = ({
  students,
  setCurrentView,
  setUserRole,
  setActiveStudentIndex,
}) => {
  const [activeTab, setActiveTab] = useState<UserRole>("student");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("••••••••••••");
  const [showEmailForm, setShowEmailForm] = useState(false);

  const findStudentIndex = (query: string): number => {
    const q = query.trim().toLowerCase();
    if (!q) return 0;
    const idx = students.findIndex(
      (st) =>
        st.email.toLowerCase().includes(q) ||
        st.studentId.toLowerCase().includes(q) ||
        st.name.toLowerCase().includes(q) ||
        q.includes(st.name.toLowerCase())
    );
    return idx >= 0 ? idx : 0;
  };

  const currentStudentIdx = findStudentIndex(email);
  const matchedStudent = students[currentStudentIdx] || students[0];

  const derivedStudentName = (() => {
    if (!email.trim()) return "";
    const q = email.trim().toLowerCase();
    const match = students.find(
      (s) =>
        s.email.toLowerCase().includes(q) ||
        s.studentId.toLowerCase().includes(q) ||
        s.name.toLowerCase().includes(q) ||
        q.includes(s.name.toLowerCase())
    );
    if (match) return match.name;
    const handle = email.split("@")[0].replace(/[._]/g, " ").trim();
    if (handle) {
      return handle
        .split(" ")
        .map((w) => w.charAt(0).toUpperCase() + w.slice(1))
        .join(" ");
    }
    return matchedStudent?.name || "Student";
  })();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setUserRole(activeTab);
    if (activeTab === "student") {
      const idx = findStudentIndex(email);
      setActiveStudentIndex(idx);
      setCurrentView("student-dash");
    } else if (activeTab === "teacher") {
      setCurrentView("teacher-dash");
    } else {
      const idx = findStudentIndex(email);
      setActiveStudentIndex(idx);
      setCurrentView("parent-dash");
    }
  };

  const handleQuickDemo = (role: UserRole, studentIndex: number = 0) => {
    setUserRole(role);
    setActiveStudentIndex(studentIndex);
    if (role === "student") setCurrentView("student-dash");
    else if (role === "teacher") setCurrentView("teacher-dash");
    else setCurrentView("parent-dash");
  };

  return (
    <div className="min-h-screen py-10 px-4 sm:px-6 lg:px-8 flex items-center justify-center transition-colors relative z-10 bg-[#F4F6FB] dark:bg-slate-950 font-sans">
      <div className="max-w-3xl w-full space-y-8 bg-white dark:bg-slate-900 p-6 sm:p-10 rounded-[32px] border border-purple-100/60 dark:border-slate-800 shadow-[0_20px_50px_-10px_rgba(79,70,229,0.08)] relative overflow-hidden">
        {/* Subtle decorative stars/sparkles in header */}
        <div className="absolute top-6 left-12 text-blue-300 opacity-60 text-xs pointer-events-none">✦</div>
        <div className="absolute top-12 right-16 text-purple-300 opacity-60 text-xs pointer-events-none">✦</div>
        <div className="absolute top-28 left-20 text-indigo-200 opacity-50 text-[10px] pointer-events-none">✦</div>

        {/* Brand Header */}
        <div className="text-center space-y-3 relative z-10">
          {/* Logo Badge */}
          <div className="mx-auto w-20 h-14 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700 shadow-sm flex items-center justify-center p-2">
            <div className="flex items-center space-x-1 font-black text-2xl tracking-tighter">
              <span className="text-[#2563EB]">E</span>
              <span className="text-[#7C3AED]">S</span>
              <div className="w-2 h-2 rounded-full bg-emerald-400 -mt-3 -ml-0.5" />
            </div>
          </div>

          <div>
            <h2 className="text-xl font-black text-slate-900 dark:text-white tracking-tight flex items-center justify-center space-x-1">
              <span>EduSense</span>
              <span className="text-[#2563EB]">AI</span>
            </h2>

            {/* Tagline with side lines */}
            <div className="flex items-center justify-center space-x-2 my-1 text-[11px] font-semibold text-slate-400 dark:text-slate-500">
              <span className="w-8 h-[1px] bg-slate-200 dark:bg-slate-800" />
              <span>Smart Insights. Better Learning. Brighter Future.</span>
              <span className="w-8 h-[1px] bg-slate-200 dark:bg-slate-800" />
            </div>
          </div>

          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Welcome to EduSense AI Portal
          </h1>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-md mx-auto">
            Please select whether you are logging in as a{" "}
            <span className="font-bold text-[#2563EB]">Student</span> or a{" "}
            <span className="font-bold text-[#7C3AED]">Teacher</span>.
          </p>
        </div>

        {/* Primary Role Selector Cards (Student vs Teacher) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-2 relative z-10">
          {/* Student Role Card */}
          <div
            onClick={() => handleQuickDemo("student", currentStudentIdx)}
            className={`p-6 rounded-[28px] border transition cursor-pointer flex flex-col justify-between space-y-5 relative overflow-hidden group hover:shadow-xl hover:scale-[1.01] transition-all duration-300 ${
              activeTab === "student"
                ? "bg-gradient-to-b from-blue-50/80 via-blue-50/30 to-white dark:from-blue-950/40 dark:to-slate-900 border-[#2563EB]/80 shadow-md"
                : "bg-gradient-to-b from-slate-50/60 to-white dark:from-slate-800/40 dark:to-slate-900 border-slate-200 dark:border-slate-800 hover:border-[#2563EB]/60"
            }`}
          >
            {/* Background Clipboard Graphic Illustration */}
            <div className="absolute right-2 top-8 opacity-10 dark:opacity-5 group-hover:opacity-20 transition-opacity pointer-events-none">
              <div className="w-24 h-28 border-2 border-blue-600 rounded-xl p-2 space-y-1.5">
                <div className="w-8 h-2 bg-blue-600 rounded-full mx-auto" />
                <div className="w-full h-1.5 bg-blue-400 rounded-full" />
                <div className="w-3/4 h-1.5 bg-blue-400 rounded-full" />
                <div className="w-full h-1.5 bg-blue-400 rounded-full" />
              </div>
            </div>

            <div className="space-y-3 relative z-10">
              <div className="w-12 h-12 rounded-2xl bg-blue-100 dark:bg-blue-950 text-[#2563EB] flex items-center justify-center font-bold border border-blue-200/80 dark:border-blue-900/50 shadow-xs">
                <GraduationCap className="w-6 h-6 text-[#2563EB]" />
              </div>

              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center space-x-1">
                  <span>I am a</span>
                  <span className="text-[#2563EB]">Student</span>
                </h3>
                <div className="w-6 h-0.5 bg-[#2563EB] rounded-full mt-1" />
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                View predicted exam marks, weakness diagnostics, daily study streaks, and chat with PIXO AI Tutor.
              </p>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleQuickDemo("student", currentStudentIdx);
              }}
              className="w-full py-3 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white font-black text-xs shadow-md shadow-blue-500/20 transition flex items-center justify-center space-x-2 cursor-pointer relative z-10"
            >
              <span>{derivedStudentName ? `Sign In as ${derivedStudentName}` : "Sign In as Student"}</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>

          {/* Teacher Role Card (With Kaggle Exclusive Badge) */}
          <div
            onClick={() => handleQuickDemo("teacher", 0)}
            className={`p-6 rounded-[28px] border transition cursor-pointer flex flex-col justify-between space-y-5 relative overflow-hidden group hover:shadow-xl hover:scale-[1.01] transition-all duration-300 ${
              activeTab === "teacher"
                ? "bg-gradient-to-b from-purple-50/80 via-purple-50/30 to-white dark:from-purple-950/40 dark:to-slate-900 border-[#7C3AED]/80 shadow-md"
                : "bg-gradient-to-b from-slate-50/60 to-white dark:from-slate-800/40 dark:to-slate-900 border-slate-200 dark:border-slate-800 hover:border-[#7C3AED]/60"
            }`}
          >
            {/* Background Dashboard Graphic Illustration */}
            <div className="absolute right-2 top-12 opacity-10 dark:opacity-5 group-hover:opacity-20 transition-opacity pointer-events-none">
              <div className="w-24 h-24 border-2 border-purple-600 rounded-xl p-2 space-y-1.5">
                <div className="flex items-end space-x-1 h-12 pt-2 border-b border-purple-300">
                  <div className="w-3 h-6 bg-purple-500 rounded-t-sm" />
                  <div className="w-3 h-10 bg-purple-600 rounded-t-sm" />
                  <div className="w-3 h-4 bg-purple-400 rounded-t-sm" />
                  <div className="w-3 h-8 bg-purple-500 rounded-t-sm" />
                </div>
              </div>
            </div>

            <div className="space-y-3 relative z-10">
              <div className="flex items-center justify-between">
                <div className="w-12 h-12 rounded-2xl bg-purple-100 dark:bg-purple-950 text-[#7C3AED] flex items-center justify-center font-bold border border-purple-200/80 dark:border-purple-900/50 shadow-xs">
                  <Presentation className="w-6 h-6 text-[#7C3AED]" />
                </div>

                <span className="text-[10px] uppercase font-black px-3 py-1 rounded-full bg-purple-100/90 dark:bg-purple-950 text-[#7C3AED] dark:text-purple-300 border border-purple-200 dark:border-purple-800 flex items-center space-x-1">
                  <Lock className="w-3 h-3" />
                  <span>KAGGLE CONTROLS UNLOCKED</span>
                </span>
              </div>

              <div>
                <h3 className="text-base font-black text-slate-900 dark:text-white flex items-center space-x-1">
                  <span>I am a</span>
                  <span className="text-[#7C3AED]">Teacher</span>
                </h3>
                <div className="w-6 h-0.5 bg-[#7C3AED] rounded-full mt-1" />
              </div>

              <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                Classroom risk monitoring, report cards, and{" "}
                <span className="font-bold text-[#7C3AED] dark:text-purple-400">
                  exclusive permission to modify Kaggle dataset factors & ML weights
                </span>
                .
              </p>
            </div>

            <button
              onClick={(e) => {
                e.stopPropagation();
                handleQuickDemo("teacher", 0);
              }}
              className="w-full py-3 rounded-full bg-[#7C3AED] hover:bg-purple-800 text-white font-black text-xs shadow-md shadow-purple-500/20 transition flex items-center justify-center space-x-2 cursor-pointer relative z-10"
            >
              <span>Sign In as Teacher (Kaggle Portal)</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Divider Bar */}
        <div className="relative my-6 text-center">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-slate-200 dark:border-slate-800" />
          </div>
          <span className="relative px-4 bg-white dark:bg-slate-900 text-[11px] font-extrabold uppercase text-slate-400 tracking-wider">
            Or Sign In With Email Credentials
          </span>
        </div>

        {/* 3 SSO Provider Buttons (Matching Reference Image 2 Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <button
            onClick={() => handleQuickDemo("student", 0)}
            className="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-blue-400 text-xs font-extrabold text-slate-700 dark:text-slate-200 flex items-center justify-center space-x-2.5 shadow-xs transition cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 24 24">
              <path
                fill="#4285F4"
                d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17z"
              />
              <path
                fill="#34A853"
                d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.15C3.26 21.3 7.31 24 12 24z"
              />
              <path
                fill="#FBBC05"
                d="M5.28 14.24c-.25-.72-.38-1.49-.38-2.24s.13-1.52.38-2.24V6.61H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.39l3.99-3.15z"
              />
              <path
                fill="#EA4335"
                d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.61l3.99 3.15c.95-2.85 3.6-4.96 6.72-4.96z"
              />
            </svg>
            <span>Continue with Google</span>
          </button>

          <button
            onClick={() => handleQuickDemo("teacher", 0)}
            className="p-3 rounded-2xl bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 hover:border-purple-400 text-xs font-extrabold text-slate-700 dark:text-slate-200 flex items-center justify-center space-x-2.5 shadow-xs transition cursor-pointer"
          >
            <svg className="w-4 h-4" viewBox="0 0 23 23">
              <path fill="#f35325" d="M1 1h10v10H1z" />
              <path fill="#81bc06" d="M12 1h10v10H12z" />
              <path fill="#05a6f0" d="M1 12h10v10H1z" />
              <path fill="#ffba08" d="M12 12h10v10H12z" />
            </svg>
            <span>Continue with Microsoft</span>
          </button>

          <button
            onClick={() => setShowEmailForm(!showEmailForm)}
            className={`p-3 rounded-2xl border text-xs font-extrabold flex items-center justify-center space-x-2.5 transition cursor-pointer ${
              showEmailForm
                ? "bg-blue-50 text-[#2563EB] border-[#2563EB]"
                : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 hover:border-slate-400 text-slate-700 dark:text-slate-200"
            }`}
          >
            <Mail className="w-4 h-4 text-[#2563EB]" />
            <span>Continue with Email</span>
          </button>
        </div>

        {/* Form Container (Shows when "Continue with Email" is active or default form) */}
        {showEmailForm && (
          <div className="p-5 rounded-2xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 space-y-4 animate-fadeIn">
            {/* Role Selector Tabs for Email Form */}
            <div className="flex rounded-full bg-white dark:bg-slate-900 p-1 border border-slate-200 dark:border-slate-700">
              <button
                onClick={() => {
                  setActiveTab("student");
                  setEmail("");
                }}
                className={`flex-1 py-1.5 text-xs font-bold rounded-full flex items-center justify-center space-x-1.5 transition cursor-pointer ${
                  activeTab === "student"
                    ? "bg-[#2563EB] text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <GraduationCap className="w-3.5 h-3.5" />
                <span>Student</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab("teacher");
                  setEmail("teacher.davis@edusense.edu");
                }}
                className={`flex-1 py-1.5 text-xs font-bold rounded-full flex items-center justify-center space-x-1.5 transition cursor-pointer ${
                  activeTab === "teacher"
                    ? "bg-[#7C3AED] text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <Users className="w-3.5 h-3.5" />
                <span>Teacher</span>
              </button>

              <button
                onClick={() => {
                  setActiveTab("parent");
                  setEmail("parent.rivera@edusense.edu");
                }}
                className={`flex-1 py-1.5 text-xs font-bold rounded-full flex items-center justify-center space-x-1.5 transition cursor-pointer ${
                  activeTab === "parent"
                    ? "bg-[#10B981] text-white shadow-xs"
                    : "text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white"
                }`}
              >
                <UserCheck className="w-3.5 h-3.5" />
                <span>Parent</span>
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-3">
              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                  {activeTab === "student"
                    ? "Student Email / ID"
                    : activeTab === "teacher"
                    ? "Teacher / Staff Email (Kaggle Access Enabled)"
                    : "Parent Email"}
                </label>
                <input
                  type="text"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder={
                    activeTab === "student"
                      ? "Enter Student Email or Name"
                      : activeTab === "teacher"
                      ? "Enter Teacher Email"
                      : "Enter Parent Email"
                  }
                  required={activeTab !== "student"}
                  className="w-full px-4 py-2.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                  Password
                </label>
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  className="w-full px-4 py-2.5 text-xs rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white focus:outline-hidden focus:ring-2 focus:ring-[#2563EB]"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 rounded-full bg-[#2563EB] hover:bg-blue-700 text-white font-bold text-xs shadow-md transition flex items-center justify-center space-x-2 cursor-pointer"
              >
                <span>
                  {activeTab === "student"
                    ? derivedStudentName
                      ? `Sign In as ${derivedStudentName} (STUDENT Portal)`
                      : `Sign In to STUDENT Portal`
                    : `Sign In to ${activeTab.toUpperCase()} Portal`}
                </span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          </div>
        )}

        {/* Bottom Security Trust Banner (Matching 4-item grid in Reference Image 2) */}
        <div className="pt-2 grid grid-cols-2 sm:grid-cols-4 gap-3">
          <div className="p-3 rounded-2xl bg-blue-50/50 dark:bg-slate-800/60 border border-blue-100/80 dark:border-slate-700/60 flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-950 text-[#2563EB] flex items-center justify-center shrink-0">
              <CheckCircle2 className="w-4 h-4 text-[#2563EB]" />
            </div>
            <div className="text-[10px] text-slate-600 dark:text-slate-300">
              <span className="font-bold text-[#2563EB] block">Your data is safe with us.</span>
              <span>End-to-end encrypted & secure</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-blue-50/50 dark:bg-slate-800/60 border border-blue-100/80 dark:border-slate-700/60 flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-950 text-[#2563EB] flex items-center justify-center shrink-0">
              <Lock className="w-4 h-4 text-[#2563EB]" />
            </div>
            <div className="text-[10px] text-slate-600 dark:text-slate-300">
              <span className="font-bold text-slate-800 dark:text-slate-200 block">Secure Login</span>
              <span>256-bit encryption</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-blue-50/50 dark:bg-slate-800/60 border border-blue-100/80 dark:border-slate-700/60 flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-blue-100 dark:bg-blue-950 text-[#2563EB] flex items-center justify-center shrink-0">
              <Shield className="w-4 h-4 text-[#2563EB]" />
            </div>
            <div className="text-[10px] text-slate-600 dark:text-slate-300">
              <span className="font-bold text-slate-800 dark:text-slate-200 block">Privacy Protected</span>
              <span>We respect your privacy</span>
            </div>
          </div>

          <div className="p-3 rounded-2xl bg-blue-50/50 dark:bg-slate-800/60 border border-blue-100/80 dark:border-slate-700/60 flex items-center space-x-2.5">
            <div className="w-8 h-8 rounded-xl bg-purple-100 dark:bg-purple-950 text-[#7C3AED] flex items-center justify-center shrink-0">
              <Zap className="w-4 h-4 text-[#7C3AED]" />
            </div>
            <div className="text-[10px] text-slate-600 dark:text-slate-300">
              <span className="font-bold text-slate-800 dark:text-slate-200 block">AI Powered</span>
              <span>Smarter insights for you</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
