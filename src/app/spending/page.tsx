"use client";

import { useState } from "react";
import { useStore } from "@/hooks/use-store";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  Brain,
  ArrowLeft,
  Plus,
  Trash2,
  Sparkles,
  Loader2,
  Wallet,
  TrendingDown,
  TrendingUp,
  PieChart,
} from "lucide-react";
import { Expense, EXPENSE_CATEGORIES } from "@/types/store";

const CHART_COLORS = [
  "#8b5cf6", // violet
  "#ec4899", // pink
  "#06b6d4", // cyan
  "#f59e0b", // amber
  "#10b981", // emerald
  "#ef4444", // red
  "#3b82f6", // blue
  "#f97316", // orange
];

function DonutChart({ data, total }: { data: [string, number][]; total: number }) {
  const size = 160;
  const strokeWidth = 28;
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  let cumulativePercent = 0;

  return (
    <div className="flex items-center gap-6">
      <div className="relative shrink-0">
        <svg width={size} height={size} className="-rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="currentColor"
            className="text-gray-100 dark:text-gray-800"
            strokeWidth={strokeWidth}
          />
          {data.map(([, amt], i) => {
            const percent = amt / total;
            const offset = circumference * (1 - percent);
            const rotation = cumulativePercent * 360;
            cumulativePercent += percent;
            return (
              <circle
                key={i}
                cx={size / 2}
                cy={size / 2}
                r={radius}
                fill="none"
                stroke={CHART_COLORS[i % CHART_COLORS.length]}
                strokeWidth={strokeWidth}
                strokeDasharray={`${circumference}`}
                strokeDashoffset={offset}
                strokeLinecap="round"
                style={{
                  transform: `rotate(${rotation}deg)`,
                  transformOrigin: "center",
                  transition: "stroke-dashoffset 0.6s ease",
                }}
              />
            );
          })}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <p className="text-[10px] text-gray-400">Total</p>
          <p className="text-sm font-bold dark:text-white">
            {(total / 1000).toFixed(0)}K
          </p>
        </div>
      </div>
      <div className="flex-1 space-y-1.5">
        {data.map(([cat, amt], i) => (
          <div key={cat} className="flex items-center gap-2">
            <div
              className="w-2.5 h-2.5 rounded-full shrink-0"
              style={{ backgroundColor: CHART_COLORS[i % CHART_COLORS.length] }}
            />
            <span className="text-xs text-gray-500 dark:text-gray-400 flex-1 truncate">
              {cat}
            </span>
            <span className="text-xs font-medium dark:text-gray-300">
              {Math.round((amt / total) * 100)}%
            </span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SpendingPage() {
  const { profile, isPremium, expenses, addExpense, removeExpense } =
    useStore();

  const [showAdd, setShowAdd] = useState(false);
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0]);
  const [description, setDescription] = useState("");
  const [aiAdvice, setAiAdvice] = useState("");
  const [aiLoading, setAiLoading] = useState(false);
  const [question, setQuestion] = useState("");

  const totalSpent = expenses.reduce((sum, e) => sum + e.amount, 0);
  const remaining = profile.monthlyBudget - totalSpent;
  const budgetPercent = Math.round((totalSpent / profile.monthlyBudget) * 100);

  const handleAddExpense = () => {
    if (!amount || !description.trim()) return;
    const newExpense: Expense = {
      id: crypto.randomUUID(),
      amount: parseInt(amount),
      category,
      description: description.trim(),
      date: new Date().toISOString().slice(0, 10),
    };
    addExpense(newExpense);
    setAmount("");
    setDescription("");
    setShowAdd(false);
  };

  const getAiAdvice = async () => {
    setAiLoading(true);
    try {
      const res = await fetch("/api/ai/spending", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          expenses,
          monthlyBudget: profile.monthlyBudget,
          question: question.trim(),
        }),
      });
      const data = await res.json();
      if (data.result) {
        setAiAdvice(data.result);
        setQuestion("");
      }
    } catch {
      setAiAdvice("Maaf, gagal mendapatkan analisis. Coba lagi.");
    } finally {
      setAiLoading(false);
    }
  };

  // Group expenses by category
  const byCategory = expenses.reduce(
    (acc, e) => {
      acc[e.category] = (acc[e.category] || 0) + e.amount;
      return acc;
    },
    {} as Record<string, number>
  );

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/70 dark:bg-gray-950/70 backdrop-blur-xl border-b border-gray-100/80 dark:border-gray-800/50 px-4 sm:px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="p-2 text-gray-400 hover:text-gray-600">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center shadow-sm">
              <Wallet className="w-4 h-4 text-white" />
            </div>
            <h1 className="font-bold text-sm dark:text-white tracking-tight">
              AI Spending Advisor
            </h1>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 pb-24 sm:pb-8">
        {/* Budget Overview */}
        <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-bold text-sm dark:text-white">Budget Bulanan</h2>
            <span className="text-xs text-gray-400">
              Rp {profile.monthlyBudget.toLocaleString("id-ID")}
            </span>
          </div>

          {/* Progress Bar */}
          <div className="w-full bg-gray-100 dark:bg-gray-800 rounded-full h-3 mb-3">
            <div
              className={`h-3 rounded-full transition-all ${
                budgetPercent > 80
                  ? "bg-red-500"
                  : budgetPercent > 50
                  ? "bg-yellow-500"
                  : "bg-emerald-500"
              }`}
              style={{ width: `${Math.min(budgetPercent, 100)}%` }}
            />
          </div>

          <div className="grid grid-cols-3 gap-3 text-center">
            <div>
              <p className="text-xs text-gray-400">Terpakai</p>
              <p className="font-semibold text-sm dark:text-white flex items-center justify-center gap-1">
                <TrendingDown className="w-3 h-3 text-red-400" />
                Rp {(totalSpent / 1000).toFixed(0)}K
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Sisa</p>
              <p className="font-semibold text-sm dark:text-white flex items-center justify-center gap-1">
                <TrendingUp className="w-3 h-3 text-green-400" />
                Rp {(remaining / 1000).toFixed(0)}K
              </p>
            </div>
            <div>
              <p className="text-xs text-gray-400">Persentase</p>
              <p
                className={`font-semibold text-sm ${
                  budgetPercent > 80
                    ? "text-red-500"
                    : budgetPercent > 50
                    ? "text-yellow-500"
                    : "text-emerald-500"
                }`}
              >
                {budgetPercent}%
              </p>
            </div>
          </div>
        </div>

        {/* Category Chart */}
        {Object.keys(byCategory).length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5 mb-6"
          >
            <div className="flex items-center gap-2 mb-4">
              <PieChart className="w-4 h-4 text-purple-500" />
              <h2 className="font-semibold dark:text-white text-sm">
                Grafik Pengeluaran
              </h2>
            </div>
            <DonutChart
              data={Object.entries(byCategory).sort(([, a], [, b]) => b - a)}
              total={totalSpent}
            />
          </motion.div>
        )}

        {/* AI Advisor */}
        <div className="bg-gradient-to-r from-violet-500/5 to-purple-500/5 rounded-2xl p-5 mb-6 border border-violet-500/10 dark:border-violet-500/10">
          <div className="flex items-center gap-2.5 mb-3">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-violet-500 to-purple-500 flex items-center justify-center">
              <Brain className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="text-sm font-bold text-violet-700 dark:text-violet-300">
              AI Spending Advisor
            </span>
          </div>

          <div className="flex gap-2 mb-3">
            <Input
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              placeholder="Tanya AI, mis: Mau beli laptop 8 juta, gimana?"
              className="text-sm"
              onKeyDown={(e) => {
                if (e.key === "Enter") getAiAdvice();
              }}
            />
            <Button
              onClick={getAiAdvice}
              disabled={aiLoading}
              className="bg-gradient-to-r from-violet-500 to-purple-500 shrink-0 shadow-lg shadow-violet-500/20"
            >
              {aiLoading ? (
                <Loader2 className="w-4 h-4 animate-spin" />
              ) : (
                <Sparkles className="w-4 h-4" />
              )}
            </Button>
          </div>

          {aiAdvice && (
            <motion.div
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white/60 dark:bg-gray-900/60 rounded-xl p-4 text-sm text-gray-600 dark:text-gray-400 whitespace-pre-line leading-relaxed"
            >
              {aiAdvice}
            </motion.div>
          )}
        </div>

        {/* Add Expense */}
        <div className="mb-4">
          {!showAdd ? (
            <Button
              variant="outline"
              onClick={() => setShowAdd(true)}
              className="w-full h-11 border-dashed border-gray-200 dark:border-gray-800 hover:border-violet-300 dark:hover:border-violet-700 hover:bg-violet-500/5 transition-all"
            >
              <Plus className="w-4 h-4 mr-2" />
              Catat Pengeluaran
            </Button>
          ) : (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: "auto" }}
              className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5"
            >
              <div className="flex gap-2 mb-3">
                <Input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                  placeholder="Jumlah (Rp)"
                  className="flex-1"
                  autoFocus
                />
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="flex-1 rounded-lg border border-gray-200 dark:border-gray-700 bg-transparent px-3 py-2 text-sm dark:text-white"
                >
                  {EXPENSE_CATEGORIES.map((c) => (
                    <option key={c} value={c}>
                      {c}
                    </option>
                  ))}
                </select>
              </div>
              <Input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Deskripsi pengeluaran"
                className="mb-3"
                onKeyDown={(e) => {
                  if (e.key === "Enter") handleAddExpense();
                }}
              />
              <div className="flex gap-2">
                <Button
                  onClick={handleAddExpense}
                  className="bg-gradient-to-r from-violet-500 to-purple-500 shadow-sm"
                  disabled={!amount || !description.trim()}
                >
                  Simpan
                </Button>
                <Button variant="ghost" onClick={() => setShowAdd(false)}>
                  Batal
                </Button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Expense List */}
        <div>
          <h2 className="text-xs font-bold text-gray-400 dark:text-gray-500 mb-3 uppercase tracking-wider">
            Riwayat Pengeluaran ({expenses.length})
          </h2>
          <AnimatePresence>
            {expenses.length === 0 ? (
              <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-6 italic">
                Belum ada pengeluaran tercatat.
              </p>
            ) : (
              <div className="space-y-2">
                {[...expenses].reverse().map((expense) => (
                  <motion.div
                    key={expense.id}
                    layout
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 20 }}
                    className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4 flex items-center gap-3"
                  >
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-medium dark:text-white truncate">
                          {expense.description}
                        </p>
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-purple-100 text-purple-700 dark:bg-purple-900/30 dark:text-purple-400 shrink-0">
                          {expense.category}
                        </span>
                      </div>
                      <p className="text-xs text-gray-400">{expense.date}</p>
                    </div>
                    <p className="text-sm font-semibold text-red-500 shrink-0">
                      -Rp {expense.amount.toLocaleString("id-ID")}
                    </p>
                    <button
                      onClick={() => removeExpense(expense.id)}
                      className="text-gray-300 hover:text-red-500 transition-colors shrink-0"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </div>
  );
}
