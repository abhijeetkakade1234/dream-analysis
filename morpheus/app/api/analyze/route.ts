import { GoogleGenAI } from "@google/genai";
import { parseAnalysisResponse } from "@/lib/parseAnalysis";
import { JUNG_SYSTEM_PROMPT } from "@/lib/prompts";
import type { ChatMessage } from "@/types/dream";

export async function POST(request: Request) {
  try {
    if (!process.env.GEMINI_API_KEY) {
      return Response.json(
        { error: "GEMINI_API_KEY is missing" },
        { status: 500 },
      );
    }

    const geminiModel = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    const gemini = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

    const body = (await request.json()) as { messages?: ChatMessage[] };
    const messages = body.messages ?? [];
    const chatTranscript = messages
      .map((message) => `${message.role.toUpperCase()}: ${message.content}`)
      .join("\n\n");

    const response = await gemini.models.generateContent({
      model: geminiModel,
      contents: [
        {
          role: "user",
          parts: [
            {
              text: `Conversation so far:\n\n${chatTranscript}\n\nRespond as Morpheus to the latest user dream entry.`,
            },
          ],
        },
      ],
      config: {
        maxOutputTokens: 1024,
        systemInstruction: JUNG_SYSTEM_PROMPT,
      },
    });

    const text = response.text ?? "";

    const parsed = parseAnalysisResponse(text);
    return Response.json(parsed);
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unknown error";
    return Response.json({ error: message }, { status: 500 });
  }
}
