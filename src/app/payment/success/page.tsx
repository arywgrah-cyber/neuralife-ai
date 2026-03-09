"use client";

import { useEffect } from "react";
import { useStore } from "@/hooks/use-store";
import { Button } from "@/components/ui/button";
import { CheckCircle, ArrowRight, Brain } from "lucide-react";
import confetti from "canvas-confetti";
import Link from "next/link";

export default function PaymentSuccessPage() {
  const { unlockPremium } = useStore();

  useEffect(() => {
    unlockPremium();

    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 3,
        angle: 60,
        spread: 55,
        origin: { x: 0, y: 0.7 },
        colors: ["#10b981", "#06b6d4", "#8b5cf6"],
      });
      confetti({
        particleCount: 3,
        angle: 120,
        spread: 55,
        origin: { x: 1, y: 0.7 },
        colors: ["#10b981", "#06b6d4", "#8b5cf6"],
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, [unlockPremium]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-50 via-white to-cyan-50 dark:from-gray-950 dark:via-gray-900 dark:to-gray-950 flex items-center justify-center p-6">
      <div className="bg-white dark:bg-gray-900 rounded-3xl shadow-2xl p-8 sm:p-12 max-w-lg w-full text-center">
        <div className="w-20 h-20 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center mx-auto mb-6">
          <CheckCircle className="w-10 h-10 text-green-500" />
        </div>

        <h1 className="text-3xl font-bold mb-3 dark:text-white">
          Pembayaran Berhasil!
        </h1>
        <p className="text-gray-500 dark:text-gray-400 mb-8">
          Selamat! Kamu sekarang memiliki akses penuh ke semua fitur premium
          NeuraLife.
        </p>

        <div className="bg-gradient-to-r from-emerald-50 to-cyan-50 dark:from-emerald-900/20 dark:to-cyan-900/20 rounded-2xl p-6 mb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Brain className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
            <span className="font-semibold dark:text-white">
              NeuraLife Premium
            </span>
          </div>
          <p className="text-sm text-gray-500 dark:text-gray-400">
            AI Chat tanpa batas + Planner canggih + Spending Advisor lengkap
          </p>
        </div>

        <div className="flex flex-col gap-3">
          <Link href="/dashboard">
            <Button
              size="lg"
              className="w-full bg-gradient-to-r from-emerald-500 to-cyan-600"
            >
              Ke Dashboard
              <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Link>
          <Link href="/chat">
            <Button size="lg" variant="outline" className="w-full">
              Mulai Chat dengan AI
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
