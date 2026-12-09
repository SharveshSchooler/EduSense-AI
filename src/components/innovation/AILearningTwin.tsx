import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import {
  Bot,
  User,
  Send,
  Volume2,
  VolumeX,
  FileText,
  Sparkles,
  RefreshCw,
  MessageSquare,
  Zap,
  CheckCircle,
  Brain,
  Download,
  X,
} from "lucide-react";
import { StudentFullProfile } from "../../types";
import { AIBotLogo } from "../AIBotLogo";

interface AILearningTwinProps {
  student: StudentFullProfile;
  students: StudentFullProfile[];
  onSelectStudent: (index: number) => void;
}

interface ChatMsg {
  id: string;
  sender: "teacher" | "twin";
  text: string;
  time: string;
}

export const AILearningTwin: React.FC<AILearningTwinProps> = ({
  student,
  students,
  onSelectStudent,
}) => {
  const [messages, setMessages] = useState<ChatMsg[]>([
    {
      id: "1",
      sender: "teacher",
      text: `Why is ${student.name.split(" ")[0]} struggling in Physics?`,
      time: "10:14 AM",
    },
    {
      id: "2",
      sender: "twin",
      text: `Attendance has dropped by 8% over the last month. Homework completion decreased by 15%. Most mistakes occur in Electricity and Current Electricity. I recommend 30 minutes of practice daily and one teacher mentoring session each week.`,
      time: "10:14 AM",
    },
  ]);

  const [inputMessage, setInputMessage] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [showReportModal, setShowReportModal] = useState(false);

  // Suggested prompts
  const suggestedPrompts = [
    `Why is ${student.name.split(" ")[0]} struggling in Physics?`,
    `What is ${student.name.split(" ")[0]}'s strongest subject?`,
    `Predict score improvement if study time increases by 30 mins`,
    `Generate 1-on-1 teacher intervention plan for ${student.name.split(" ")[0]}`,
  ];

  // Update initial message if student changes
  useEffect(() => {
    setMessages([
      {
        id: "1",
        sender: "teacher",
        text: `Why is ${student.name.split(" ")[0]} struggling in Physics?`,
        time: "10:14 AM",
      },
      {
        id: "2",
        sender: "twin",
        text: `Attendance has dropped by 8% over the last month for ${student.name}. Homework completion decreased by 15%. Most mistakes occur in Electricity and Current Electricity. I recommend 30 minutes of practice daily and one teacher mentoring session each week.`,
        time: "10:14 AM",
      },
    ]);
  }, [student]);

  const handleSendMessage = (textToSend?: string) => {
    const msgText = textToSend || inputMessage;
    if (!msgText.trim()) return;

    const userMsg: ChatMsg = {
      id: Date.now().toString(),
      sender: "teacher",
      text: msgText,
      time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInputMessage("");
    setIsTyping(true);

    // AI Response synthesis simulation
    setTimeout(() => {
      let twinResponse = "";
      const lower = msgText.toLowerCase();

      if (lower.includes("physics") || lower.includes("struggling")) {
        twinResponse = `Attendance has dropped by 8% over the last month. Homework completion decreased by 15%. Most mistakes occur in Electricity and Current Electricity. I recommend 30 minutes of practice daily and one teacher mentoring session each week.`;
      } else if (lower.includes("strongest") || lower.includes("best")) {
        twinResponse = `${student.name.split(" ")[0]}'s strongest subject is Computer Science with an impressive score of ${student.subjects[3]?.currentScore || 92}%. Conceptual grasp of algorithms and Python logic is top tier!`;
      } else if (lower.includes("predict") || lower.includes("improve")) {
        twinResponse = `By increasing daily revision from ${student.hoursStudied}h to ${student.hoursStudied + 0.5}h, AI models project a +7.4% score boost in upcoming midterms, bringing total score to ${Math.min(100, student.overallScore + 7)}%.`;
      } else if (lower.includes("intervention") || lower.includes("plan")) {
        twinResponse = `1-on-1 Intervention Plan for ${student.name}:\n1. Weekly 20-min focused coaching on Electricity numericals.\n2. Assign PIXO AI practice set on Circuit Diagrams.\n3. Daily parent reminder for 10:00 PM sleep schedule.`;
      } else {
        twinResponse = `Based on ${student.name}'s Kaggle metrics (Attendance: ${student.attendance}%, Sleep: ${student.sleepHours}h, Study Hours: ${student.hoursStudied}h/day), ${student.name.split(" ")[0]} performs best with visual diagrams and active recall drills. Revision in ${student.subjects[0]?.name || "Mathematics"} is recommended.`;
      }

      const twinMsg: ChatMsg = {
        id: (Date.now() + 1).toString(),
        sender: "twin",
        text: twinResponse,
        time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, twinMsg]);
      setIsTyping(false);

      // Speak response if voice enabled
      if (isSpeaking && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(twinResponse);
        window.speechSynthesis.speak(utterance);
      }
    }, 1200);
  };

  const toggleSpeech = () => {
    if (isSpeaking) {
      if ("speechSynthesis" in window) window.speechSynthesis.cancel();
      setIsSpeaking(false);
    } else {
      setIsSpeaking(true);
      const lastTwinMsg = [...messages].reverse().find((m) => m.sender === "twin");
      if (lastTwinMsg && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(lastTwinMsg.text);
        window.speechSynthesis.speak(utterance);
      }
    }
  };

  return (
    <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-slate-900 via-blue-950 to-slate-900 text-white p-6 sm:p-8 border border-blue-500/20 shadow-2xl">
      {/* Decorative Background Glows */}
      <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Bar */}
      <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-slate-800">
        <div className="flex items-center space-x-4">
          <div className="relative">
            <div className="w-14 h-14 rounded-2xl bg-gradient-to-tr from-blue-600 to-cyan-400 p-0.5 shadow-lg shadow-blue-500/30">
              <img
                src={student.avatar}
                alt={student.name}
                className="w-full h-full object-cover rounded-2xl"
              />
            </div>
            <span className="absolute -bottom-1 -right-1 flex h-4 w-4">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-4 w-4 bg-emerald-500 border-2 border-slate-900"></span>
            </span>
          </div>

          <div>
            <div className="flex items-center space-x-2">
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                {student.name}'s AI Learning Twin
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider bg-blue-500/20 text-cyan-300 border border-cyan-400/30">
                  Live Sync
                </span>
              </h2>
            </div>
            <p className="text-xs text-slate-400 mt-0.5">
              Grade {student.grade} • Attendance {student.attendance}% • {student.hoursStudied}h/day Study • {student.sleepHours}h Sleep
            </p>
          </div>
        </div>

        {/* Action Controls */}
        <div className="flex items-center space-x-3">
          {/* Select Student Selector */}
          <select
            value={students.findIndex((s) => s.email === student.email)}
            onChange={(e) => onSelectStudent(Number(e.target.value))}
            className="px-3 py-1.5 rounded-xl bg-slate-800/80 border border-slate-700 text-xs text-slate-200 focus:outline-none focus:border-blue-500 cursor-pointer"
          >
            {students.map((s, idx) => (
              <option key={s.email} value={idx}>
                Student: {s.name}
              </option>
            ))}
          </select>

          {/* Voice Speech Toggle */}
          <button
            onClick={toggleSpeech}
            className={`p-2 rounded-xl border transition cursor-pointer ${
              isSpeaking
                ? "bg-cyan-500/20 border-cyan-400 text-cyan-300 animate-pulse"
                : "bg-slate-800/80 border-slate-700 text-slate-300 hover:text-white"
            }`}
            title={isSpeaking ? "Mute Voice Narration" : "Enable Voice Narration"}
          >
            {isSpeaking ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
          </button>

          {/* Generate Report Button */}
          <button
            onClick={() => setShowReportModal(true)}
            className="flex items-center space-x-2 px-4 py-2 rounded-xl text-xs font-bold bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 text-white shadow-lg shadow-blue-500/25 transition cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>Generate Report</span>
          </button>
        </div>
      </div>

      {/* Suggested Prompts Pill Container */}
      <div className="relative z-10 my-4 flex items-center space-x-2 overflow-x-auto pb-2 scrollbar-none">
        <div className="flex items-center space-x-1 text-xs font-semibold text-cyan-400 whitespace-nowrap mr-2">
          <Sparkles className="w-3.5 h-3.5 animate-spin text-cyan-400" />
          <span>Quick Prompts:</span>
        </div>
        {suggestedPrompts.map((promptText, i) => (
          <button
            key={i}
            onClick={() => handleSendMessage(promptText)}
            className="px-3 py-1.5 rounded-full text-xs bg-slate-800/60 hover:bg-blue-600/30 border border-slate-700/80 hover:border-blue-400/50 text-slate-300 hover:text-white whitespace-nowrap transition cursor-pointer"
          >
            {promptText}
          </button>
        ))}
      </div>

      {/* Chat Messages Window */}
      <div className="relative z-10 bg-slate-950/60 rounded-2xl border border-slate-800 p-4 sm:p-5 h-[360px] overflow-y-auto space-y-4 shadow-inner">
        {messages.map((msg) => (
          <motion.div
            key={msg.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`flex items-start gap-3 ${msg.sender === "teacher" ? "flex-row-reverse" : "flex-row"}`}
          >
            {msg.sender === "teacher" ? (
              <div className="w-9 h-9 rounded-xl bg-blue-600 flex items-center justify-center text-white font-bold text-xs shrink-0 shadow-md">
                <User className="w-5 h-5" />
              </div>
            ) : (
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-600 flex items-center justify-center text-white p-1 shrink-0 shadow-md shadow-cyan-500/20">
                <AIBotLogo className="w-full h-full" />
              </div>
            )}

            <div
              className={`max-w-[85%] sm:max-w-[75%] rounded-2xl p-4 text-xs leading-relaxed ${
                msg.sender === "teacher"
                  ? "bg-blue-600 text-white rounded-tr-none shadow-md"
                  : "bg-slate-800/90 text-slate-100 rounded-tl-none border border-slate-700/80 shadow-lg"
              }`}
            >
              <div className="flex items-center justify-between mb-1 gap-4">
                <span className="font-bold text-[11px] opacity-80">
                  {msg.sender === "teacher" ? "Teacher / Educator" : `${student.name}'s AI Learning Twin`}
                </span>
                <span className="text-[10px] opacity-60">{msg.time}</span>
              </div>
              <p className="whitespace-pre-line">{msg.text}</p>
            </div>
          </motion.div>
        ))}

        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex items-center space-x-3 text-slate-400 text-xs italic"
          >
            <div className="w-8 h-8 rounded-xl bg-slate-800 flex items-center justify-center">
              <Brain className="w-4 h-4 text-cyan-400 animate-pulse" />
            </div>
            <div className="flex items-center space-x-1 bg-slate-800/80 px-4 py-2 rounded-2xl border border-slate-700">
              <span className="text-cyan-300 font-medium">AI Twin is analyzing student telemetry</span>
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce delay-100"></span>
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce delay-200"></span>
              <span className="w-1.5 h-1.5 bg-cyan-400 rounded-full animate-bounce delay-300"></span>
            </div>
          </motion.div>
        )}
      </div>

      {/* Input Message Box */}
      <div className="relative z-10 mt-4 flex items-center space-x-3">
        <input
          type="text"
          value={inputMessage}
          onChange={(e) => setInputMessage(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSendMessage()}
          placeholder={`Ask ${student.name.split(" ")[0]}'s AI Twin anything (e.g., Why is performance fluctuating?)...`}
          className="flex-1 bg-slate-950/80 border border-slate-800 focus:border-cyan-400/80 text-xs text-white placeholder-slate-500 rounded-xl px-4 py-3 focus:outline-none transition"
        />
        <button
          onClick={() => handleSendMessage()}
          disabled={!inputMessage.trim()}
          className="px-5 py-3 rounded-xl bg-gradient-to-r from-blue-600 to-cyan-500 hover:from-blue-500 hover:to-cyan-400 disabled:opacity-50 text-white font-bold text-xs flex items-center space-x-2 transition cursor-pointer shadow-lg shadow-blue-500/20"
        >
          <span>Ask Twin</span>
          <Send className="w-4 h-4" />
        </button>
      </div>

      {/* Report Modal */}
      <AnimatePresence>
        {showReportModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm">
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              className="bg-slate-900 border border-slate-800 text-white rounded-3xl p-6 sm:p-8 max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl relative"
            >
              <button
                onClick={() => setShowReportModal(false)}
                className="absolute top-5 right-5 p-2 rounded-full bg-slate-800 text-slate-400 hover:text-white transition cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="flex items-center space-x-3 mb-6">
                <div className="w-12 h-12 rounded-2xl bg-blue-600/20 border border-blue-500/40 flex items-center justify-center text-cyan-400">
                  <Brain className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="text-xl font-bold text-white">
                    AI Twin Diagnostic Report: {student.name}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Generated on {new Date().toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}
                  </p>
                </div>
              </div>

              {/* Report Body */}
              <div className="space-y-4 text-xs text-slate-300">
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block font-semibold">Predicted Score</span>
                    <span className="text-base font-bold text-cyan-400">{student.predictedFinalScore}%</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block font-semibold">Attendance</span>
                    <span className="text-base font-bold text-emerald-400">{student.attendance}%</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block font-semibold">Sleep Health</span>
                    <span className="text-base font-bold text-amber-400">{student.sleepHours} hrs/day</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-500 uppercase block font-semibold">Risk Level</span>
                    <span className={`text-base font-bold ${student.riskLevel === "Safe" ? "text-emerald-400" : "text-rose-400"}`}>
                      {student.riskLevel}
                    </span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-blue-950/40 border border-blue-800/40 space-y-2">
                  <h4 className="font-bold text-cyan-300 flex items-center gap-2">
                    <Sparkles className="w-4 h-4 text-cyan-400" />
                    AI Twin Core Diagnostic Summary
                  </h4>
                  <p className="leading-relaxed">
                    {student.name} shows strong aptitude in conceptual theory, particularly in {student.subjects[3]?.name || "Computer Science"}. However, timed quizzes in Physics & Mathematics reveal friction in multi-step algebraic manipulation. Attendance shifts have direct correlation with past test performance drops.
                  </p>
                </div>

                <div className="space-y-2">
                  <h4 className="font-bold text-white">Recommended Interventions</h4>
                  <ul className="space-y-1.5 list-disc list-inside text-slate-300">
                    <li>30 minutes of daily active recall testing on weak Physics chapters.</li>
                    <li>1-on-1 teacher mentoring once a week focusing on numerical calculations.</li>
                    <li>Maintaining 7.5+ sleep hours prior to test days to improve cognitive speed.</li>
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 flex items-center justify-end space-x-3 pt-4 border-t border-slate-800">
                <button
                  onClick={() => {
                    alert(`Report for ${student.name} saved to local device!`);
                    setShowReportModal(false);
                  }}
                  className="px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs flex items-center space-x-2 transition cursor-pointer"
                >
                  <Download className="w-4 h-4" />
                  <span>Download PDF Report</span>
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
