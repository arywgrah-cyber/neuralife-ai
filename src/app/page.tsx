"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  Brain,
  MessageCircle,
  Calendar,
  Wallet,
  ArrowRight,
  Sparkles,
  CheckCircle,
  Star,
  Zap,
  Shield,
  ChevronRight,
  BarChart3,
  Clock,
  Target,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

const fadeInUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: "easeOut" as const } },
};

const fadeIn = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.8 } },
};

const stagger = {
  visible: { transition: { staggerChildren: 0.12 } },
};

const scaleIn = {
  hidden: { opacity: 0, scale: 0.9 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.6 } },
};

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-950 overflow-hidden transition-colors">
      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-white/70 dark:bg-gray-950/70 backdrop-blur-xl border-b border-gray-100/80 dark:border-gray-800/50">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-500 via-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <Brain className="w-4.5 h-4.5 text-white" />
            </div>
            <span className="font-bold text-xl tracking-tight dark:text-white">
              Neura<span className="gradient-text">Life</span>
            </span>
          </div>
          <div className="flex items-center gap-2 sm:gap-5">
            <Link href="#fitur" className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors hidden sm:block">
              Fitur
            </Link>
            <Link href="#harga" className="text-sm text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors hidden sm:block">
              Harga
            </Link>
            <ThemeToggle />
            <Link href="/dashboard">
              <Button size="sm" className="bg-gradient-to-r from-emerald-500 to-cyan-500 shadow-lg shadow-emerald-500/20 hover:shadow-emerald-500/30 transition-shadow">
                Mulai Gratis
              </Button>
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-28 sm:pt-40 pb-20 sm:pb-32 px-4 sm:px-6 relative grid-pattern">
        {/* Background orbs */}
        <div className="orb absolute top-20 -left-20 w-[500px] h-[500px] bg-emerald-400 animate-float" />
        <div className="orb absolute bottom-10 -right-20 w-[400px] h-[400px] bg-cyan-400 animate-float-delayed" />
        <div className="orb absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-violet-300 dark:bg-violet-600" />

        <div className="max-w-6xl mx-auto relative z-10">
          <motion.div initial="hidden" animate="visible" variants={stagger} className="text-center max-w-3xl mx-auto">
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-500/10 dark:bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-sm font-medium mb-8 border border-emerald-500/20">
                <Sparkles className="w-3.5 h-3.5" />
                AI-Powered Life Management
              </span>
            </motion.div>

            <motion.h1 variants={fadeInUp} className="text-4xl sm:text-5xl md:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6 dark:text-white">
              Hidup Lebih Teratur{" "}
              <br className="hidden sm:block" />
              dengan{" "}
              <span className="gradient-text">
                Kekuatan AI
              </span>
            </motion.h1>

            <motion.p variants={fadeInUp} className="text-base sm:text-lg text-gray-500 dark:text-gray-400 mb-10 max-w-xl mx-auto leading-relaxed">
              NeuraLife membantu mengambil keputusan harian, mengatur waktu, dan mengelola keuanganmu. Satu platform, tiga AI agent yang benar-benar personal.
            </motion.p>

            <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link href="/dashboard">
                <Button size="lg" className="w-full sm:w-auto text-base px-8 py-6 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 shadow-xl shadow-emerald-500/25 hover:shadow-emerald-500/40 transition-all">
                  Mulai Sekarang — Gratis
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
              </Link>
              <Link href="#fitur">
                <Button size="lg" variant="outline" className="w-full sm:w-auto text-base px-8 py-6 border-gray-200 dark:border-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-900">
                  Lihat Fitur
                </Button>
              </Link>
            </motion.div>

            {/* Social proof */}
            <motion.div variants={fadeIn} className="mt-10 flex items-center justify-center gap-6 text-sm text-gray-400 dark:text-gray-500">
              <span className="flex items-center gap-1.5">
                <Shield className="w-4 h-4" /> Data lokal
              </span>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600" />
              <span className="flex items-center gap-1.5">
                <Zap className="w-4 h-4" /> Gratis selamanya
              </span>
              <span className="hidden sm:block w-1 h-1 rounded-full bg-gray-300 dark:bg-gray-600" />
              <span className="flex items-center gap-1.5">
                <Brain className="w-4 h-4" /> AI terkini
              </span>
            </motion.div>
          </motion.div>

          {/* Dashboard Preview */}
          <motion.div
            initial={{ opacity: 0, y: 80 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
            className="mt-16 sm:mt-24 max-w-4xl mx-auto"
          >
            <div className="relative">
              {/* Glow behind card */}
              <div className="absolute -inset-px bg-gradient-to-r from-emerald-500 via-cyan-500 to-violet-500 rounded-2xl blur-xl opacity-20 dark:opacity-30" />
              <div className="absolute -inset-[2px] bg-gradient-to-r from-emerald-500/50 via-cyan-500/50 to-violet-500/50 rounded-2xl opacity-60" />

              <div className="relative glass rounded-2xl p-6 sm:p-8 dark:bg-gray-900/80">
                {/* Window controls */}
                <div className="flex items-center gap-2 mb-6">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                  <div className="flex-1" />
                  <span className="text-[10px] text-gray-400 font-mono">neuralife.app</span>
                </div>

                {/* Fake dashboard content */}
                <div className="flex items-center gap-3 mb-6">
                  <div className="w-11 h-11 rounded-full bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center text-white font-bold shadow-lg shadow-emerald-500/20">A</div>
                  <div>
                    <p className="font-semibold dark:text-white">Selamat pagi, Alex!</p>
                    <p className="text-xs text-gray-400">Senin, 10 Maret 2026</p>
                  </div>
                  <div className="ml-auto flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-medium">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    AI Aktif
                  </div>
                </div>

                <div className="grid sm:grid-cols-3 gap-3 mb-6">
                  {[
                    { label: "Tugas Hari Ini", value: "5", icon: Target, gradient: "from-emerald-500/10 to-emerald-500/5", text: "text-emerald-600 dark:text-emerald-400" },
                    { label: "Pengeluaran", value: "Rp 85K", icon: BarChart3, gradient: "from-cyan-500/10 to-cyan-500/5", text: "text-cyan-600 dark:text-cyan-400" },
                    { label: "Sisa Budget", value: "72%", icon: Wallet, gradient: "from-violet-500/10 to-violet-500/5", text: "text-violet-600 dark:text-violet-400" },
                  ].map((card) => (
                    <div key={card.label} className={`bg-gradient-to-br ${card.gradient} rounded-xl p-4 border border-gray-100/50 dark:border-gray-800/50`}>
                      <div className="flex items-center gap-2 mb-2">
                        <card.icon className={`w-4 h-4 ${card.text}`} />
                        <p className={`text-xs font-medium ${card.text}`}>{card.label}</p>
                      </div>
                      <p className="text-2xl font-bold dark:text-white">{card.value}</p>
                    </div>
                  ))}
                </div>

                <div className="bg-gradient-to-r from-emerald-500/5 to-cyan-500/5 rounded-xl p-4 border border-emerald-500/10 dark:border-emerald-500/10">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
                      <Brain className="w-3.5 h-3.5 text-white" />
                    </div>
                    <span className="text-sm font-semibold text-emerald-700 dark:text-emerald-300">Rekomendasi AI</span>
                  </div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 leading-relaxed">&ldquo;Kamu paling produktif pukul 08-11. Kerjakan laporan sekarang, lalu olahraga siang nanti.&rdquo;</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features */}
      <section id="fitur" className="py-20 sm:py-32 px-4 sm:px-6 bg-gray-50/80 dark:bg-gray-900/50 relative">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="text-center mb-16">
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 text-xs font-medium mb-4">
                Fitur Utama
              </span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 dark:text-white tracking-tight">
              3 AI Agent yang{" "}
              <span className="gradient-text">Bekerja Untukmu</span>
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-gray-500 dark:text-gray-400 text-base sm:text-lg max-w-2xl mx-auto">
              Bukan cuma chatbot. NeuraLife punya 3 AI agent spesialis yang menganalisis data hidupmu secara real-time.
            </motion.p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="grid sm:grid-cols-3 gap-6">
            {[
              {
                icon: MessageCircle,
                title: "AI Life Advisor",
                desc: "Curhat apa aja — AI menganalisis situasimu dan kasih saran yang actionable. Bukan jawaban generik.",
                gradient: "from-emerald-500 to-emerald-600",
                bg: "bg-emerald-500/10",
                example: "\"Gue bingung mau fokus belajar atau kerja freelance...\"",
              },
              {
                icon: Calendar,
                title: "AI Daily Planner",
                desc: "Input tugas & waktu kosongmu, AI susun jadwal optimal berdasarkan prioritas dan kebiasaanmu.",
                gradient: "from-cyan-500 to-blue-500",
                bg: "bg-cyan-500/10",
                example: "\"Punya 4 jam kosong...\" → AI bikin jadwal optimal",
              },
              {
                icon: Wallet,
                title: "AI Spending Advisor",
                desc: "Mau beli sesuatu? AI cek budget-mu dan kasih rekomendasi — beli sekarang atau tunda.",
                gradient: "from-violet-500 to-purple-500",
                bg: "bg-violet-500/10",
                example: "\"Mau beli sepatu Rp 800K\" → AI analisis budgetmu",
              },
            ].map((f) => (
              <motion.div key={f.title} variants={scaleIn} className="card-hover bg-white dark:bg-gray-900 rounded-2xl p-6 border border-gray-100 dark:border-gray-800">
                <div className={`w-12 h-12 rounded-2xl bg-gradient-to-br ${f.gradient} flex items-center justify-center mb-5 shadow-lg`} style={{ boxShadow: `0 8px 24px -4px rgba(16, 185, 129, 0.2)` }}>
                  <f.icon className="w-6 h-6 text-white" />
                </div>
                <h3 className="font-bold text-lg mb-2 dark:text-white">{f.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed mb-4">{f.desc}</p>
                <div className="bg-gray-50 dark:bg-gray-800/50 rounded-xl p-3 text-xs text-gray-500 dark:text-gray-400 italic border border-gray-100 dark:border-gray-700">
                  {f.example}
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* How it works */}
      <section className="py-20 sm:py-32 px-4 sm:px-6 dark:bg-gray-950 relative grid-pattern">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="text-center mb-16">
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-500/10 text-cyan-600 dark:text-cyan-400 text-xs font-medium mb-4">
                Cara Kerja
              </span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 dark:text-white tracking-tight">
              Simpel &{" "}
              <span className="gradient-text">Powerful</span>
            </motion.h2>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="grid sm:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Input Data", desc: "Ceritakan situasimu, tugas, dan pengeluaran", icon: Target },
              { step: "02", title: "AI Analisis", desc: "3 AI agent menganalisis data dan kebiasaanmu", icon: Brain },
              { step: "03", title: "Rekomendasi", desc: "Dapat saran actionable yang personal", icon: Sparkles },
              { step: "04", title: "Eksekusi", desc: "Ikuti rencana dan track progress-mu", icon: CheckCircle },
            ].map((item) => (
              <motion.div key={item.step} variants={fadeInUp} className="text-center relative">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 text-white flex items-center justify-center mx-auto mb-5 shadow-lg shadow-emerald-500/20">
                  <item.icon className="w-7 h-7" />
                </div>
                <span className="text-[10px] font-mono text-emerald-500 dark:text-emerald-400 font-bold tracking-wider mb-1 block">{item.step}</span>
                <h3 className="font-bold text-base mb-1.5 dark:text-white">{item.title}</h3>
                <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">{item.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Pricing */}
      <section id="harga" className="py-20 sm:py-32 px-4 sm:px-6 bg-gray-50/80 dark:bg-gray-900/50">
        <div className="max-w-6xl mx-auto">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="text-center mb-16">
            <motion.div variants={fadeInUp}>
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 text-violet-600 dark:text-violet-400 text-xs font-medium mb-4">
                Pricing
              </span>
            </motion.div>
            <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-extrabold mb-4 dark:text-white tracking-tight">
              Pilih Paketmu
            </motion.h2>
            <motion.p variants={fadeInUp} className="text-gray-500 dark:text-gray-400">
              Mulai gratis, upgrade kapan aja.
            </motion.p>
          </motion.div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={stagger} className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto">
            {/* Free */}
            <motion.div variants={scaleIn} className="card-hover bg-white dark:bg-gray-900 rounded-2xl p-8 border border-gray-100 dark:border-gray-800">
              <h3 className="text-lg font-bold mb-1 dark:text-white">Gratis</h3>
              <p className="text-sm text-gray-400 mb-5">Untuk memulai</p>
              <div className="text-4xl font-extrabold mb-6 dark:text-white">
                Rp 0
                <span className="text-sm font-normal text-gray-400 ml-1">/selamanya</span>
              </div>
              <ul className="space-y-3 mb-8">
                {["AI Chat Advisor (5 pesan/hari)", "Daily Planner dasar", "Tracking pengeluaran", "Dashboard & analytics"].map((item) => (
                  <li key={item} className="flex items-center gap-2.5 text-sm dark:text-gray-300">
                    <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0" />{item}
                  </li>
                ))}
              </ul>
              <Link href="/dashboard">
                <Button variant="outline" className="w-full h-12 text-sm dark:border-gray-700">
                  Mulai Gratis
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </Link>
            </motion.div>

            {/* Premium */}
            <motion.div variants={scaleIn} className="relative rounded-2xl overflow-hidden">
              {/* Gradient border */}
              <div className="absolute inset-0 bg-gradient-to-br from-emerald-500 via-cyan-500 to-violet-500 rounded-2xl" />
              <div className="relative m-[1.5px] bg-gray-950 rounded-[15px] p-8 h-[calc(100%-3px)]">
                <div className="absolute top-4 right-4 bg-gradient-to-r from-emerald-500 to-cyan-500 px-3 py-1 rounded-full text-xs font-semibold text-white flex items-center gap-1">
                  <Star className="w-3 h-3" />Populer
                </div>
                <h3 className="text-lg font-bold mb-1 text-white">Premium</h3>
                <p className="text-sm text-gray-400 mb-5">Fitur lengkap</p>
                <div className="text-4xl font-extrabold mb-6 text-white">
                  Rp 29.000
                  <span className="text-sm font-normal text-gray-400 ml-1">/sekali bayar</span>
                </div>
                <ul className="space-y-3 mb-8">
                  {["AI Chat tanpa batas", "AI Spending Advisor lengkap", "AI Daily Planner canggih", "Analisis kebiasaan", "Rekomendasi personal", "Dukungan prioritas"].map((item) => (
                    <li key={item} className="flex items-center gap-2.5 text-sm text-gray-300">
                      <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0" />{item}
                    </li>
                  ))}
                </ul>
                <Link href="/payment">
                  <Button className="w-full h-12 text-sm bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 shadow-lg shadow-emerald-500/25">
                    <Zap className="w-4 h-4 mr-2" />Upgrade Premium
                  </Button>
                </Link>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Trust */}
      <section className="py-12 px-4 sm:px-6 dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-4xl mx-auto text-center">
          <div className="flex flex-wrap justify-center gap-8 text-gray-400 dark:text-gray-500 text-sm">
            <span className="flex items-center gap-2"><Shield className="w-4 h-4" /> Data tersimpan lokal</span>
            <span className="flex items-center gap-2"><Brain className="w-4 h-4" /> Powered by AI terkini</span>
            <span className="flex items-center gap-2"><Wallet className="w-4 h-4" /> Pembayaran via Mayar</span>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-8 sm:py-12 px-4 sm:px-6 border-t border-gray-100 dark:border-gray-800">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center">
              <Brain className="w-3.5 h-3.5 text-white" />
            </div>
            <span className="font-bold dark:text-white">Neura<span className="gradient-text">Life</span></span>
          </div>
          <p className="text-sm text-gray-400">&copy; 2026 NeuraLife. AI Personal Life Advisor.</p>
          <div className="flex items-center gap-2 text-sm text-gray-400">
            <span>Pembayaran oleh</span>
            <span className="font-semibold text-gray-600 dark:text-gray-300">Mayar</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
