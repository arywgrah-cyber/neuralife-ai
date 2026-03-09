import { NextRequest, NextResponse } from "next/server";
import { callAI, USE_AI } from "@/lib/ai";

interface TaskInput {
  title: string;
  priority: string;
  deadline: string;
  status: string;
}

function getMockPlan(tasks: TaskInput[], name: string): string {
  const activeTasks = tasks.filter((t) => t.status !== "done");

  if (activeTasks.length === 0) {
    return `Hai ${name}! 🌟\n\nBelum ada tugas aktif. Saran gue:\n\n📝 **Rencana Hari Ini:**\n• 08:00–09:00 — Review goals mingguan\n• 09:00–11:00 — Kerjakan hal yang ditunda\n• 11:00–12:00 — Belajar skill baru\n• 14:00–15:00 — Olahraga ringan\n\n💡 Hari tanpa deadline = kesempatan investasi diri!`;
  }

  const sorted = [...activeTasks].sort((a, b) => {
    const order: Record<string, number> = { high: 0, medium: 1, low: 2 };
    return (order[a.priority] ?? 2) - (order[b.priority] ?? 2);
  });

  const times = ["08:00–09:30", "09:30–11:00", "11:00–12:00", "13:00–14:30", "14:30–16:00", "16:00–17:00"];
  let plan = `Yo ${name}! ${activeTasks.length} tugas dianalisis 🚀\n\n📋 **Jadwal Optimal:**\n\n`;

  sorted.forEach((task, i) => {
    const time = times[i] || "Sisa waktu";
    const emoji = task.priority === "high" ? "🔴" : task.priority === "medium" ? "🟡" : "🟢";
    plan += `• ${time} — ${emoji} ${task.title}\n`;
  });

  plan += `\n💡 **Tips:**\n• Tugas terberat di pagi hari\n• Istirahat 5–10 menit setiap selesai 1 tugas\n• Matikan notifikasi HP saat fokus\n\nSemangat! 💪`;
  return plan;
}

export async function POST(req: NextRequest) {
  const { tasks, profile } = await req.json();
  const name = profile?.name || "User";

  if (USE_AI) {
    try {
      const taskList = tasks
        .map((t: TaskInput) => `- ${t.title} (prioritas: ${t.priority}, deadline: ${t.deadline}, status: ${t.status})`)
        .join("\n");

      const result = await callAI([
        {
          role: "system",
          content: "Kamu adalah AI Daily Planner dari NeuraLife. Bantu user mengatur jadwal harian. Bahasa Indonesia casual, emoji secukupnya, singkat dan actionable.",
        },
        {
          role: "user",
          content: `Info user: Nama: ${name}, Goals: ${profile?.goals?.join(", ") || "belum diatur"}\n\nTugas hari ini:\n${taskList || "Belum ada tugas"}\n\nBuatkan rencana harian optimal dengan:\n1. Motivasi singkat\n2. Jadwal terurut berdasarkan prioritas\n3. Tips produktivitas spesifik`,
        },
      ]);
      return NextResponse.json({ result });
    } catch (error: unknown) {
      console.error("AI plan failed, using mock:", error instanceof Error ? error.message : error);
    }
  }

  await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 1000));
  return NextResponse.json({ result: getMockPlan(tasks, name) });
}
