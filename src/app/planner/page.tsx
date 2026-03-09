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
  CheckCircle,
  Circle,
  Clock,
  Calendar,
} from "lucide-react";
import { Task } from "@/types/store";

export default function PlannerPage() {
  const {
    profile,
    isPremium,
    tasks,
    addTask,
    updateTask,
    removeTask,
    todayPlan,
    setTodayPlan,
  } = useStore();

  const [showAdd, setShowAdd] = useState(false);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [priority, setPriority] = useState<"high" | "medium" | "low">("medium");
  const [deadline, setDeadline] = useState(new Date().toISOString().slice(0, 10));
  const [aiLoading, setAiLoading] = useState(false);

  const handleAddTask = () => {
    if (!title.trim()) return;
    const newTask: Task = {
      id: crypto.randomUUID(),
      title: title.trim(),
      description: description.trim(),
      priority,
      status: "todo",
      deadline,
      createdAt: new Date().toISOString(),
    };
    addTask(newTask);
    setTitle("");
    setDescription("");
    setPriority("medium");
    setShowAdd(false);
  };

  const toggleStatus = (task: Task) => {
    const next = task.status === "todo" ? "in_progress" : task.status === "in_progress" ? "done" : "todo";
    updateTask(task.id, { status: next });
  };

  const generatePlan = async () => {
    setAiLoading(true);
    try {
      const res = await fetch("/api/ai/plan", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ tasks, profile }),
      });
      const data = await res.json();
      if (data.result) setTodayPlan(data.result);
    } catch {
      // silently fail
    } finally {
      setAiLoading(false);
    }
  };

  const activeTasks = tasks.filter((t) => t.status !== "done");
  const doneTasks = tasks.filter((t) => t.status === "done");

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
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center shadow-sm">
              <Calendar className="w-4 h-4 text-white" />
            </div>
            <h1 className="font-bold text-sm dark:text-white tracking-tight">
              AI Daily Planner
            </h1>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <div className="max-w-2xl mx-auto px-4 sm:px-6 py-6 pb-24 sm:pb-8">
        {/* AI Generate Plan */}
        <div className="bg-gradient-to-r from-cyan-500/5 to-blue-500/5 rounded-2xl p-5 mb-6 border border-cyan-500/10 dark:border-cyan-500/10">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-cyan-500 to-blue-500 flex items-center justify-center">
                <Brain className="w-3.5 h-3.5 text-white" />
              </div>
              <span className="text-sm font-bold text-cyan-700 dark:text-cyan-300">
                Rencana AI
              </span>
            </div>
            <Button
              size="sm"
              onClick={generatePlan}
              disabled={aiLoading}
              className="bg-gradient-to-r from-cyan-500 to-blue-500 text-xs shadow-lg shadow-cyan-500/20 h-8"
            >
              {aiLoading ? (
                <>
                  <Loader2 className="w-3 h-3 mr-1 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="w-3 h-3 mr-1" />
                  Generate
                </>
              )}
            </Button>
          </div>
          {todayPlan ? (
            <p className="text-sm text-gray-600 dark:text-gray-400 whitespace-pre-line leading-relaxed">
              {todayPlan}
            </p>
          ) : (
            <p className="text-sm text-gray-400 dark:text-gray-500 italic">
              Tambahkan tugas lalu klik &ldquo;Generate&rdquo; untuk dapat jadwal optimal dari AI.
            </p>
          )}
        </div>

        {/* Add Task */}
        <div className="mb-6">
          {!showAdd ? (
            <Button
              variant="outline"
              onClick={() => setShowAdd(true)}
              className="w-full h-11 border-dashed border-gray-200 dark:border-gray-800 hover:border-cyan-300 dark:hover:border-cyan-700 hover:bg-cyan-500/5 transition-all"
            >
              <Plus className="w-4 h-4 mr-2" />
              Tambah Tugas
            </Button>
          ) : (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-5"
            >
              <Input
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Judul tugas..."
                className="mb-3 h-11"
                autoFocus
                onKeyDown={(e) => { if (e.key === "Enter") handleAddTask(); }}
              />
              <Input
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Deskripsi (opsional)"
                className="mb-3 h-11"
              />
              <div className="flex gap-2 mb-4">
                <select
                  value={priority}
                  onChange={(e) => setPriority(e.target.value as "high" | "medium" | "low")}
                  className="flex-1 rounded-xl border border-gray-200 dark:border-gray-700 bg-transparent px-3 py-2.5 text-sm dark:text-white"
                >
                  <option value="high">Prioritas Tinggi</option>
                  <option value="medium">Prioritas Sedang</option>
                  <option value="low">Prioritas Rendah</option>
                </select>
                <Input type="date" value={deadline} onChange={(e) => setDeadline(e.target.value)} className="flex-1 h-11" />
              </div>
              <div className="flex gap-2">
                <Button onClick={handleAddTask} className="bg-gradient-to-r from-cyan-500 to-blue-500 shadow-sm" disabled={!title.trim()}>
                  Tambah
                </Button>
                <Button variant="ghost" onClick={() => setShowAdd(false)} className="text-gray-400">
                  Batal
                </Button>
              </div>
            </motion.div>
          )}
        </div>

        {/* Active Tasks */}
        <div className="mb-6">
          <h2 className="text-xs font-bold text-gray-400 dark:text-gray-500 mb-3 flex items-center gap-2 uppercase tracking-wider">
            <Clock className="w-3.5 h-3.5" />
            Tugas Aktif ({activeTasks.length})
          </h2>
          <AnimatePresence>
            {activeTasks.length === 0 ? (
              <div className="text-center py-10">
                <div className="w-14 h-14 rounded-2xl bg-gray-100 dark:bg-gray-800 flex items-center justify-center mx-auto mb-3">
                  <Calendar className="w-6 h-6 text-gray-300 dark:text-gray-600" />
                </div>
                <p className="text-sm text-gray-400 dark:text-gray-500">Belum ada tugas. Tambahkan tugas pertamamu!</p>
              </div>
            ) : (
              <div className="space-y-2">
                {activeTasks.map((task) => (
                  <motion.div
                    key={task.id}
                    layout
                    initial={{ opacity: 0, x: -16 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: 16 }}
                    className="card-hover bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-4 flex items-start gap-3"
                  >
                    <button onClick={() => toggleStatus(task)} className="mt-0.5 shrink-0">
                      {task.status === "in_progress" ? (
                        <Clock className="w-5 h-5 text-blue-500" />
                      ) : (
                        <Circle className="w-5 h-5 text-gray-300 dark:text-gray-600 hover:text-emerald-500 transition-colors" />
                      )}
                    </button>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <p className="text-sm font-semibold dark:text-white truncate">{task.title}</p>
                        <span className={`text-[10px] px-2 py-0.5 rounded-lg font-semibold ${
                          task.priority === "high"
                            ? "bg-red-500/10 text-red-600 dark:text-red-400"
                            : task.priority === "medium"
                            ? "bg-yellow-500/10 text-yellow-600 dark:text-yellow-400"
                            : "bg-green-500/10 text-green-600 dark:text-green-400"
                        }`}>
                          {task.priority}
                        </span>
                        {task.aiGenerated && <Sparkles className="w-3 h-3 text-cyan-500" />}
                      </div>
                      {task.description && (
                        <p className="text-xs text-gray-400 mb-1 leading-relaxed">{task.description}</p>
                      )}
                      <p className="text-[11px] text-gray-400">Deadline: {task.deadline}</p>
                    </div>
                    <button onClick={() => removeTask(task.id)} className="text-gray-300 hover:text-red-500 transition-colors shrink-0">
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </motion.div>
                ))}
              </div>
            )}
          </AnimatePresence>
        </div>

        {/* Done Tasks */}
        {doneTasks.length > 0 && (
          <div>
            <h2 className="text-xs font-bold text-gray-400 dark:text-gray-500 mb-3 flex items-center gap-2 uppercase tracking-wider">
              <CheckCircle className="w-3.5 h-3.5 text-green-500" />
              Selesai ({doneTasks.length})
            </h2>
            <div className="space-y-2">
              {doneTasks.map((task) => (
                <div
                  key={task.id}
                  className="bg-white/50 dark:bg-gray-900/50 rounded-2xl border border-gray-100 dark:border-gray-800 p-4 flex items-center gap-3 opacity-50"
                >
                  <button onClick={() => toggleStatus(task)}>
                    <CheckCircle className="w-5 h-5 text-green-500" />
                  </button>
                  <p className="text-sm line-through text-gray-400 flex-1 truncate">{task.title}</p>
                  <button onClick={() => removeTask(task.id)} className="text-gray-300 hover:text-red-500 transition-colors">
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
