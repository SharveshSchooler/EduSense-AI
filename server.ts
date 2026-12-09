import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";

const app = express();
const PORT = 3000;

app.use(express.json({ limit: "10mb" }));

// Lazy initializer for Gemini client to prevent crash on startup if missing key
let aiClient: GoogleGenAI | null = null;
function getGenAIClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === "MY_GEMINI_API_KEY") {
    return null;
  }
  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });
  }
  return aiClient;
}

// API Routes
app.get("/api/health", (req, res) => {
  res.json({ status: "ok", service: "EduSense AI API" });
});

// Chatbot endpoint
app.post("/api/gemini/chat", async (req, res) => {
  try {
    const { message, history, context } = req.body;
    const ai = getGenAIClient();

    if (!ai) {
      return res.json({
        reply: `[Demo AI Mode] Here is guidance for your request: "${message}". In full AI mode, Gemini analyzes your Kaggle student performance metrics (Hours studied: ${context?.hoursStudied || 6}h/day, Attendance: ${context?.attendance || 92}%) to provide customized study guidance.`,
        isFallback: true,
      });
    }

    const langInstruction =
      context?.nativeName && context?.nativeName !== "English"
        ? `CRITICAL LANGUAGE INSTRUCTION: The user has selected regional language: ${context.nativeName} (${context.languageName}). You MUST answer all questions, explanations, quizzes, and study guidance directly in ${context.nativeName} (${context.languageName} language). Keep mathematical formulas or terms clear, but write all explanations, greetings, and feedback in ${context.nativeName}.`
        : "";

    const systemInstruction = `You are PIXO, an empathetic, highly intelligent AI Academic Tutor and Educational Coach for EduSense AI.
Your goal is to help students understand concepts, analyze their weak points, plan study schedules, explain formulas/laws clearly, generate practice quizzes, and motivate them.
${langInstruction}
Context about the student if provided:
${JSON.stringify(context || {})}
Keep explanations clear, engaging, formatted nicely with markdown bullet points, bold key terms, and concise steps. Always encourage the student!`;

    const chat = ai.chats.create({
      model: "gemini-3.6-flash",
      config: {
        systemInstruction,
        temperature: 0.7,
      },
    });

    const response = await chat.sendMessage({ message });
    return res.json({ reply: response.text });
  } catch (err: any) {
    console.error("Gemini Chat Error:", err);
    return res.status(500).json({ error: err?.message || "Failed to generate AI response." });
  }
});

// AI Predict & Performance Analysis endpoint
app.post("/api/gemini/predict", async (req, res) => {
  try {
    const { studentData } = req.body;
    const ai = getGenAIClient();

    if (!ai) {
      // Return rule-based fallback based on Kaggle factors
      const hours = studentData?.hoursStudied || 5;
      const prevScore = studentData?.previousScores || 75;
      const attendance = studentData?.attendance || 85;
      const predicted = Math.min(100, Math.round(prevScore * 0.4 + hours * 4 + attendance * 0.35 + (studentData?.tutoring ? 4 : 0)));
      const risk = attendance < 75 || predicted < 60 ? "High Risk" : predicted < 78 ? "Needs Attention" : "Safe";

      return res.json({
        currentScore: prevScore,
        predictedFinalScore: predicted,
        confidence: 88,
        riskLevel: risk,
        primaryWeakness: "Algebra fundamentals & Quiz speed",
        weaknessExplanation: `Based on an attendance rate of ${attendance}% and ${hours} weekly study hours, performance declines primarily in timed problem-solving sections due to concept retention gaps.`,
        recommendations: [
          `Increase daily study time from ${hours}h to ${Math.min(hours + 1.5, 8)}h focusing on weak sub-topics.`,
          "Complete 15 practice questions daily on quadratic equations and trigonometry.",
          "Maintain sleep hours above 7 hours for better cognitive retention prior to exam days.",
        ],
        insights: [
          `Attendance at ${attendance}% has a direct +12% correlation with final exam retention.`,
          "Tutoring sessions have boosted homework completion rate to 90%.",
          "High exam score probability if revision strategy is followed for 14 consecutive days.",
        ],
      });
    }

    const prompt = `Analyze this student dataset based on Kaggle Student Performance Factors:
${JSON.stringify(studentData, null, 2)}

Provide a JSON object with the following fields:
- predictedFinalScore (number 0-100)
- confidence (number 0-100)
- riskLevel ("Safe" | "Needs Attention" | "High Risk")
- primaryWeakness (short string)
- weaknessExplanation (string explaining root cause, e.g. "You lose marks in Algebra because...")
- recommendations (array of 3 specific actionable study steps)
- insights (array of 3 data insights e.g. "Attendance dropped by 14%", "Homework completion correlates with score")`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const parsed = JSON.parse(response.text || "{}");
    return res.json(parsed);
  } catch (err: any) {
    console.error("Gemini Predict Error:", err);
    return res.status(500).json({ error: err?.message || "Prediction error" });
  }
});

