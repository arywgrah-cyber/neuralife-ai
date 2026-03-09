import { NextRequest, NextResponse } from "next/server";
import { callAI, USE_AI } from "@/lib/ai";

interface ExpenseInput {
  description: string;
  amount: number;
  category: string;
  date: string;
}

function getMockAdvice(expenses: ExpenseInput[], monthlyBudget: number, question: string): string {
  const totalSpent = expenses?.reduce((sum, e) => sum + e.amount, 0) || 0;
  const remaining = monthlyBudget - totalSpent;
  const percent = Math.round((totalSpent / monthlyBudget) * 100);

  if (question) {
    return `Berdasarkan data lu:\n• Budget: Rp ${monthlyBudget.toLocaleString("id-ID")} | Terpakai: ${percent}%\n• Sisa: Rp ${remaining.toLocaleString("id-ID")}\n\n${percent < 50 ? "Kondisi sehat ✅" : percent < 80 ? "Perlu hati-hati ⚠️" : "Hampir habis! 🚨"}\n\nSaran: Fokus ke pengeluaran esensial. Keinginan bisa ditunda, kebutuhan ga bisa.`;
  }

  if (expenses.length === 0) {
    return `Hai! 👋\n\nBelum ada data pengeluaran. Mulai catat biar gue bisa kasih analisis.\n\nBudget lu Rp ${monthlyBudget.toLocaleString("id-ID")}. Catat semua pengeluaran biar tau kemana uang lu pergi! 📊`;
  }

  const byCategory: Record<string, number> = {};
  expenses.forEach((e) => { byCategory[e.category] = (byCategory[e.category] || 0) + e.amount; });
  const topCategory = Object.entries(byCategory).sort(([, a], [, b]) => b - a)[0];
  const status = percent > 80 ? "KRITIS 🚨" : percent > 50 ? "perlu perhatian ⚠️" : "sehat ✅";

  return `📊 **Analisis Pengeluaran:**\n\n**Status: ${status}**\n• Budget: Rp ${monthlyBudget.toLocaleString("id-ID")}\n• Terpakai: Rp ${totalSpent.toLocaleString("id-ID")} (${percent}%)\n• Sisa: Rp ${remaining.toLocaleString("id-ID")}\n\n**Terbesar:** ${topCategory[0]} (Rp ${topCategory[1].toLocaleString("id-ID")})\n\n**Saran:**\n• Kurangi ${topCategory[0]} 20% bulan ini\n• Terapkan aturan 24 jam sebelum beli\n• Target tabungan 20% dari budget`;
}

export async function POST(req: NextRequest) {
  const { expenses, monthlyBudget, question } = await req.json();

  if (USE_AI) {
    try {
      const expenseList = expenses
        ?.map((e: ExpenseInput) => `- ${e.description}: Rp ${e.amount.toLocaleString("id-ID")} (${e.category}, ${e.date})`)
        .join("\n") || "Belum ada pengeluaran";

      const totalSpent = expenses?.reduce((sum: number, e: { amount: number }) => sum + e.amount, 0) || 0;

      const result = await callAI([
        {
          role: "system",
          content: "Kamu adalah AI Spending Advisor dari NeuraLife. Analisis keuangan user dan kasih saran hemat. Bahasa Indonesia casual, emoji secukupnya, singkat dan actionable.",
        },
        {
          role: "user",
          content: `Data keuangan:\n- Budget bulanan: Rp ${(monthlyBudget || 5000000).toLocaleString("id-ID")}\n- Total pengeluaran: Rp ${totalSpent.toLocaleString("id-ID")}\n- Sisa: Rp ${((monthlyBudget || 5000000) - totalSpent).toLocaleString("id-ID")}\n\nRiwayat:\n${expenseList}\n\n${question ? `Pertanyaan: "${question}"` : "Berikan analisis dan saran penghematan."}`,
        },
      ]);
      return NextResponse.json({ result });
    } catch (error: unknown) {
      console.error("AI spending failed, using mock:", error instanceof Error ? error.message : error);
    }
  }

  await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 1000));
  return NextResponse.json({ result: getMockAdvice(expenses || [], monthlyBudget || 5000000, question || "") });
}
