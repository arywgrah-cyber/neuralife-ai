// Shared OpenRouter AI helper with fallback models

const OPENROUTER_KEY = process.env.OPENROUTER_API_KEY || "";

// Free models to try in order
const FREE_MODELS = [
  "meta-llama/llama-3.3-70b-instruct:free",
  "qwen/qwen3-next-80b-a3b-instruct:free",
  "nousresearch/hermes-3-llama-3.1-405b:free",
  "meta-llama/llama-3.2-3b-instruct:free",
  "qwen/qwen3-4b:free",
];

export const USE_AI = !!OPENROUTER_KEY && OPENROUTER_KEY !== "your_openrouter_api_key_here";

interface Message {
  role: "user" | "assistant" | "system";
  content: string;
}

export async function callAI(messages: Message[]): Promise<string> {
  let lastError = "";

  for (const model of FREE_MODELS) {
    try {
      const res = await fetch("https://openrouter.ai/api/v1/chat/completions", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${OPENROUTER_KEY}`,
          "Content-Type": "application/json",
          "HTTP-Referer": process.env.NEXT_PUBLIC_BASE_URL || "http://localhost:3000",
          "X-Title": "NeuraLife",
        },
        body: JSON.stringify({
          model,
          messages,
          max_tokens: 800,
        }),
      });

      if (res.ok) {
        const data = await res.json();
        const content = data.choices?.[0]?.message?.content;
        if (content) return content;
      }

      // If rate limited, try next model
      if (res.status === 429) {
        lastError = `${model} rate limited`;
        continue;
      }

      // Other errors
      const errText = await res.text();
      lastError = `${model}: ${res.status} ${errText}`;
    } catch (e) {
      lastError = `${model}: ${e instanceof Error ? e.message : String(e)}`;
    }
  }

  throw new Error(`All models failed. Last: ${lastError}`);
}
