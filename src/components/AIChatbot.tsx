import React, { useState, useRef, useEffect } from "react";
import { ChatMessage, StudentFullProfile } from "../types";
import { askPixo } from "../services/aiService";
import { AIBotLogo } from "./AIBotLogo";
import { useLanguage } from "../context/LanguageContext";
import { RegionalLanguageSelector } from "./RegionalLanguageSelector";
import {
  Bot,
  Send,
  Sparkles,
  HelpCircle,
  BookOpen,
  CheckCircle2,
  XCircle,
  RotateCcw,
  User,
  BrainCircuit,
  Lightbulb,
  Globe,
} from "lucide-react";

interface AIChatbotProps {
  student: StudentFullProfile;
  initialMessages: ChatMessage[];
  initialPrompt?: string;
  onClearInitialPrompt?: () => void;
}

export const AIChatbot: React.FC<AIChatbotProps> = ({
  student,
  initialMessages,
  initialPrompt,
  onClearInitialPrompt,
}) => {
  const { currentLanguage, selectedOption, t } = useLanguage();
  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [quizAnswerSelected, setQuizAnswerSelected] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, loading]);

  useEffect(() => {
    if (initialPrompt) {
      handleSend(initialPrompt);
      if (onClearInitialPrompt) {
        onClearInitialPrompt();
      }
    }
  }, [initialPrompt]);

  const presetPrompts = [
    "Explain Newton's Laws with real examples",
    "Why is my math score low based on my data?",
    "Quiz me on Algebra quadratic equations",
    "Teach Trigonometry ratios step-by-step",
    "Create a 5-day physics revision schedule",
    "Summarize Photosynthesis and Cellular Respiration",
  ];

  const handleSend = async (textToSend?: string) => {
    const text = textToSend || input;
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);
    if (!textToSend) setInput("");
    setLoading(true);

    // If quiz request
    if (text.toLowerCase().includes("quiz me")) {
      setTimeout(() => {
        const quizMsg: ChatMessage = {
          id: (Date.now() + 1).toString(),
          sender: "bot",
          text: "Here is your custom AI Algebra Quiz Question based on your weak sub-topics:",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          isQuiz: true,
          quizData: {
            question: "What are the roots of the quadratic equation: x² - 5x + 6 = 0?",
            options: ["A) x = 2 and x = 3", "B) x = -2 and x = -3", "C) x = 1 and x = 6", "D) x = 5 and x = 6"],
            correctIndex: 0,
            explanation: "Factoring x² - 5x + 6 = (x - 2)(x - 3) = 0. Therefore x = 2 or x = 3. Great job!",
          },
        };
        setMessages((prev) => [...prev, quizMsg]);
        setLoading(false);
      }, 1000);
      return;
    }

    // Call server API route
    const replyText = await askPixo(text, messages, {
      name: student.name,
      hoursStudied: student.hoursStudied,
      attendance: student.attendance,
      language: currentLanguage,
      languageName: selectedOption.name,
      nativeName: selectedOption.nativeName,
      subjects: student.subjects.map((s) => ({ name: s.name, score: s.currentScore, weak: s.weakTopics })),
    });

    const botMsg: ChatMessage = {
      id: (Date.now() + 1).toString(),
      sender: "bot",
      text: replyText,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, botMsg]);
    setLoading(false);
  };

  return (
    <div className="min-h-screen text-slate-900 dark:text-slate-100 py-8 px-4 sm:px-6 lg:px-8 transition-colors relative z-10">
      <div className="max-w-4xl mx-auto space-y-6">
        {/* Header Banner */}
        <div className="p-6 rounded-3xl bg-slate-900 dark:bg-slate-900 text-white border border-slate-800 shadow-xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-indigo-500 to-cyan-400 flex items-center justify-center text-white shadow-md overflow-hidden shrink-0">
              <AIBotLogo className="w-12 h-12" />
            </div>
            <div className="space-y-1">
              <div className="flex items-center space-x-2 flex-wrap gap-y-1">
                <h1 className="text-xl sm:text-2xl font-black text-white tracking-tight">PIXO AI Academic Tutor</h1>
                <span className="text-[10px] font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-cyan-400 text-slate-950 shadow-xs">
                  Online
                </span>
                <span className="text-[10px] font-extrabold uppercase px-2.5 py-0.5 rounded-full bg-indigo-500/30 text-indigo-300 border border-indigo-400/30 flex items-center gap-1">
                  <span>{selectedOption.flag}</span>
                  <span>{selectedOption.nativeName} Mode</span>
                </span>
              </div>
              <p className="text-xs sm:text-sm text-slate-300 font-medium">
                {t("aiTutorSubtitle")} Tailored to {student.name}'s weak sub-topics.
              </p>
            </div>
          </div>

          <div className="shrink-0 bg-slate-800/80 p-2 rounded-2xl border border-slate-700">
            <RegionalLanguageSelector compact={true} />
          </div>
        </div>

        {/* Preset Prompt Chips */}
        <div className="space-y-2">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 flex items-center space-x-1.5">
            <Sparkles className="w-4 h-4 text-indigo-600 dark:text-indigo-400" />
            <span>Suggested Learning Prompts:</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {presetPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSend(prompt)}
                className="px-3.5 py-2 rounded-xl text-xs font-bold bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 border border-slate-200 dark:border-slate-700 hover:bg-indigo-50 dark:hover:bg-slate-700 hover:border-indigo-400 dark:hover:border-indigo-500 hover:text-indigo-700 dark:hover:text-indigo-300 transition-all shadow-xs cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>

        {/* Chat History Box */}
        <div className="rounded-3xl bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-6 min-h-[450px] max-h-[600px] overflow-y-auto space-y-6 shadow-[0_10px_35px_-5px_rgba(0,0,0,0.05)]">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex items-start space-x-3 ${msg.sender === "user" ? "flex-row-reverse space-x-reverse" : ""}`}
            >
              {msg.sender === "bot" ? (
                <div className="w-9 h-9 rounded-xl overflow-hidden shrink-0 shadow-md">
                  <AIBotLogo className="w-9 h-9" />
                </div>
              ) : (
                <img src={student.avatar} alt={student.name} className="w-9 h-9 rounded-xl object-cover shrink-0 ring-2 ring-indigo-500/20 shadow-xs" />
              )}

              <div className={`space-y-2 max-w-xl ${msg.sender === "user" ? "items-end" : "items-start"}`}>
                <div
                  className={`p-4 rounded-2xl text-xs sm:text-sm leading-relaxed shadow-xs ${
                    msg.sender === "user"
                      ? "bg-indigo-600 text-white rounded-tr-none font-medium"
                      : "bg-slate-100 dark:bg-slate-800/80 text-slate-900 dark:text-slate-100 rounded-tl-none border border-slate-200/80 dark:border-slate-700/80"
                  }`}
                >
                  <p className="whitespace-pre-wrap">{msg.text}</p>

                  {/* Interactive Quiz Renderer */}
                  {msg.isQuiz && msg.quizData && (
                    <div className="mt-4 p-4 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white space-y-3">
                      <h4 className="font-bold text-xs sm:text-sm text-indigo-600 dark:text-indigo-400">
                        {msg.quizData.question}
                      </h4>

                      <div className="space-y-2">
                        {msg.quizData.options.map((opt, optIdx) => (
                          <button
                            key={optIdx}
                            onClick={() => setQuizAnswerSelected(optIdx)}
                            className={`w-full text-left p-3 rounded-xl text-xs sm:text-sm font-semibold border transition ${
                              quizAnswerSelected === optIdx
                                ? optIdx === msg.quizData?.correctIndex
                                  ? "bg-emerald-100 dark:bg-emerald-950/80 border-emerald-500 text-emerald-900 dark:text-emerald-200"
                                  : "bg-rose-100 dark:bg-rose-950/80 border-rose-500 text-rose-900 dark:text-rose-200"
                                : "bg-slate-50 dark:bg-slate-800/60 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-indigo-400"
                            }`}
                          >
                            {opt}
                          </button>
                        ))}
                      </div>

                      {quizAnswerSelected !== null && (
                        <div
                          className={`p-3 rounded-xl text-xs font-medium leading-relaxed ${
                            quizAnswerSelected === msg.quizData.correctIndex
                              ? "bg-emerald-100 dark:bg-emerald-950/80 text-emerald-900 dark:text-emerald-200 border border-emerald-300 dark:border-emerald-800"
                              : "bg-rose-100 dark:bg-rose-950/80 text-rose-900 dark:text-rose-200 border border-rose-300 dark:border-rose-800"
                          }`}
                        >
                          {quizAnswerSelected === msg.quizData.correctIndex ? (
                            <span className="font-bold flex items-center">
                              <CheckCircle2 className="w-4 h-4 mr-1 text-emerald-600 dark:text-emerald-400" />
                              Correct! (+50 XP Earned)
                            </span>
                          ) : (
                            <span className="font-bold flex items-center">
                              <XCircle className="w-4 h-4 mr-1 text-rose-600 dark:text-rose-400" />
                              Incorrect.
                            </span>
                          )}
                          <p className="mt-1">{msg.quizData.explanation}</p>
                        </div>
                      )}
                    </div>
                  )}
                </div>

                <span className="text-[10px] text-slate-500 dark:text-slate-400 block px-1">{msg.timestamp}</span>
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center space-x-3 text-xs text-indigo-600 dark:text-indigo-400 font-semibold">
              <Bot className="w-5 h-5 animate-spin" />
              <span>PIXO is formulating explanation...</span>
            </div>
          )}

          <div ref={messagesEndRef} />
        </div>

        {/* Input Bar */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            handleSend();
          }}
          className="flex items-center space-x-3 bg-white dark:bg-slate-900 border border-slate-200/80 dark:border-slate-800 p-2.5 rounded-2xl shadow-lg"
        >
          <input
            type="text"
            placeholder="Ask PIXO a question (e.g. 'Explain Trigonometry' or 'Quiz me')..."
            value={input}
            onChange={(e) => setInput(e.target.value)}
            className="flex-1 px-4 py-2.5 text-xs sm:text-sm bg-transparent text-slate-900 dark:text-white placeholder:text-slate-400 dark:placeholder:text-slate-500 focus:outline-hidden"
          />
          <button
            type="submit"
            disabled={!input.trim() || loading}
            className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white font-bold text-xs shadow-md transition flex items-center space-x-1.5 cursor-pointer shrink-0"
          >
            <span>Send</span>
            <Send className="w-3.5 h-3.5" />
          </button>
        </form>
      </div>
    </div>
  );
};
