/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import { UserRole, StudentFullProfile } from "./types";
import { MOCK_STUDENTS, MOCK_CLASS_ANALYTICS, INITIAL_CHAT_MESSAGES } from "./data/mockData";
import { Header } from "./components/Header";
import { Footer } from "./components/Footer";
import { LandingPage } from "./components/LandingPage";
import { LoginPage } from "./components/LoginPage";
import { StudentDashboard } from "./components/StudentDashboard";
import { TeacherDashboard } from "./components/TeacherDashboard";
import { ParentDashboard } from "./components/ParentDashboard";
import { AIChatbot } from "./components/AIChatbot";
import { AIStudyPlanner } from "./components/AIStudyPlanner";
import { PracticalsLab } from "./components/PracticalsLab";
import { GoogleTasksManager } from "./components/GoogleTasksManager";
import { NotificationDrawer } from "./components/NotificationDrawer";
import { AIInnovationHub } from "./components/AIInnovationHub";

import { LanguageProvider } from "./context/LanguageContext";

export default function App() {
  const [currentView, setCurrentView] = useState<string>("login");
  const [userRole, setUserRole] = useState<UserRole>("student");
  const [activeStudentIndex, setActiveStudentIndex] = useState<number>(0);
  const [students, setStudents] = useState<StudentFullProfile[]>(MOCK_STUDENTS);
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [notificationsOpen, setNotificationsOpen] = useState<boolean>(false);
  const [unreadNotifications, setUnreadNotifications] = useState<number>(3);
  const [aiTutorPrompt, setAiTutorPrompt] = useState<string | undefined>(undefined);

  // Kaggle ML Weights state (Editable ONLY by Teacher)
  const [kaggleWeights, setKaggleWeights] = useState({
    attendanceWeight: 35,
    studyHoursWeight: 30,
    sleepWeight: 15,
    tutoringBoost: 1.15,
    parentWeight: 20,
    riskThreshold: 65,
  });

  // Sync dark mode class on <html>
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Back function that always returns to Student Hub (including browser Back button support)
  const handleBackToStudentHub = () => {
    setCurrentView("student-dash");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  useEffect(() => {
    if (currentView !== "student-dash") {
      window.history.pushState({ view: currentView }, "");
    }
    const onPopState = () => {
      if (currentView !== "student-dash") {
        setCurrentView("student-dash");
        window.scrollTo({ top: 0, behavior: "smooth" });
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [currentView]);

  const activeStudent = students[activeStudentIndex] || students[0];

  return (
    <LanguageProvider>
      <div className="min-h-screen flex flex-col bg-[#F7F8FC] dark:bg-slate-950 text-[#1F2937] dark:text-slate-100 font-sans transition-colors duration-200 relative overflow-x-hidden">
        {/* Global Header */}
        <Header
          currentView={currentView}
          setCurrentView={setCurrentView}
          userRole={userRole}
          setUserRole={setUserRole}
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          unreadNotifications={unreadNotifications}
          toggleNotifications={() => {
            setNotificationsOpen(!notificationsOpen);
            setUnreadNotifications(0);
          }}
          activeStudentName={activeStudent.name}
        />

        {/* Main Content Area */}
        <main className="flex-1">
          {/* Page-level Back & Home Navigation Bar present on every page outside Student Hub */}
          {currentView !== "student-dash" && (
            <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-3">
              <div className="flex items-center justify-between gap-3 py-2 px-3.5 rounded-2xl glass-dock">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handleBackToStudentHub}
                    className="glass-btn-active inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-3.5 h-3.5 shrink-0"
                    >
                      <path d="m12 19-7-7 7-7" />
                      <path d="M19 12H5" />
                    </svg>
                    <span>Back to Student Hub</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleBackToStudentHub}
                    className="glass-btn inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer whitespace-nowrap shrink-0"
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0"
                    >
                      <path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                      <polyline points="9 22 9 12 15 12 15 22" />
                    </svg>
                    <span>Home</span>
                  </button>
                </div>

                <span className="text-xs font-medium text-slate-500 dark:text-slate-400 truncate">
                  Active Student: <strong className="text-slate-800 dark:text-slate-200">{activeStudent.name}</strong>
                </span>
              </div>
            </div>
          )}

          {currentView === "landing" && (
            <LandingPage setCurrentView={setCurrentView} setUserRole={setUserRole} />
          )}

          {currentView === "innovation-hub" && (
            <AIInnovationHub
              students={students}
              activeStudentIndex={activeStudentIndex}
              setActiveStudentIndex={setActiveStudentIndex}
              setCurrentView={setCurrentView}
              onOpenAiTutor={(prompt) => {
                setAiTutorPrompt(prompt);
                setCurrentView("ai-tutor");
              }}
            />
          )}

          {currentView === "login" && (
            <LoginPage
              students={students}
              setCurrentView={setCurrentView}
              setUserRole={setUserRole}
              setActiveStudentIndex={setActiveStudentIndex}
            />
          )}

          {currentView === "student-dash" && (
            <StudentDashboard
              students={students}
              setStudents={setStudents}
              activeStudentIndex={activeStudentIndex}
              setActiveStudentIndex={setActiveStudentIndex}
              setCurrentView={setCurrentView}
              onOpenAiTutor={(prompt) => {
                setAiTutorPrompt(prompt);
                setCurrentView("ai-tutor");
              }}
            />
          )}

          {currentView === "teacher-dash" && (
            <TeacherDashboard
              students={students}
              setStudents={setStudents}
              classAnalytics={MOCK_CLASS_ANALYTICS}
              kaggleWeights={kaggleWeights}
              setKaggleWeights={setKaggleWeights}
              userRole={userRole}
            />
          )}

          {currentView === "parent-dash" && (
            <ParentDashboard
              students={students}
              activeStudentIndex={activeStudentIndex}
              setActiveStudentIndex={setActiveStudentIndex}
              setCurrentView={setCurrentView}
              onOpenAiTutor={(prompt) => {
                setAiTutorPrompt(prompt);
                setCurrentView("ai-tutor");
              }}
            />
          )}

          {currentView === "ai-tutor" && (
            <AIChatbot
              student={activeStudent}
              initialMessages={INITIAL_CHAT_MESSAGES}
              initialPrompt={aiTutorPrompt}
              onClearInitialPrompt={() => setAiTutorPrompt(undefined)}
            />
          )}

          {currentView === "study-planner" && <AIStudyPlanner />}

          {currentView === "tasks" && <GoogleTasksManager />}

          {currentView === "practicals" && (
            <PracticalsLab
              onBackToDash={() => setCurrentView("student-dash")}
              onOpenAiTutor={(prompt) => {
                setAiTutorPrompt(prompt);
                setCurrentView("ai-tutor");
              }}
            />
          )}
        </main>

        {/* Notification Drawer */}
        <NotificationDrawer
          isOpen={notificationsOpen}
          onClose={() => setNotificationsOpen(false)}
          setCurrentView={setCurrentView}
        />

        {/* Global Footer */}
        <Footer setCurrentView={setCurrentView} />
      </div>
    </LanguageProvider>
  );
}
