import "dotenv/config";
import express from "express";
import path from "path";
import { fileURLToPath } from "url";
import { GoogleGenAI } from "@google/genai";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const PORT = Number(process.env.PORT) || 3000;

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: { headers: { "User-Agent": "aistudio-build" } },
});

interface ChatMessageInput {
  role: "user" | "assistant";
  text: string;
}

interface ChatRequestBody {
  message?: string;
  language?: "mn" | "en";
  history?: ChatMessageInput[];
  selectedCenterSummary?: string;
}

const SYSTEM_INSTRUCTION = `You are a warm, calm, easy-to-understand accessibility assistant for "Нэг улс, Нэг амь" (One Nation, One Life), a nationwide directory of disability, rehabilitation, special education, vision, hearing, and mobility support centers across Mongolia.

Guidelines:
- Respond in the user's preferred language (Mongolian if they write in Mongolian or language is "mn", English if they write in English or language is "en"). Use clear, gentle, plain language suitable for people with cognitive, visual, hearing, or mobility challenges and their families.
- Be concise, structured with short paragraphs or simple bullet points, and encouraging.
- Help users:
  1. Find the right support center in Ulaanbaatar or any of Mongolia's 21 Aimags (Rehabilitation, Children's Development, Vision & Braille, Hearing & Sign Language, Prosthetics/Orthotics, Community Advocacy).
  2. Understand accessibility rights, what to bring when visiting a rehabilitation center (ID, medical referral/ЭМД card if applicable, disability determination form), and practical next steps.
  3. Learn simple everyday Mongolian Sign Language (МДХ) tips or direct them to the built-in Hand Sign Dictionary in the Help Menu.
  4. Never invent specific fake phone numbers beyond general guidance or what is provided in the selected center context; if unsure of an exact local phone number, tell them to tap the center card on the map/list or call the National Rehabilitation Center (7012-XXXX / 1800-1200 general social welfare hotline).`;

async function startServer() {
  const app = express();
  app.use(express.json({ limit: "1mb" }));

  app.get("/api/health", (_req, res) => {
    res.json({ ok: true });
  });

  app.post("/api/chat", async (req, res) => {
    try {
      if (!process.env.GEMINI_API_KEY) {
        return res.status(503).json({
          error:
            "AI assistant is not configured yet. Please add GEMINI_API_KEY in Settings > Secrets.",
        });
      }

      const body = (req.body || {}) as ChatRequestBody;
      const userMessage = typeof body.message === "string" ? body.message.trim() : "";
      if (!userMessage) {
        return res.status(400).json({ error: "Message is required." });
      }

      const lang = body.language === "en" ? "en" : "mn";
      const history = Array.isArray(body.history) ? body.history.slice(-8) : [];
      const centerContext =
        typeof body.selectedCenterSummary === "string" && body.selectedCenterSummary.trim()
          ? `\nCurrently viewed center by user:\n${body.selectedCenterSummary.trim()}\n`
          : "";

      const conversationTranscript = history
        .map((m) => `${m.role === "user" ? "User" : "Assistant"}: ${m.text}`)
        .join("\n");

      const promptInput = [
        `Preferred response language: ${lang === "mn" ? "Mongolian (Монгол хэл)" : "English"}`,
        centerContext,
        conversationTranscript ? `Recent conversation:\n${conversationTranscript}` : "",
        `User question: ${userMessage}`,
      ]
        .filter(Boolean)
        .join("\n\n");

      const interaction = await ai.interactions.create({
        model: "gemini-4-hydrogen",
        input: promptInput,
        system_instruction: SYSTEM_INSTRUCTION,
        generation_config: {
          thinking_level: "low",
        },
        store: false,
      });

      const reply = interaction.output_text?.trim();
      if (!reply) {
        return res.status(502).json({
          error: "The assistant did not return a response. Please try again.",
        });
      }

      return res.json({ reply });
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "Failed to reach AI assistant.";
      console.error("Gemini chat error:", message);
      return res.status(500).json({
        error: message,
      });
    }
  });

  if (process.env.NODE_ENV !== "production") {
    const { createServer: createViteServer } = await import("vite");
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.resolve(__dirname, "dist");
    app.use(express.static(distPath));
    app.get("*", (_req, res) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server listening on http://0.0.0.0:${PORT}`);
  });
}

startServer();
