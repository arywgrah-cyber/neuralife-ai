export interface UserProfile {
  name: string;
  monthlyBudget: number;
  goals: string[];
}

export interface Task {
  id: string;
  title: string;
  description: string;
  priority: "high" | "medium" | "low";
  status: "todo" | "in_progress" | "done";
  deadline: string;
  createdAt: string;
  aiGenerated?: boolean;
}

export interface Expense {
  id: string;
  amount: number;
  category: string;
  description: string;
  date: string;
  aiAdvice?: string;
}

export interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  content: string;
  timestamp: string;
}

export interface DailyPlan {
  date: string;
  tasks: Task[];
  aiSummary: string;
}

export interface MoodEntry {
  id: string;
  mood: "great" | "good" | "okay" | "bad" | "terrible";
  note: string;
  date: string;
}

export const MOOD_EMOJIS: Record<MoodEntry["mood"], string> = {
  great: "😄",
  good: "😊",
  okay: "😐",
  bad: "😔",
  terrible: "😢",
};

export const EXPENSE_CATEGORIES = [
  "Makanan",
  "Transportasi",
  "Belanja",
  "Hiburan",
  "Tagihan",
  "Pendidikan",
  "Kesehatan",
  "Lainnya",
];
