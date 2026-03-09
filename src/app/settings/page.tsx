"use client";

import { useState } from "react";
import { useStore } from "@/hooks/use-store";
import { motion } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ThemeToggle } from "@/components/theme-toggle";
import {
  ArrowLeft,
  Settings,
  User,
  Target,
  Plus,
  X,
  Database,
  Download,
  Trash2,
  Crown,
  Info,
  AlertTriangle,
} from "lucide-react";

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.08 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.4 } },
};

export default function SettingsPage() {
  const { profile, isPremium, setProfile, loadSampleData, clearAllData } =
    useStore();

  const [name, setName] = useState(profile.name);
  const [budget, setBudget] = useState(profile.monthlyBudget.toString());
  const [newGoal, setNewGoal] = useState("");
  const [showClearConfirm, setShowClearConfirm] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSaveProfile = () => {
    setProfile({
      name: name.trim(),
      monthlyBudget: parseInt(budget) || 0,
    });
    setSaved(true);
    setTimeout(() => setSaved(false), 2000);
  };

  const handleAddGoal = () => {
    if (!newGoal.trim()) return;
    setProfile({ goals: [...profile.goals, newGoal.trim()] });
    setNewGoal("");
  };

  const handleRemoveGoal = (index: number) => {
    const updated = profile.goals.filter((_, i) => i !== index);
    setProfile({ goals: updated });
  };

  const handleClearAll = () => {
    clearAllData();
    setName("");
    setBudget("5000000");
    setShowClearConfirm(false);
  };

  const handleLoadSample = () => {
    loadSampleData();
  };

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 dark:bg-gray-950/80 backdrop-blur-md border-b border-gray-100 dark:border-gray-800 px-4 sm:px-6 h-14 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="p-1.5">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-600 flex items-center justify-center">
              <Settings className="w-4 h-4 text-white" />
            </div>
            <h1 className="font-semibold text-sm dark:text-white">
              Pengaturan
            </h1>
          </div>
        </div>
        <ThemeToggle />
      </header>

      <motion.div
        className="max-w-2xl mx-auto px-4 sm:px-6 py-6 pb-24 sm:pb-6"
        variants={containerVariants}
        initial="hidden"
        animate="visible"
      >
        {/* Premium Status */}
        <motion.div
          variants={cardVariants}
          className={`rounded-xl border p-4 mb-6 flex items-center gap-3 ${
            isPremium
              ? "bg-gradient-to-r from-amber-50 to-yellow-50 dark:from-amber-900/10 dark:to-yellow-900/10 border-amber-200 dark:border-amber-800"
              : "bg-white dark:bg-gray-900 border-gray-100 dark:border-gray-800"
          }`}
        >
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center ${
              isPremium
                ? "bg-gradient-to-br from-amber-400 to-yellow-500"
                : "bg-gray-100 dark:bg-gray-800"
            }`}
          >
            <Crown
              className={`w-5 h-5 ${
                isPremium ? "text-white" : "text-gray-400"
              }`}
            />
          </div>
          <div className="flex-1">
            <p className="text-sm font-semibold dark:text-white">
              {isPremium ? "Premium Aktif" : "Paket Gratis"}
            </p>
            <p className="text-xs text-gray-400">
              {isPremium
                ? "Semua fitur AI sudah terbuka"
                : "Upgrade untuk akses fitur AI tanpa batas"}
            </p>
          </div>
          {!isPremium && (
            <Link href="/payment">
              <Button
                size="sm"
                className="bg-gradient-to-r from-emerald-500 to-cyan-600 text-xs"
              >
                Upgrade
              </Button>
            </Link>
          )}
        </motion.div>

        {/* Profile Section */}
        <motion.div
          variants={cardVariants}
          className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5 mb-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <User className="w-4 h-4 text-emerald-500" />
            <h2 className="font-semibold text-sm dark:text-white">Profil</h2>
          </div>

          <div className="space-y-4">
            <div>
              <Label className="text-xs text-gray-500 dark:text-gray-400 mb-1.5 block">
                Nama
              </Label>
              <Input
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Nama kamu"
                className="text-sm"
              />
            </div>

            <div>
              <Label className="text-xs text-gray-500 dark:text-gray-400 mb-1.5 block">
                Budget Bulanan (Rp)
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400">
                  Rp
                </span>
                <Input
                  type="number"
                  value={budget}
                  onChange={(e) => setBudget(e.target.value)}
                  placeholder="5000000"
                  className="text-sm pl-9"
                />
              </div>
              <p className="text-[11px] text-gray-400 mt-1">
                Saat ini: Rp {profile.monthlyBudget.toLocaleString("id-ID")}
              </p>
            </div>

            <Button
              onClick={handleSaveProfile}
              className="w-full bg-gradient-to-r from-emerald-500 to-cyan-600"
            >
              {saved ? "Tersimpan!" : "Simpan Profil"}
            </Button>
          </div>
        </motion.div>

        {/* Goals Section */}
        <motion.div
          variants={cardVariants}
          className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5 mb-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Target className="w-4 h-4 text-cyan-500" />
            <h2 className="font-semibold text-sm dark:text-white">
              Target & Goals
            </h2>
          </div>

          {/* Existing Goals */}
          <div className="space-y-2 mb-4">
            {profile.goals.length === 0 ? (
              <p className="text-sm text-gray-400 dark:text-gray-500 text-center py-3 italic">
                Belum ada target. Tambahkan di bawah.
              </p>
            ) : (
              profile.goals.map((goal, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  className="flex items-center gap-2 bg-gray-50 dark:bg-gray-800 rounded-lg px-3 py-2"
                >
                  <span className="text-sm text-gray-700 dark:text-gray-300 flex-1">
                    {goal}
                  </span>
                  <button
                    onClick={() => handleRemoveGoal(index)}
                    className="text-gray-300 hover:text-red-500 transition-colors shrink-0"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </motion.div>
              ))
            )}
          </div>

          {/* Add Goal */}
          <div className="flex gap-2">
            <Input
              value={newGoal}
              onChange={(e) => setNewGoal(e.target.value)}
              placeholder="Tambah target baru..."
              className="text-sm"
              onKeyDown={(e) => {
                if (e.key === "Enter") handleAddGoal();
              }}
            />
            <Button
              onClick={handleAddGoal}
              disabled={!newGoal.trim()}
              size="sm"
              className="bg-gradient-to-r from-emerald-500 to-cyan-600 shrink-0"
            >
              <Plus className="w-4 h-4" />
            </Button>
          </div>
        </motion.div>

        {/* Data Management */}
        <motion.div
          variants={cardVariants}
          className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5 mb-6"
        >
          <div className="flex items-center gap-2 mb-4">
            <Database className="w-4 h-4 text-emerald-500" />
            <h2 className="font-semibold text-sm dark:text-white">
              Kelola Data
            </h2>
          </div>

          <div className="space-y-3">
            <Button
              variant="outline"
              className="w-full justify-start gap-2 text-sm"
              onClick={handleLoadSample}
            >
              <Download className="w-4 h-4 text-emerald-500" />
              Muat Data Contoh
            </Button>

            {!showClearConfirm ? (
              <Button
                variant="outline"
                className="w-full justify-start gap-2 text-sm border-red-200 dark:border-red-900 text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20"
                onClick={() => setShowClearConfirm(true)}
              >
                <Trash2 className="w-4 h-4" />
                Hapus Semua Data
              </Button>
            ) : (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="bg-red-50 dark:bg-red-900/10 border border-red-200 dark:border-red-800 rounded-lg p-4"
              >
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="w-4 h-4 text-red-500" />
                  <p className="text-sm font-semibold text-red-600 dark:text-red-400">
                    Yakin hapus semua data?
                  </p>
                </div>
                <p className="text-xs text-red-500/70 dark:text-red-400/70 mb-3">
                  Semua task, pengeluaran, chat, dan mood akan dihapus. Aksi ini
                  tidak bisa dibatalkan.
                </p>
                <div className="flex gap-2">
                  <Button
                    size="sm"
                    variant="destructive"
                    onClick={handleClearAll}
                    className="text-xs"
                  >
                    Ya, Hapus Semua
                  </Button>
                  <Button
                    size="sm"
                    variant="ghost"
                    onClick={() => setShowClearConfirm(false)}
                    className="text-xs"
                  >
                    Batal
                  </Button>
                </div>
              </motion.div>
            )}
          </div>
        </motion.div>

        {/* App Info */}
        <motion.div
          variants={cardVariants}
          className="bg-white dark:bg-gray-900 rounded-xl border border-gray-100 dark:border-gray-800 p-5"
        >
          <div className="flex items-center gap-2 mb-4">
            <Info className="w-4 h-4 text-cyan-500" />
            <h2 className="font-semibold text-sm dark:text-white">
              Tentang Aplikasi
            </h2>
          </div>

          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Aplikasi
              </span>
              <span className="text-sm font-medium dark:text-white">
                NeuraLife
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Versi
              </span>
              <span className="text-sm font-medium dark:text-white">
                1.0.0
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-gray-500 dark:text-gray-400">
                Platform
              </span>
              <span className="text-sm font-medium dark:text-white">
                Next.js + AI
              </span>
            </div>
            <div className="border-t border-gray-100 dark:border-gray-800 pt-3">
              <p className="text-xs text-gray-400 dark:text-gray-500 leading-relaxed">
                NeuraLife adalah asisten produktivitas berbasis AI yang membantu
                kamu mengatur tugas, keuangan, dan kesehatan mental. Dibuat
                dengan Next.js, Tailwind CSS, dan teknologi AI terkini.
              </p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
}