// Automated Student Academic Report Generator endpoint
app.post("/api/gemini/report", async (req, res) => {
  try {
    const { studentName, grade, subjectScores, attendance, hoursStudied, teacherNotes } = req.body;
    const ai = getGenAIClient();

    if (!ai) {
      return res.json({
        studentName: studentName || "Alex Rivera",
        overallGrade: grade || "B+",
        summary: `${studentName || "Alex"} demonstrates strong analytical potential, with outstanding participation in Science. However, inconsistent study habits and a recent 8% attendance fluctuation in Mathematics require targeted intervention.`,
        strengths: [
          "Exceptional conceptual grasping in Biology and Physics experiments.",
          "Active classroom engagement and strong collaborative group work skills.",
          "High assignment completion rate (94%)."
        ],
        weaknesses: [
          "Algebraic equation manipulation under timed quiz conditions.",
          "Inconsistent review schedule prior to mid-term assessments."
        ],
        recommendations: [
          "Allocate 45 minutes daily to step-by-step math problem solving.",
          "Utilize EduSense AI Interactive Tutor for instant trigonometry topic reviews.",
          "Set up weekly teacher check-ins on Thursday afternoons."
        ],
        parentAdvice: [
          "Encourage a structured 7:00 PM - 8:30 PM distraction-free study environment at home.",
          "Monitor daily sleep hygiene to ensure 7.5+ hours of sleep on school nights."
        ],
        nextSteps: [
          "Complete the AI-generated 14-day exam revision timetable.",
          "Attend two supplemental peer tutoring sessions in Math before Friday."
        ]
      });
    }

    const prompt = `You are a Senior Academic Counselor & Lead Educator writing a formal, detailed Student Academic Performance Report for parent and administrative review.
Student Details:
- Name: ${studentName}
- Grade/Class: ${grade}
- Subject Scores: ${JSON.stringify(subjectScores)}
- Attendance: ${attendance}%
- Weekly Study Hours: ${hoursStudied}h
- Teacher Observations: ${teacherNotes || "Good overall attitude, needs focus on exam speed."}

Generate a JSON report object with:
- studentName (string)
- overallGrade (string)
- summary (2-3 paragraphs high-level summary)
- strengths (array of 3 strings)
- weaknesses (array of 2-3 strings)
- recommendations (array of 3 actionable study steps)
- parentAdvice (array of 2 actionable advice items for parents at home)
- nextSteps (array of 2 immediate action items for the upcoming week)`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const report = JSON.parse(response.text || "{}");
    return res.json(report);
  } catch (err: any) {
    console.error("Gemini Report Error:", err);
    return res.status(500).json({ error: err?.message || "Report generation failed" });
  }
});

// AI Study Planner Generator endpoint
app.post("/api/gemini/plan", async (req, res) => {
  try {
    const { examDate, dailyHours, subjects, weakTopics } = req.body;
    const ai = getGenAIClient();

    if (!ai) {
      return res.json({
        totalDays: 14,
        dailyHours: dailyHours || 3,
        strategy: "Distributed Spaced Repetition with heavy early emphasis on weak subjects (Math & Physics), balanced with active recall quizzes.",
        timetable: [
          { day: "Monday", slots: [{ time: "05:00 PM - 06:15 PM", subject: "Mathematics", topic: "Quadratic Equations & Polynomials", type: "Concept Review & Practice" }, { time: "06:30 PM - 07:30 PM", subject: "Physics", topic: "Kinematics & Newton's Laws", type: "Formula Drills" }] },
          { day: "Tuesday", slots: [{ time: "05:00 PM - 06:15 PM", subject: "Chemistry", topic: "Periodic Table Trends & Bonding", type: "Flashcard Active Recall" }, { time: "06:30 PM - 07:30 PM", subject: "Mathematics", topic: "Trigonometric Identities", type: "Problem Set" }] },
          { day: "Wednesday", slots: [{ time: "05:00 PM - 06:15 PM", subject: "Biology", topic: "Cellular Respiration", type: "Diagram Labeling" }, { time: "06:30 PM - 07:30 PM", subject: "English", topic: "Essay Structure & Rhetoric", type: "Writing Practice" }] },
          { day: "Thursday", slots: [{ time: "05:00 PM - 06:15 PM", subject: "Mathematics", topic: "Weak Area: Algebra Review", type: "AI Tutor Quiz" }, { time: "06:30 PM - 07:30 PM", subject: "Physics", topic: "Work & Energy", type: "Past Paper Problems" }] },
          { day: "Friday", slots: [{ time: "05:00 PM - 06:30 PM", subject: "All Subjects", topic: "Weekly Full Mock Test", type: "Timed Exam Simulation" }] },
        ]
      });
    }

    const prompt = `Generate an AI Study Plan timetable for an upcoming exam on ${examDate}.
Daily Study Hours available: ${dailyHours} hours.
Subjects: ${JSON.stringify(subjects)}.
Weak Topics: ${JSON.stringify(weakTopics)}.

Respond with a JSON object:
- totalDays (number)
- dailyHours (number)
- strategy (summary string of the learning strategy)
- timetable (array of 5 day objects, each with 'day' string and 'slots' array where slot has time, subject, topic, type)`;

    const response = await ai.models.generateContent({
      model: "gemini-3.6-flash",
      contents: prompt,
      config: {
        responseMimeType: "application/json",
      },
    });

    const plan = JSON.parse(response.text || "{}");
    return res.json(plan);
  } catch (err: any) {
    console.error("Gemini Plan Error:", err);
    return res.status(500).json({ error: err?.message || "Plan generation failed" });
  }
});

async function startServer() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), "dist");
    app.use(express.static(distPath));
    app.get("*", (req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`EduSense AI server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
