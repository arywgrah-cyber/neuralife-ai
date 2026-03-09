import { NextRequest, NextResponse } from "next/server";
import { callAI, USE_AI } from "@/lib/ai";

const SYSTEM_PROMPT = `Kamu adalah NeuraLife AI — asisten kehidupan personal yang cerdas dan empatik.
Kamu membantu user mengambil keputusan sehari-hari dengan cara yang praktis dan actionable.

Gaya komunikasi:
- Bahasa Indonesia casual tapi tetap sopan
- Empati dulu, baru solusi
- Kasih saran yang spesifik dan actionable (bukan generik)
- Gunakan emoji secukupnya
- Kalau user curhat, dengarkan dulu sebelum kasih saran
- Jawaban singkat dan padat (maks 3-4 paragraf)

Kamu bisa bantu soal:
- Keputusan karir dan pendidikan
- Manajemen waktu dan produktivitas
- Keuangan pribadi
- Hubungan sosial
- Kesehatan mental dan self-care
- Goal setting dan motivasi`;

function getMockResponse(lastMessage: string, name: string): string {
  const msg = lastMessage.toLowerCase();

  if (msg.includes("kuliah") || msg.includes("kerja") || msg.includes("karir")) {
    return `Hai ${name}! Pertanyaan yang bagus banget nih 💡\n\nGue paham dilema ini. Ini saran gue:\n\n1. **Evaluasi kondisi finansial** — Kalau masih bisa ditanggung, kuliah dulu sambil magang/freelance itu combo terbaik.\n\n2. **Cek passion vs pragmatis** — Kalau bidang yang lu mau itu skill-based (coding, design), banyak yang sukses tanpa kuliah. Tapi kalau mau jadi dokter, insinyur — kuliah wajib.\n\n3. **Opsi tengah** — Kuliah sambil kerja part-time atau freelance.\n\nApapun pilihanmu, jalanin 100% 💪`;
  }
  if (msg.includes("produktif") || msg.includes("fokus") || msg.includes("malas")) {
    return `Oke ${name}, gue kasih tips 🎯\n\n1. **Aturan 2 menit** — Kalau tugas bisa selesai kurang dari 2 menit, langsung kerjain.\n\n2. **Pomodoro** — Kerja 25 menit, istirahat 5 menit. HP ditaruh di luar jangkauan.\n\n3. **Minimum viable effort** — Jangan target "belajar 3 jam". Target "baca 1 halaman" dulu.\n\nOlahraga pagi 15 menit aja udah boost fokus seharian 🏃`;
  }
  if (msg.includes("nabung") || msg.includes("boros") || msg.includes("uang") || msg.includes("hemat")) {
    return `${name}, penting banget ini 💰\n\n1. **Aturan 50/30/20** — 50% kebutuhan, 30% keinginan, 20% tabungan.\n\n2. **Cooling period** — Mau beli di atas Rp 200K? Tunggu 48 jam dulu.\n\n3. **Auto-transfer** — Setiap dapet uang, langsung transfer 20% ke tabungan terpisah.\n\nKonsisten lebih penting daripada langsung besar 🚀`;
  }
  if (msg.includes("stres") || msg.includes("stress") || msg.includes("sedih") || msg.includes("capek")) {
    return `${name}, makasih udah mau cerita 🤗\n\nYang lu rasain itu valid.\n\n1. **Breathe** — Tarik napas 4 detik, tahan 4 detik, buang 4 detik. Ulangin 5x.\n\n2. **Brain dump** — Tulis SEMUA yang ada di pikiran lu. Jangan disensor.\n\n3. **1 hal kecil** — Lakuin 1 hal yang bikin lu senang hari ini.\n\nLu ga sendirian 💙`;
  }

  return `Hai ${name}! Makasih udah sharing 😊\n\n1. **Ambil satu langkah kecil** — Mulai dari aksi terkecil yang bisa lu lakuin hari ini.\n\n2. **Tulis pro & kontra** — Masalah jadi lebih jelas kalau ditulis.\n\n3. **Minta perspektif lain** — Cerita ke orang yang lu percaya.\n\nKalau mau cerita lebih detail, gue siap dengerin 💡`;
}

export async function POST(req: NextRequest) {
  const { messages, profile } = await req.json();
  const lastMessage = messages[messages.length - 1]?.content || "";
  const name = profile?.name || "kamu";

  if (USE_AI) {
    try {
      const contextNote = profile?.name
        ? `\nInfo user: Nama: ${profile.name}, Budget bulanan: Rp ${profile.monthlyBudget?.toLocaleString("id-ID") || "belum diatur"}, Goals: ${profile.goals?.join(", ") || "belum diatur"}`
        : "";

      const aiMessages = [
        { role: "system" as const, content: SYSTEM_PROMPT + contextNote },
        ...messages.slice(-10).map((m: { role: string; content: string }) => ({
          role: m.role as "user" | "assistant",
          content: m.content,
        })),
      ];

      const result = await callAI(aiMessages);
      return NextResponse.json({ result });
    } catch (error: unknown) {
      console.error("AI failed, using mock:", error instanceof Error ? error.message : error);
    }
  }

  // Mock fallback (also used when AI fails)
  await new Promise((resolve) => setTimeout(resolve, 800 + Math.random() * 1000));
  return NextResponse.json({ result: getMockResponse(lastMessage, name) });
}
