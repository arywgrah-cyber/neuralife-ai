"use client";

import { useState, useEffect } from "react";
import { useStore } from "@/hooks/use-store";
import { MoodEntry, MOOD_EMOJIS } from "@/types/store";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Brain,
  MessageCircle,
  Calendar,
  Wallet,
  Crown,
  Plus,
  CheckCircle,
  Clock,
  TrendingUp,
  ArrowRight,
  Sparkles,
  Settings,
  Database,
  ChevronRight,
} from "lucide-react";

const fadeIn = {
  hidden: { opacity: 0, y: 16 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: "easeOut" as const } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.06 } },
};

export default function DashboardPage() {
  const {
    profile, setProfile, isOnboarded, setOnboarded, isPremium,
    tasks, expenses, todayPlan, moods, addMood, loadSampleData,
  } = useStore();

  const [nameInput, setNameInput] = useState("");
  const [budgetInput, setBudgetInput] = useState("5000000");
  const [goalsInput, setGoalsInput] = useState("");
  const [mounted, setMounted] = useState(false);

  useEffect(() => { setMounted(true); }, []);

  if (!mounted) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="flex flex-col items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center animate-pulse shadow-lg shadow-emerald-500/20">
            <Brain className="w-5 h-5 text-white" />
          </div>
          <span className="text-sm text-gray-400 font-medium">Memuat...</span>
        </div>
      </div>
    );
  }

  // Onboarding
  if (!isOnboarded) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-4 relative grid-pattern">
        <div className="orb absolute top-20 -left-20 w-[400px] h-[400px] bg-emerald-400" />
        <div className="orb absolute bottom-20 -right-20 w-[300px] h-[300px] bg-cyan-400" />

        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="glass rounded-2xl p-8 max-w-md w-full relative z-10 shadow-xl"
        >
          <div className="text-center mb-8">
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ type: "spring", delay: 0.2 }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-emerald-500/25"
            >
              <Brain className="w-8 h-8 text-white" />
            </motion.div>
            <h1 className="text-2xl font-extrabold dark:text-white tracking-tight">Selamat Datang</h1>
            <p className="text-gray-400 text-sm mt-1.5">Kenalan dulu biar AI-nya lebih personal</p>
          </div>

          <div className="space-y-4">
            <div>
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Nama kamu</label>
              <Input value={nameInput} onChange={(e) => setNameInput(e.target.value)} placeholder="Contoh: Alex" className="mt-1.5 h-11" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Budget bulanan (Rp)</label>
              <Input type="number" value={budgetInput} onChange={(e) => setBudgetInput(e.target.value)} placeholder="5000000" className="mt-1.5 h-11" />
            </div>
            <div>
              <label className="text-xs font-semibold text-gray-500 dark:text-gray-400 uppercase tracking-wider">Goals kamu</label>
              <Input value={goalsInput} onChange={(e) => setGoalsInput(e.target.value)} placeholder="Nabung 10 juta, Belajar coding, Olahraga rutin" className="mt-1.5 h-11" />
              <p className="text-[11px] text-gray-400 mt-1">Pisahkan dengan koma</p>
            </div>

            <Button
              className="w-full h-12 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 shadow-lg shadow-emerald-500/25 font-semibold"
              onClick={() => {
                setProfile({ name: nameInput || "User", monthlyBudget: parseInt(budgetInput) || 5000000, goals: goalsInput.split(",").map((g) => g.trim()).filter(Boolean) });
                setOnboarded(true);
              }}
            >
              Mulai Pakai NeuraLife <ArrowRight className="w-4 h-4 ml-2" />
            </Button>

            <button
              className="w-full text-center text-xs text-gray-400 hover:text-gray-600 dark:hover:text-gray-300 transition-colors py-2 flex items-center justify-center gap-1.5"
              onClick={() => {
                setProfile({ name: "Alex", monthlyBudget: 5000000, goals: ["Nabung 10 juta", "Belajar coding", "Olahraga rutin"] });
                setOnboarded(true);
                loadSampleData();
              }}
            >
              <Database className="w-3 h-3" /> Coba demo mode
            </button>
          </div>
        </motion.div>
      </div>
    );
  }

  // Stats
  const todayTasks = tasks.filter((t) => t.status !== "done");
  const completedTasks = tasks.filter((t) => t.status === "done");
  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const budgetPercent = Math.round(((profile.monthlyBudget - totalSpent) / profile.monthlyBudget) * 100);
  const todayMood = moods.find((m) => m.date === new Date().toISOString().slice(0, 10));

  const greeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return "Selamat pagi";
    if (hour < 17) return "Selamat siang";
    return "Selamat malam";
  };

  const handleMood = (mood: MoodEntry["mood"]) => {
    addMood({ id: crypto.randomUUID(), mood, note: "", date: new Date().toISOString().slice(0, 10) });
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      {/* Nav */}
      <nav className="sticky top-0 z-50 bg-white/70 dark:bg-gray-950/70 backdrop-blur-xl border-b border-gray-100/80 dark:border-gray-800/50">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 h-14 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-sm">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg tracking-tight dark:text-white">Neura<span className="gradient-text">Life</span></span>
          </Link>
          <div className="flex items-center gap-1.5">
            {!isPremium && (
              <Link href="/payment">
                <Button size="sm" variant="ghost" className="text-xs text-emerald-600 dark:text-emerald-400 hover:bg-emerald-500/10">
                  <Crown className="w-3.5 h-3.5 mr-1" /> Premium
                </Button>
              </Link>
            )}
            <Link href="/settings">
              <Button variant="ghost" size="sm" className="p-2 text-gray-400 hover:text-gray-600 dark:hover:text-gray-300">
                <Settings className="w-4 h-4" />
              </Button>
            </Link>
            <ThemeToggle />
          </div>
        </div>
      </nav>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-6 pb-24 sm:pb-8">
        <motion.div initial="hidden" animate="visible" variants={stagger}>
          {/* Greeting */}
          <motion.div variants={fadeIn} className="flex items-center justify-between mb-8">
            <div className="flex items-center gap-3.5">
              <div className="w-12 h-12 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white font-bold text-lg shadow-lg shadow-emerald-500/20">
                {profile.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <h1 className="text-xl font-bold dark:text-white tracking-tight">{greeting()}, {profile.name}!</h1>
                <p className="text-sm text-gray-400">
                  {new Date().toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" })}
                </p>
              </div>
            </div>
            {tasks.length === 0 && expenses.length === 0 && (
              <Button variant="ghost" size="sm" onClick={loadSampleData} className="text-xs text-gray-400 hover:text-emerald-600 hidden sm:flex">
                <Database className="w-3 h-3 mr-1" /> Load Demo
              </Button>
            )}
          </motion.div>

          {/* Mood Tracker */}
          <motion.div variants={fadeIn}>
            {!todayMood ? (
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 mb-6">
                <p className="text-sm font-semibold dark:text-white mb-3">Gimana perasaanmu hari ini?</p>
                <div className="flex items-center gap-3">
                  {(Object.entries(MOOD_EMOJIS) as [MoodEntry["mood"], string][]).map(([key, emoji]) => (
                    <button key={key} onClick={() => handleMood(key)} className="text-2xl hover:scale-125 active:scale-95 transition-transform p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800" title={key}>
                      {emoji}
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              <div className="bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 rounded-2xl p-5 mb-6 border border-emerald-500/10 dark:border-emerald-500/10 flex items-center gap-3">
                <span className="text-3xl">{MOOD_EMOJIS[todayMood.mood]}</span>
                <div>
                  <p className="text-sm font-semibold dark:text-white capitalize">Mood hari ini: {todayMood.mood}</p>
                  <p className="text-xs text-gray-400">Tap emoji untuk update</p>
                </div>
              </div>
            )}
          </motion.div>

          {/* Stats Cards */}
          <motion.div variants={fadeIn} className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
            {[
              { icon: Clock, label: "Tugas Aktif", value: todayTasks.length, color: "text-emerald-500", bg: "bg-emerald-500/10" },
              { icon: CheckCircle, label: "Selesai", value: completedTasks.length, color: "text-green-500", bg: "bg-green-500/10" },
              { icon: Wallet, label: "Pengeluaran", value: totalSpent > 0 ? `${(totalSpent / 1000).toFixed(0)}K` : "0", color: "text-cyan-500", bg: "bg-cyan-500/10" },
              { icon: TrendingUp, label: "Sisa Budget", value: `${budgetPercent}%`, color: "text-violet-500", bg: "bg-violet-500/10" },
            ].map((stat) => (
              <div key={stat.label} className="card-hover bg-white dark:bg-gray-900 rounded-2xl p-4 border border-gray-100 dark:border-gray-800">
                <div className={`w-8 h-8 rounded-lg ${stat.bg} flex items-center justify-center mb-3`}>
                  <stat.icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <p className="text-2xl font-bold dark:text-white tracking-tight">{stat.value}</p>
                <p className="text-xs text-gray-400 mt-0.5">{stat.label}</p>
              </div>
            ))}
          </motion.div>

          {/* Mood History */}
          {moods.length > 1 && (
            <motion.div variants={fadeIn}>
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 mb-6">
                <h3 className="text-sm font-semibold dark:text-white mb-4">Mood 7 Hari Terakhir</h3>
                <div className="flex items-end gap-1 justify-between">
                  {Array.from({ length: 7 }).map((_, i) => {
                    const date = new Date(Date.now() - (6 - i) * 86400000).toISOString().slice(0, 10);
                    const dayMood = moods.find((m) => m.date === date);
                    const dayLabel = new Date(date).toLocaleDateString("id-ID", { weekday: "short" }).slice(0, 2);
                    return (
                      <div key={date} className="flex flex-col items-center gap-1.5 flex-1">
                        <span className="text-lg">{dayMood ? MOOD_EMOJIS[dayMood.mood] : "·"}</span>
                        <span className="text-[10px] text-gray-400 font-medium">{dayLabel}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {/* AI Plan */}
          {todayPlan && (
            <motion.div variants={fadeIn}>
              <div className="bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 rounded-2xl p-5 mb-6 border border-emerald-500/10 dark:border-emerald-500/10">
                <div className="flex items-center gap-2.5 mb-3">
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                    <Brain className="w-3.5 h-3.5 text-white" />
                  </div>
                  <span className="text-sm font-bold text-emerald-700 dark:text-emerald-300">Rencana AI Hari Ini</span>
                </div>
                <p className="text-sm text-gray-600 dark:text-gray-400 whitespace-pre-line line-clamp-4 leading-relaxed">{todayPlan}</p>
                <Link href="/planner">
                  <Button variant="ghost" size="sm" className="mt-3 text-emerald-600 dark:text-emerald-400 p-0 h-auto text-xs font-semibold hover:bg-transparent hover:text-emerald-700">
                    Lihat selengkapnya <ChevronRight className="w-3 h-3 ml-0.5" />
                  </Button>
                </Link>
              </div>
            </motion.div>
          )}

          {/* Quick Actions */}
          <motion.div variants={fadeIn} className="grid sm:grid-cols-3 gap-3 mb-6">
            {[
              { href: "/chat", icon: MessageCircle, title: "AI Chat Advisor", desc: "Curhat & minta saran AI", gradient: "from-emerald-500 to-emerald-600", bg: "bg-emerald-500/10" },
              { href: "/planner", icon: Calendar, title: "AI Daily Planner", desc: "Atur jadwal dengan AI", gradient: "from-cyan-500 to-blue-500", bg: "bg-cyan-500/10" },
              { href: "/spending", icon: Wallet, title: "AI Spending Advisor", desc: "Kelola keuangan dengan AI", gradient: "from-violet-500 to-purple-500", bg: "bg-violet-500/10" },
            ].map((a) => (
              <Link key={a.href} href={a.href} className="block">
                <div className="card-hover bg-white dark:bg-gray-900 rounded-2xl p-5 border border-gray-100 dark:border-gray-800 cursor-pointer group">
                  <div className={`w-10 h-10 rounded-xl bg-gradient-to-br ${a.gradient} flex items-center justify-center mb-4 shadow-sm`}>
                    <a.icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="font-bold text-sm dark:text-white mb-1">{a.title}</h3>
                  <p className="text-xs text-gray-400 mb-3">{a.desc}</p>
                  <span className="text-xs font-semibold text-emerald-600 dark:text-emerald-400 flex items-center gap-1 group-hover:gap-2 transition-all">
                    Mulai <ChevronRight className="w-3 h-3" />
                  </span>
                </div>
              </Link>
            ))}
          </motion.div>

          {/* Recent Tasks */}
          <motion.div variants={fadeIn}>
            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 mb-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-bold text-sm dark:text-white flex items-center gap-2">
                  <Clock className="w-4 h-4 text-gray-400" />
                  Tugas Terbaru
                </h2>
                <Link href="/planner">
                  <Button variant="ghost" size="sm" className="text-xs text-gray-400 hover:text-emerald-600 h-8">
                    <Plus className="w-3 h-3 mr-1" />Tambah
                  </Button>
                </Link>
              </div>
              {tasks.length === 0 ? (
                <div className="text-center py-10">
                  <div className="w-14 h-14 rounded-2xl bg-gray-50 dark:bg-gray-800 flex items-center justify-center mx-auto mb-3">
                    <Sparkles className="w-6 h-6 text-gray-300 dark:text-gray-600" />
                  </div>
                  <p className="text-sm text-gray-400 dark:text-gray-500">Belum ada tugas.</p>
                  <Link href="/planner" className="text-xs text-emerald-600 font-semibold hover:underline mt-1 inline-block">Mulai dari AI Planner</Link>
                </div>
              ) : (
                <div className="space-y-1">
                  {tasks.slice(0, 5).map((task) => (
                    <div key={task.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <div className={`w-2 h-2 rounded-full shrink-0 ${task.priority === "high" ? "bg-red-500" : task.priority === "medium" ? "bg-yellow-500" : "bg-green-500"}`} />
                      <div className="flex-1 min-w-0">
                        <p className={`text-sm font-medium dark:text-white truncate ${task.status === "done" ? "line-through text-gray-400 dark:text-gray-500" : ""}`}>{task.title}</p>
                        <p className="text-[11px] text-gray-400">{task.deadline}</p>
                      </div>
                      <span className={`text-[10px] px-2 py-1 rounded-lg font-semibold shrink-0 ${task.status === "done" ? "bg-green-500/10 text-green-600 dark:text-green-400" : task.status === "in_progress" ? "bg-blue-500/10 text-blue-600 dark:text-blue-400" : "bg-gray-100 text-gray-500 dark:bg-gray-800 dark:text-gray-400"}`}>
                        {task.status === "done" ? "Selesai" : task.status === "in_progress" ? "Dikerjakan" : "To Do"}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>

          {/* Spending Quick View */}
          {expenses.length > 0 && (
            <motion.div variants={fadeIn}>
              <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 mb-6">
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-sm dark:text-white flex items-center gap-2">
                    <Wallet className="w-4 h-4 text-gray-400" />
                    Pengeluaran Terakhir
                  </h2>
                  <Link href="/spending">
                    <Button variant="ghost" size="sm" className="text-xs text-gray-400 hover:text-emerald-600 h-8">Lihat semua</Button>
                  </Link>
                </div>
                <div className="space-y-1">
                  {[...expenses].reverse().slice(0, 3).map((e) => (
                    <div key={e.id} className="flex items-center justify-between p-3 rounded-xl hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors">
                      <div>
                        <p className="text-sm font-medium dark:text-white">{e.description}</p>
                        <p className="text-[11px] text-gray-400">{e.category} · {e.date}</p>
                      </div>
                      <p className="text-sm font-bold text-red-500">-Rp {e.amount.toLocaleString("id-ID")}</p>
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          )}

          {/* Premium CTA */}
          {!isPremium && (
            <motion.div variants={fadeIn}>
              <Link href="/payment">
                <div className="relative rounded-2xl overflow-hidden cursor-pointer group">
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-500" />
                  <div className="relative p-6 flex items-center gap-4">
                    <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center shrink-0">
                      <Crown className="w-6 h-6 text-white" />
                    </div>
                    <div className="flex-1">
                      <h3 className="font-bold text-white">Upgrade ke Premium</h3>
                      <p className="text-sm text-white/70">AI tanpa batas + fitur canggih — Rp 29.000 sekali bayar</p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-white/70 group-hover:translate-x-1 transition-transform shrink-0" />
                  </div>
                </div>
              </Link>
            </motion.div>
          )}
        </motion.div>
      </div>
    </div>
  );
}
