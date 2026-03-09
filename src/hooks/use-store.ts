import { create } from "zustand";
import { persist } from "zustand/middleware";
import {
  UserProfile,
  Task,
  Expense,
  ChatMessage,
  MoodEntry,
} from "@/types/store";

interface AppStore {
  // User
  profile: UserProfile;
  setProfile: (profile: Partial<UserProfile>) => void;
  isOnboarded: boolean;
  setOnboarded: (v: boolean) => void;

  // Premium
  isPremium: boolean;
  unlockPremium: () => void;

  // Tasks
  tasks: Task[];
  addTask: (task: Task) => void;
  updateTask: (id: string, task: Partial<Task>) => void;
  removeTask: (id: string) => void;
  setTasks: (tasks: Task[]) => void;

  // Expenses
  expenses: Expense[];
  addExpense: (expense: Expense) => void;
  removeExpense: (id: string) => void;
  setExpenses: (expenses: Expense[]) => void;

  // Chat
  chatMessages: ChatMessage[];
  addChatMessage: (msg: ChatMessage) => void;
  clearChat: () => void;

  // AI Plan
  todayPlan: string;
  setTodayPlan: (plan: string) => void;

  // Mood
  moods: MoodEntry[];
  addMood: (mood: MoodEntry) => void;
  setMoods: (moods: MoodEntry[]) => void;

  // Sample data
  loadSampleData: () => void;
  clearAllData: () => void;
}

const SAMPLE_TASKS: Task[] = [
  { id: "s1", title: "Kerjain laporan bulanan", description: "Deadline jumat", priority: "high", status: "in_progress", deadline: new Date().toISOString().slice(0, 10), createdAt: new Date().toISOString() },
  { id: "s2", title: "Olahraga pagi 30 menit", description: "Jogging atau yoga", priority: "medium", status: "todo", deadline: new Date().toISOString().slice(0, 10), createdAt: new Date().toISOString() },
  { id: "s3", title: "Belajar React Native", description: "Module 5: Navigation", priority: "medium", status: "todo", deadline: new Date(Date.now() + 86400000).toISOString().slice(0, 10), createdAt: new Date().toISOString() },
  { id: "s4", title: "Belanja groceries", description: "Sayur, buah, telur", priority: "low", status: "todo", deadline: new Date().toISOString().slice(0, 10), createdAt: new Date().toISOString() },
  { id: "s5", title: "Review PR tim", description: "3 PR pending", priority: "high", status: "done", deadline: new Date().toISOString().slice(0, 10), createdAt: new Date().toISOString() },
];

const SAMPLE_EXPENSES: Expense[] = [
  { id: "e1", amount: 45000, category: "Makanan", description: "Makan siang nasi padang", date: new Date().toISOString().slice(0, 10) },
  { id: "e2", amount: 25000, category: "Transportasi", description: "Grab ke kantor", date: new Date().toISOString().slice(0, 10) },
  { id: "e3", amount: 150000, category: "Belanja", description: "Beli buku programming", date: new Date(Date.now() - 86400000).toISOString().slice(0, 10) },
  { id: "e4", amount: 80000, category: "Hiburan", description: "Nonton bioskop", date: new Date(Date.now() - 86400000).toISOString().slice(0, 10) },
  { id: "e5", amount: 35000, category: "Makanan", description: "Kopi + snack", date: new Date().toISOString().slice(0, 10) },
  { id: "e6", amount: 500000, category: "Tagihan", description: "Internet bulanan", date: new Date(Date.now() - 172800000).toISOString().slice(0, 10) },
  { id: "e7", amount: 200000, category: "Kesehatan", description: "Vitamin & suplemen", date: new Date(Date.now() - 259200000).toISOString().slice(0, 10) },
  { id: "e8", amount: 65000, category: "Makanan", description: "Dinner sama temen", date: new Date(Date.now() - 86400000).toISOString().slice(0, 10) },
];

const SAMPLE_MOODS: MoodEntry[] = [
  { id: "m1", mood: "good", note: "Produktif hari ini!", date: new Date().toISOString().slice(0, 10) },
  { id: "m2", mood: "great", note: "Dapet kabar bagus", date: new Date(Date.now() - 86400000).toISOString().slice(0, 10) },
  { id: "m3", mood: "okay", note: "Biasa aja", date: new Date(Date.now() - 172800000).toISOString().slice(0, 10) },
  { id: "m4", mood: "good", note: "Olahraga pagi", date: new Date(Date.now() - 259200000).toISOString().slice(0, 10) },
  { id: "m5", mood: "bad", note: "Kurang tidur", date: new Date(Date.now() - 345600000).toISOString().slice(0, 10) },
];

export const useStore = create<AppStore>()(
  persist(
    (set) => ({
      // User
      profile: { name: "", monthlyBudget: 5000000, goals: [] },
      setProfile: (p) =>
        set((s) => ({ profile: { ...s.profile, ...p } })),
      isOnboarded: false,
      setOnboarded: (v) => set({ isOnboarded: v }),

      // Premium
      isPremium: false,
      unlockPremium: () => set({ isPremium: true }),

      // Tasks
      tasks: [],
      addTask: (task) =>
        set((s) => ({ tasks: [...s.tasks, task] })),
      updateTask: (id, task) =>
        set((s) => ({
          tasks: s.tasks.map((t) => (t.id === id ? { ...t, ...task } : t)),
        })),
      removeTask: (id) =>
        set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),
      setTasks: (tasks) => set({ tasks }),

      // Expenses
      expenses: [],
      addExpense: (expense) =>
        set((s) => ({ expenses: [...s.expenses, expense] })),
      removeExpense: (id) =>
        set((s) => ({ expenses: s.expenses.filter((e) => e.id !== id) })),
      setExpenses: (expenses) => set({ expenses }),

      // Chat
      chatMessages: [],
      addChatMessage: (msg) =>
        set((s) => ({ chatMessages: [...s.chatMessages, msg] })),
      clearChat: () => set({ chatMessages: [] }),

      // AI Plan
      todayPlan: "",
      setTodayPlan: (plan) => set({ todayPlan: plan }),

      // Mood
      moods: [],
      addMood: (mood) =>
        set((s) => ({ moods: [...s.moods, mood] })),
      setMoods: (moods) => set({ moods }),

      // Sample data
      loadSampleData: () =>
        set({
          tasks: SAMPLE_TASKS,
          expenses: SAMPLE_EXPENSES,
          moods: SAMPLE_MOODS,
          todayPlan: "🚀 Hari ini fokus ke laporan dulu (prioritas tinggi), lalu olahraga siang biar fresh. Sore bisa belajar React Native. Belanja groceries bisa sambil jalan pulang.\n\n💡 Tips: Kerjain laporan pas pagi (08-11) waktu otak paling tajam!",
        }),
      clearAllData: () =>
        set({
          tasks: [],
          expenses: [],
          moods: [],
          chatMessages: [],
          todayPlan: "",
          isOnboarded: false,
          isPremium: false,
          profile: { name: "", monthlyBudget: 5000000, goals: [] },
        }),
    }),
    { name: "neuralife-storage" }
  )
);
