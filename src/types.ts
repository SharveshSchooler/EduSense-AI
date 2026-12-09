export type UserRole = "student" | "teacher" | "parent" | "guest";

export type RiskLevel = "Safe" | "Needs Attention" | "High Risk";

export interface KaggleStudentFactors {
  studentId: string;
  name: string;
  avatar: string;
  grade: string;
  attendance: number; // Percentage, e.g., 92
  hoursStudied: number; // Weekly study hours, e.g., 6.5
  previousScores: number; // Average score 0-100
  sleepHours: number; // Daily sleep hours, e.g., 7.5
  internetAccess: boolean;
  parentalInvolvement: "Low" | "Medium" | "High";
  tutoring: boolean;
  physicalActivity: number; // Weekly hours, e.g., 3.5
  examScore: number; // Actual current exam score 0-100
  studyTime: "Low" | "Medium" | "High";
}

export interface SubjectPortion {
  id: string;
  topicName: string;
  chapter: string;
  status: "Completed" | "In Progress" | "Yet to Complete";
  masteryScore?: number; // e.g., 88%
  completedDate?: string;
  targetDate?: string;
  estimatedHours?: number;
  notes?: string;
  detailedNotes?: {
    summary: string;
    keyPoints: string[];
    formulasOrDefinitions?: string[];
    examTips?: string;
    practiceQuestions?: string[];
  };
}

export interface SubjectDetail {
  id: string;
  name: string;
  code: string;
  currentScore: number;
  predictedScore: number;
  attendancePct: number;
  assignmentsCompleted: number;
  totalAssignments: number;
  weakTopics: string[];
  strongTopics: string[];
  weaknessDiagnostic: string; // e.g., "You lose most marks in Algebra because..."
  color: string;
  portions?: SubjectPortion[];
}

export interface Assignment {
  id: string;
  subject: string;
  title: string;
  dueDate: string;
  status: "Pending" | "Submitted" | "Graded";
  score?: number;
  maxScore?: number;
  aiHint?: string;
  submissionPhotoUrl?: string; // Photo of handwritten/typed homework uploaded by student
  submittedAt?: string;
  submissionNotes?: string;
  teacherFeedback?: string;
  teacherCorrectionNotes?: string;
  gradedAt?: string;
}

export interface StudentBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  earnedDate?: string;
  progress: number; // 0-100
  isUnlocked: boolean;
  category: "Streak" | "Score" | "Homework" | "AI Power User";
}

export interface DailyChallenge {
  id: string;
  title: string;
  rewardXP: number;
  completed: boolean;
  subject: string;
  timeEstimate: string;
}

export interface StudentFullProfile extends KaggleStudentFactors {
  email: string;
  overallScore: number;
  predictedFinalScore: number;
  confidencePct: number;
  riskLevel: RiskLevel;
  xpPoints: number;
  streakDays: number;
  subjects: SubjectDetail[];
  assignments: Assignment[];
  badges: StudentBadge[];
  challenges: DailyChallenge[];
  teacherFeedback?: string;
  parentAdvice?: string;
  aiRecommendations?: string[];
  aiInsights?: string[];
  scoreTrend?: { month: string; score: number }[];
}

export interface ChatMessage {
  id: string;
  sender: "user" | "bot";
  text: string;
  timestamp: string;
  suggestedAction?: string;
  isQuiz?: boolean;
  quizData?: {
    question: string;
    options: string[];
    correctIndex: number;
    explanation: string;
  };
}

export interface AcademicReport {
  studentName: string;
  overallGrade: string;
  summary: string;
  strengths: string[];
  weaknesses: string[];
  recommendations: string[];
  parentAdvice: string[];
  nextSteps: string[];
  generatedAt: string;
}

export interface TimetableSlot {
  time: string;
  subject: string;
  topic: string;
  type: string;
}

export interface TimetableDay {
  day: string;
  slots: TimetableSlot[];
}

export interface StudyPlan {
  totalDays: number;
  dailyHours: number;
  strategy: string;
  timetable: TimetableDay[];
}

export interface ClassAnalytics {
  className: string;
  totalStudents: number;
  avgAttendance: number;
  avgExamScore: number;
  predictedAvgScore: number;
  riskCounts: {
    safe: number;
    needsAttention: number;
    highRisk: number;
  };
  weakSubjects: { subject: string; avgScore: number; riskCount: number }[];
  assignmentCompletionRate: number;
  weeklyTrends: { week: string; attendance: number; score: number; studyHours: number }[];
}
