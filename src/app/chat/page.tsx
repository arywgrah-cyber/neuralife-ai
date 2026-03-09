"use client";

import { useState, useRef, useEffect } from "react";
import { useStore } from "@/hooks/use-store";
import { motion, AnimatePresence } from "framer-motion";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";
import { Typewriter } from "@/components/typewriter";
import {
  Brain,
  Send,
  ArrowLeft,
  Sparkles,
  Crown,
  Trash2,
} from "lucide-react";

export default function ChatPage() {
  const {
    profile,
    isPremium,
    chatMessages,
    addChatMessage,
    clearChat,
  } = useStore();

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [typingId, setTypingId] = useState<string | null>(null);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLTextAreaElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [chatMessages, typingId]);

  const todayMessages = chatMessages.filter(
    (m) =>
      m.role === "user" &&
      m.timestamp.startsWith(new Date().toISOString().slice(0, 10))
  );
  const freeLimit = 5;
  const isLimited = !isPremium && todayMessages.length >= freeLimit;

  const handleSend = async () => {
    if (!input.trim() || loading || isLimited) return;

    const userMsg = {
      id: crypto.randomUUID(),
      role: "user" as const,
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };
    addChatMessage(userMsg);
    setInput("");

    setLoading(true);
    try {
      const messagesToSend = [...chatMessages, userMsg]
        .filter((m) => m.role === "user" || m.role === "assistant")
        .slice(-10)
        .map((m) => ({ role: m.role, content: m.content }));

      const res = await fetch("/api/ai/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: messagesToSend, profile }),
      });
      const data = await res.json();

      const aiId = crypto.randomUUID();
      addChatMessage({
        id: aiId,
        role: "assistant",
        content: data.result || data.error || "Maaf, ada masalah. Coba lagi.",
        timestamp: new Date().toISOString(),
      });
      setTypingId(aiId);
    } catch {
      addChatMessage({
        id: crypto.randomUUID(),
        role: "assistant",
        content: "Maaf, gagal menghubungi AI. Coba lagi ya.",
        timestamp: new Date().toISOString(),
      });
    } finally {
      setLoading(false);
      inputRef.current?.focus();
    }
  };

  const suggestions = [
    "Gue bingung mau lanjut kuliah atau kerja...",
    "Kasih tips biar lebih produktif dong",
    "Gimana cara nabung buat orang yang boros?",
    "Gue lagi stres, kasih saran dong",
  ];

  return (
    <div className="h-screen flex flex-col bg-gray-50 dark:bg-gray-950">
      {/* Header */}
      <header className="bg-white/70 dark:bg-gray-950/70 backdrop-blur-xl border-b border-gray-100/80 dark:border-gray-800/50 px-4 sm:px-6 h-14 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-3">
          <Link href="/dashboard">
            <Button variant="ghost" size="sm" className="p-2 text-gray-400 hover:text-gray-600">
              <ArrowLeft className="w-4 h-4" />
            </Button>
          </Link>
          <div className="flex items-center gap-2.5">
            <div className="w-8 h-8 rounded-xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center shadow-sm">
              <Brain className="w-4 h-4 text-white" />
            </div>
            <div>
              <h1 className="font-bold text-sm dark:text-white tracking-tight">
                AI Life Advisor
              </h1>
              <p className="text-[11px] text-gray-400">
                {isPremium ? "Premium — tanpa batas" : `${Math.max(0, freeLimit - todayMessages.length)} pesan tersisa`}
              </p>
            </div>
          </div>
        </div>
        <div className="flex items-center gap-1">
          {chatMessages.length > 0 && (
            <Button
              variant="ghost"
              size="sm"
              onClick={() => { clearChat(); setTypingId(null); }}
              className="text-gray-400 hover:text-red-500 p-2"
            >
              <Trash2 className="w-4 h-4" />
            </Button>
          )}
          <ThemeToggle />
        </div>
      </header>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-4 sm:px-6 py-6 pb-20 sm:pb-6">
        <div className="max-w-2xl mx-auto space-y-4">
          {chatMessages.length === 0 && !loading && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center py-16"
            >
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center mx-auto mb-5 shadow-lg shadow-emerald-500/20">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-lg font-bold dark:text-white mb-1.5 tracking-tight">
                Hai {profile.name}! Ada yang bisa dibantu?
              </h2>
              <p className="text-sm text-gray-400 mb-8 max-w-sm mx-auto leading-relaxed">
                Ceritakan apa aja — soal karir, keuangan, waktu, atau hal-hal yang bikin kamu bingung.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-w-md mx-auto">
                {suggestions.map((s, i) => (
                  <motion.button
                    key={s}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * i }}
                    onClick={() => setInput(s)}
                    className="card-hover text-left text-xs p-3.5 rounded-xl bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 hover:border-emerald-200 dark:hover:border-emerald-800 text-gray-500 dark:text-gray-400"
                  >
                    &ldquo;{s}&rdquo;
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}

          <AnimatePresence>
            {chatMessages.map((msg) => (
              <motion.div
                key={msg.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}
              >
                {msg.role === "assistant" && (
                  <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center mr-2.5 mt-1 shrink-0 shadow-sm">
                    <Brain className="w-3.5 h-3.5 text-white" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] sm:max-w-[70%] rounded-2xl px-4 py-3 text-sm leading-relaxed ${
                    msg.role === "user"
                      ? "bg-gradient-to-r from-emerald-500 to-cyan-500 text-white rounded-br-md shadow-lg shadow-emerald-500/10"
                      : "bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 dark:text-gray-200 rounded-bl-md"
                  }`}
                >
                  <div className="whitespace-pre-wrap">
                    {msg.role === "assistant" && msg.id === typingId ? (
                      <Typewriter
                        text={msg.content}
                        speed={12}
                        onComplete={() => setTypingId(null)}
                      />
                    ) : (
                      msg.content
                    )}
                  </div>
                  <p
                    className={`text-[10px] mt-1.5 ${
                      msg.role === "user" ? "text-white/50" : "text-gray-400"
                    }`}
                  >
                    {new Date(msg.timestamp).toLocaleTimeString("id-ID", {
                      hour: "2-digit",
                      minute: "2-digit",
                    })}
                  </p>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>

          {loading && (
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="flex justify-start">
              <div className="w-7 h-7 rounded-lg bg-gradient-to-br from-emerald-500 to-cyan-500 flex items-center justify-center mr-2.5 mt-1 shrink-0">
                <Brain className="w-3.5 h-3.5 text-white" />
              </div>
              <div className="bg-white dark:bg-gray-900 border border-gray-100 dark:border-gray-800 rounded-2xl rounded-bl-md px-5 py-3.5">
                <div className="flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "0ms" }} />
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "150ms" }} />
                  <span className="w-2 h-2 bg-emerald-500 rounded-full animate-bounce" style={{ animationDelay: "300ms" }} />
                </div>
              </div>
            </motion.div>
          )}

          <div ref={messagesEndRef} />
        </div>
      </div>

      {/* Limit Banner */}
      {isLimited && (
        <div className="px-4 sm:px-6 pb-2">
          <div className="max-w-2xl mx-auto">
            <Link href="/payment">
              <div className="bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl p-3 text-white text-center cursor-pointer hover:shadow-lg transition-shadow">
                <p className="text-sm font-semibold flex items-center justify-center gap-2">
                  <Crown className="w-4 h-4" />
                  Batas pesan harian tercapai. Upgrade Premium!
                </p>
              </div>
            </Link>
          </div>
        </div>
      )}

      {/* Input */}
      <div className="border-t border-gray-100/80 dark:border-gray-800/50 bg-white/70 dark:bg-gray-950/70 backdrop-blur-xl px-4 sm:px-6 py-3 shrink-0 mb-16 sm:mb-0">
        <div className="max-w-2xl mx-auto flex items-end gap-2.5">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && !e.shiftKey) {
                e.preventDefault();
                handleSend();
              }
            }}
            placeholder={isLimited ? "Upgrade untuk chat tanpa batas..." : "Ketik pesan..."}
            disabled={isLimited || loading}
            rows={1}
            className="flex-1 resize-none rounded-xl border border-gray-200 dark:border-gray-800 bg-gray-50 dark:bg-gray-900 px-4 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500/50 focus:border-emerald-500 dark:text-white disabled:opacity-50 transition-all"
            style={{ maxHeight: "120px" }}
          />
          <Button
            onClick={handleSend}
            disabled={!input.trim() || loading || isLimited}
            className="bg-gradient-to-r from-emerald-500 to-cyan-500 rounded-xl h-10 w-10 p-0 shrink-0 shadow-lg shadow-emerald-500/20 disabled:shadow-none"
          >
            <Send className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </div>
  );
}
