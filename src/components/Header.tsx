import React, { useState, useRef, useEffect } from "react";
import {
  Home,
  ArrowLeft,
  GraduationCap,
  Users,
  UserCheck,
  Bot,
  Calendar,
  Sparkles,
  Bell,
  Sun,
  Moon,
  Menu,
  X,
  ChevronDown,
  BrainCircuit,
  FlaskConical,
  CheckSquare,
  Check,
  LogIn,
} from "lucide-react";
import { UserRole } from "../types";
import { EduSenseLogo } from "./Logo";
import { AIBotLogo } from "./AIBotLogo";
import { RegionalLanguageSelector } from "./RegionalLanguageSelector";
import { useLanguage } from "../context/LanguageContext";

interface HeaderProps {
  currentView: string;
  setCurrentView: (view: string) => void;
  userRole: UserRole;
  setUserRole: (role: UserRole) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
  unreadNotifications: number;
  toggleNotifications: () => void;
  activeStudentName: string;
}

export const Header: React.FC<HeaderProps> = ({
  currentView,
  setCurrentView,
  userRole,
  setUserRole,
  darkMode,
  setDarkMode,
  unreadNotifications,
  toggleNotifications,
  activeStudentName,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [roleDropdownOpen, setRoleDropdownOpen] = useState(false);
  const roleDropdownRef = useRef<HTMLDivElement>(null);
  const { t } = useLanguage();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (roleDropdownRef.current && !roleDropdownRef.current.contains(event.target as Node)) {
        setRoleDropdownOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const goHomeToStudentHub = () => {
    setCurrentView("student-dash");
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const navGroups = [
    {
      group: "platform",
      items: [
        { id: "landing", label: t("overview"), icon: BrainCircuit },
        { id: "innovation-hub", label: t("innovationHub"), icon: Sparkles },
      ],
    },
    {
      group: "workspaces",
      items: [
        { id: "student-dash", label: t("studentHub"), icon: GraduationCap },
        { id: "teacher-dash", label: t("teacherConsole"), icon: Users },
        { id: "parent-dash", label: t("parentPortal"), icon: UserCheck },
      ],
    },
    {
      group: "tools",
      items: [
        { id: "tasks", label: t("googleTasks"), icon: CheckSquare },
      ],
    },
  ];

  const allNavItems = navGroups.flatMap((g) => g.items);

  const handleRoleChange = (role: UserRole) => {
    setUserRole(role);
    setRoleDropdownOpen(false);
    if (role === "student") setCurrentView("student-dash");
    else if (role === "teacher") setCurrentView("teacher-dash");
    else if (role === "parent") setCurrentView("parent-dash");
  };

  const RoleIcon =
    userRole === "teacher" ? Users : userRole === "parent" ? UserCheck : GraduationCap;

  return (
    <header className="sticky top-0 z-40 w-full px-3 sm:px-5 lg:px-8 pt-2.5 pb-2 transition-all duration-200">
      <div className="max-w-[1440px] mx-auto glass-bar-shell rounded-2xl px-3.5 sm:px-5 py-2.5">
        <div className="flex items-center justify-between gap-3">
          {/* Zone 1: Brand Wordmark + Back & Home Glass Buttons */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={goHomeToStudentHub}
              title="Return to Student Hub"
              className="flex items-center px-2 py-1 rounded-xl hover:bg-white/50 dark:hover:bg-slate-800/50 transition-colors cursor-pointer shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
            >
              <EduSenseLogo size="sm" showText={true} />
            </button>

            {currentView !== "student-dash" && (
              <button
                type="button"
                onClick={goHomeToStudentHub}
                title="Back to Student Hub"
                className="glass-btn flex items-center gap-1.5 h-9 px-3 rounded-xl text-xs font-bold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                <span>Back</span>
              </button>
            )}

            <button
              type="button"
              onClick={goHomeToStudentHub}
              title="Home — Return to Student Hub"
              className={`flex items-center gap-1.5 h-9 px-3 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                currentView === "student-dash"
                  ? "glass-btn-active"
                  : "glass-btn text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400"
              }`}
            >
              <Home
                className={`w-3.5 h-3.5 shrink-0 ${
                  currentView === "student-dash"
                    ? "text-white"
                    : "text-blue-600 dark:text-blue-400"
                }`}
              />
              <span>Home</span>
            </button>
          </div>

          {/* Zone 2: Desktop Segmented Glass Button Dock (Single Row on XL+) */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1 p-1.5 rounded-2xl glass-dock"
          >
            {navGroups.map((group, groupIdx) => (
              <React.Fragment key={group.group}>
                {groupIdx > 0 && (
                  <div
                    aria-hidden="true"
                    className="h-5 w-px bg-slate-300/70 dark:bg-slate-700/70 mx-0.5 shrink-0"
                  />
                )}
                <div className="flex items-center gap-1">
                  {group.items.map((item) => {
                    const Icon = item.icon;
                    const isActive = currentView === item.id;
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => setCurrentView(item.id)}
                        className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive
                            ? "glass-btn-active"
                            : "glass-btn text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400"
                        }`}
                      >
                        {item.id === "ai-tutor" ? (
                          <AIBotLogo
                            className={`w-4 h-4 ${
                              isActive ? "border border-white/40" : "border border-blue-500/20"
                            }`}
                          />
                        ) : (
                          <Icon
                            className={`w-3.5 h-3.5 shrink-0 transition-colors ${
                              isActive
                                ? "text-white"
                                : "text-blue-600/80 dark:text-blue-400/80"
                            }`}
                          />
                        )}
                        <span>{item.label}</span>
                      </button>
                    );
                  })}
                </div>
              </React.Fragment>
            ))}
          </nav>

          {/* Zone 3: Right Glass Control Cluster */}
          <div className="flex items-center gap-2 shrink-0">
            {/* Regional Language Switcher */}
            <div className="hidden sm:block">
              <RegionalLanguageSelector />
            </div>

            {/* Quick Role Switcher Glass Button & Dropdown */}
            <div className="relative" ref={roleDropdownRef}>
              <button
                type="button"
                onClick={() => setRoleDropdownOpen(!roleDropdownOpen)}
                className="glass-btn h-9 flex items-center gap-2 px-3 rounded-xl text-xs font-semibold text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer whitespace-nowrap shrink-0"
                title="Switch Active Persona View"
              >
                <RoleIcon className="w-3.5 h-3.5 text-blue-600 dark:text-blue-400 shrink-0" />
                <span className="capitalize">{userRole}</span>
                <ChevronDown
                  className={`w-3.5 h-3.5 text-slate-400 transition-transform duration-200 shrink-0 ${
                    roleDropdownOpen ? "rotate-180 text-blue-500" : ""
                  }`}
                />
              </button>

              {roleDropdownOpen && (
                <div className="absolute right-0 mt-2.5 w-60 rounded-2xl glass-dropdown py-2 px-1.5 z-50 animate-in fade-in zoom-in-95 duration-150">
                  <div className="px-3 py-1.5 mb-1 border-b border-slate-200/60 dark:border-slate-700/60 text-[11px] font-semibold text-slate-500 dark:text-slate-400">
                    Active Workspace Persona
                  </div>
                  <div className="space-y-1">
                    <button
                      type="button"
                      onClick={() => handleRoleChange("student")}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                        userRole === "student"
                          ? "glass-btn-active text-white"
                          : "text-slate-700 dark:text-slate-200 hover:bg-blue-500/10 dark:hover:bg-white/5"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <GraduationCap
                          className={`w-4 h-4 shrink-0 ${
                            userRole === "student" ? "text-white" : "text-blue-600 dark:text-blue-400"
                          }`}
                        />
                        <span className="truncate">Student ({activeStudentName})</span>
                      </span>
                      {userRole === "student" && <Check className="w-3.5 h-3.5 shrink-0" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRoleChange("teacher")}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                        userRole === "teacher"
                          ? "glass-btn-active text-white"
                          : "text-slate-700 dark:text-slate-200 hover:bg-blue-500/10 dark:hover:bg-white/5"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <Users
                          className={`w-4 h-4 shrink-0 ${
                            userRole === "teacher" ? "text-white" : "text-blue-600 dark:text-blue-400"
                          }`}
                        />
                        <span className="truncate">Teacher Console</span>
                      </span>
                      {userRole === "teacher" && <Check className="w-3.5 h-3.5 shrink-0" />}
                    </button>

                    <button
                      type="button"
                      onClick={() => handleRoleChange("parent")}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-semibold transition cursor-pointer ${
                        userRole === "parent"
                          ? "glass-btn-active text-white"
                          : "text-slate-700 dark:text-slate-200 hover:bg-blue-500/10 dark:hover:bg-white/5"
                      }`}
                    >
                      <span className="flex items-center gap-2.5 truncate">
                        <UserCheck
                          className={`w-4 h-4 shrink-0 ${
                            userRole === "parent" ? "text-white" : "text-emerald-600 dark:text-emerald-400"
                          }`}
                        />
                        <span className="truncate">Parent Portal</span>
                      </span>
                      {userRole === "parent" && <Check className="w-3.5 h-3.5 shrink-0" />}
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Notification Glass Button */}
            <button
              type="button"
              onClick={toggleNotifications}
              className="glass-btn relative h-9 w-9 flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer shrink-0"
              aria-label="Notifications"
              title="Notifications"
            >
              <Bell className="w-4 h-4" />
              {unreadNotifications > 0 && (
                <span className="absolute -top-1 -right-1 min-w-[18px] h-[18px] px-1 bg-rose-500 text-white font-bold text-[10px] tabular-nums rounded-full flex items-center justify-center shadow-xs border border-white dark:border-slate-900">
                  {unreadNotifications}
                </span>
              )}
            </button>

            {/* Dark / Light Theme Glass Button */}
            <button
              type="button"
              onClick={() => setDarkMode(!darkMode)}
              className="glass-btn h-9 w-9 flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer shrink-0"
              aria-label="Toggle Theme"
              title={darkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
            >
              {darkMode ? (
                <Sun className="w-4 h-4 text-amber-400" />
              ) : (
                <Moon className="w-4 h-4 text-blue-600" />
              )}
            </button>

            {/* Sign In Glass CTA Button */}
            <button
              type="button"
              onClick={() => setCurrentView("login")}
              className={`hidden sm:flex items-center gap-1.5 h-9 px-3.5 rounded-xl text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer ${
                currentView === "login"
                  ? "glass-btn-active"
                  : "glass-btn text-blue-600 dark:text-blue-400 border-blue-200/80 dark:border-blue-500/30"
              }`}
            >
              <LogIn className="w-3.5 h-3.5 shrink-0" />
              <span>Sign In</span>
            </button>

            {/* Mobile Menu Glass Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden glass-btn h-9 w-9 flex items-center justify-center rounded-xl text-slate-700 dark:text-slate-200 cursor-pointer shrink-0"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Tablet / Medium Desktop Second-Deck Glass Dock (Visible md to xl so buttons never clip or overflow) */}
        <nav
          aria-label="Tablet Navigation"
          className="hidden md:flex xl:hidden items-center justify-center flex-wrap gap-1.5 mt-2.5 pt-2.5 border-t border-slate-200/60 dark:border-slate-700/50"
        >
          {allNavItems.map((item) => {
            const Icon = item.icon;
            const isActive = currentView === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setCurrentView(item.id)}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                  isActive
                    ? "glass-btn-active"
                    : "glass-btn text-slate-700 dark:text-slate-200 hover:text-blue-600 dark:hover:text-blue-400"
                }`}
              >
                {item.id === "ai-tutor" ? (
                  <AIBotLogo
                    className={`w-4 h-4 ${
                      isActive ? "border border-white/40" : "border border-blue-500/20"
                    }`}
                  />
                ) : (
                  <Icon
                    className={`w-3.5 h-3.5 shrink-0 ${
                      isActive ? "text-white" : "text-blue-600/80 dark:text-blue-400/80"
                    }`}
                  />
                )}
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile Glass Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-3 pt-3 border-t border-slate-200/60 dark:border-slate-700/60 space-y-2 animate-in fade-in slide-in-from-top-2 duration-150">
            <div className="grid grid-cols-2 gap-1.5">
              {allNavItems.map((item) => {
                const Icon = item.icon;
                const isActive = currentView === item.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setCurrentView(item.id);
                      setMobileMenuOpen(false);
                    }}
                    className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-xs font-semibold transition cursor-pointer whitespace-nowrap truncate ${
                      isActive
                        ? "glass-btn-active"
                        : "glass-btn text-slate-700 dark:text-slate-200"
                    }`}
                  >
                    {item.id === "ai-tutor" ? (
                      <AIBotLogo className="w-4 h-4 shrink-0" />
                    ) : (
                      <Icon
                        className={`w-4 h-4 shrink-0 ${
                          isActive ? "text-white" : "text-blue-600 dark:text-blue-400"
                        }`}
                      />
                    )}
                    <span className="truncate">{item.label}</span>
                  </button>
                );
              })}
            </div>

            <div className="pt-2 border-t border-slate-200/60 dark:border-slate-700/60 flex items-center justify-between gap-2">
              <RegionalLanguageSelector compact />
              <button
                type="button"
                onClick={() => {
                  setCurrentView("login");
                  setMobileMenuOpen(false);
                }}
                className="glass-btn-active flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold cursor-pointer whitespace-nowrap"
              >
                <LogIn className="w-3.5 h-3.5" />
                <span>Sign In</span>
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
};

