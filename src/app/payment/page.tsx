"use client";

import { useState } from "react";
import { useStore } from "@/hooks/use-store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Crown,
  CheckCircle,
  ArrowLeft,
  Loader2,
  Brain,
  CreditCard,
  Smartphone,
  QrCode,
  MessageCircle,
  Calendar,
  Wallet,
} from "lucide-react";
import Link from "next/link";

export default function PaymentPage() {
  const { profile, isPremium } = useStore();
  const [name, setName] = useState(profile.name);
  const [email, setEmail] = useState("");
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handlePayment = async () => {
    if (!name || !email) {
      setError("Nama dan email wajib diisi");
      return;
    }
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/payment/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, mobile }),
      });
      const data = await res.json();

      if (data.data?.link) {
        window.location.href = data.data.link;
      } else if (data.link) {
        window.location.href = data.link;
      } else {
        setError("Gagal mendapatkan link pembayaran. Coba lagi.");
        console.error("Payment response:", data);
      }
    } catch {
      setError("Terjadi kesalahan. Coba lagi.");
    } finally {
      setLoading(false);
    }
  };

  if (isPremium) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center p-6">
        <div className="bg-white dark:bg-gray-900 rounded-2xl p-8 max-w-md w-full text-center shadow-lg">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h1 className="text-2xl font-bold mb-2 dark:text-white">
            Sudah Premium!
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mb-6">
            Kamu sudah memiliki akses ke semua fitur premium NeuraLife.
          </p>
          <Link href="/dashboard">
            <Button className="w-full bg-gradient-to-r from-emerald-500 to-cyan-600">
              Kembali ke Dashboard
            </Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 transition-colors">
      <header className="bg-white/70 dark:bg-gray-950/70 backdrop-blur-xl border-b border-gray-100/80 dark:border-gray-800/50">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="text-gray-400 hover:text-gray-600">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Kembali
            </Button>
          </Link>
        </div>
      </header>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-8 sm:py-12">
        <div className="grid md:grid-cols-2 gap-6 sm:gap-8">
          {/* Left: Info */}
          <div>
            <div className="flex items-center gap-3 mb-6">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
                <Crown className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-extrabold dark:text-white tracking-tight">
                  NeuraLife Premium
                </h1>
                <p className="text-gray-500 dark:text-gray-400 text-sm">
                  Unlock semua fitur AI
                </p>
              </div>
            </div>

            <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6 mb-6">
              <div className="text-3xl font-extrabold mb-4 dark:text-white tracking-tight">
                Rp 29.000
                <span className="text-base font-normal text-gray-400">
                  {" "}
                  /sekali bayar
                </span>
              </div>
              <ul className="space-y-3">
                {[
                  { icon: MessageCircle, text: "AI Chat Advisor tanpa batas" },
                  { icon: Calendar, text: "AI Daily Planner canggih" },
                  { icon: Wallet, text: "AI Spending Advisor lengkap" },
                  { icon: Brain, text: "Analisis kebiasaan & rekomendasi personal" },
                ].map((item) => (
                  <li
                    key={item.text}
                    className="flex items-start gap-2 text-sm dark:text-gray-300"
                  >
                    <CheckCircle className="w-4 h-4 text-green-500 shrink-0 mt-0.5" />
                    {item.text}
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-emerald-50 dark:bg-emerald-900/20 rounded-xl p-4">
              <p className="text-sm font-medium text-emerald-800 dark:text-emerald-300 mb-2">
                Metode Pembayaran
              </p>
              <div className="flex flex-wrap gap-4 text-xs text-emerald-600 dark:text-emerald-400">
                <span className="flex items-center gap-1">
                  <QrCode className="w-4 h-4" /> QRIS
                </span>
                <span className="flex items-center gap-1">
                  <Smartphone className="w-4 h-4" /> E-Wallet
                </span>
                <span className="flex items-center gap-1">
                  <CreditCard className="w-4 h-4" /> Transfer Bank
                </span>
              </div>
            </div>
          </div>

          {/* Right: Form */}
          <div className="bg-white dark:bg-gray-900 rounded-2xl border border-gray-100 dark:border-gray-800 p-6">
            <h2 className="font-bold text-lg mb-6 dark:text-white tracking-tight">
              Detail Pembayaran
            </h2>

            <div className="space-y-4">
              <div className="space-y-2">
                <Label>Nama Lengkap</Label>
                <Input
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Nama kamu"
                />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="email@contoh.com"
                />
              </div>
              <div className="space-y-2">
                <Label>No. HP (opsional)</Label>
                <Input
                  value={mobile}
                  onChange={(e) => setMobile(e.target.value)}
                  placeholder="08123456789"
                />
              </div>

              {error && (
                <p className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 rounded-lg px-3 py-2">
                  {error}
                </p>
              )}

              <Button
                className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-600 hover:to-cyan-600 shadow-lg shadow-emerald-500/25"
                size="lg"
                onClick={handlePayment}
                disabled={loading}
              >
                {loading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    Memproses...
                  </>
                ) : (
                  <>
                    <CreditCard className="w-4 h-4 mr-2" />
                    Bayar Rp 29.000
                  </>
                )}
              </Button>

              <p className="text-xs text-gray-400 text-center">
                Pembayaran diproses dengan aman oleh Mayar
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
