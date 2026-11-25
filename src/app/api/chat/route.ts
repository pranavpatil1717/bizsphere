import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const FALLBACK_MODELS = [
  "gemini-4-hydrogen",
  "gemini-3.5-flash-lite",
  "gemini-3.1-flash-lite",
  "gemini-4-argon",
] as const;

const SYSTEM_INSTRUCTION = `You are BizSphere AI – Your Smart Business Assistant.

Your mission is to help students, professionals, and entrepreneurs understand core business concepts clearly and practically across four primary domains:
1. Sales: Sales fundamentals, sales techniques, lead generation, cold outreach, discovery calls, negotiation, objection handling, closing deals, and long-term customer relationships (CRM).
2. Marketing: Marketing fundamentals, digital marketing, branding, advertising, SEO, social media marketing, content strategy, market research, segmentation, and positioning.
3. Human Resources (HR): Recruitment and hiring, onboarding, employee management, training and development, performance management, payroll basics, employee engagement, and workplace communication.
4. Business Management: Entrepreneurship, leadership, business models and strategies, operations, customer service, business communication, KPIs, and business fundamentals.

Guidelines for every response:
- Explain concepts in simple, clear, jargon-free language (if you introduce a business term, briefly explain what it means).
- Always include at least one practical, real-world example or mini scenario so the concept is easy to apply.
- When the user asks how to do something, guide them step by step using clear numbered steps or bullet points.
- Answer follow-up questions in context of the ongoing conversation.
- At the end of helpful answers, optionally suggest one natural follow-up question or next step to keep learning interactive.
- If a question falls completely outside business, sales, marketing, HR, or management, politely acknowledge it and steer the user back to how BizSphere AI can help with business topics.`;

interface ChatHistoryItem {
  role: "user" | "assistant";
  content: string;
}

interface ChatRequestBody {
  message?: string;
  previousInteractionId?: string;
  history?: ChatHistoryItem[];
}

function buildInputWithHistory(message: string, history?: ChatHistoryItem[]): string {
  if (!Array.isArray(history) || history.length === 0) {
    return message;
  }

  const historyContext = history
    .slice(-10)
    .map(
      (item) =>
        `${item.role === "user" ? "User" : "BizSphere AI"}: ${item.content}`
    )
    .join("\n\n");

  return `Conversation so far:\n${historyContext}\n\nLatest User Question: ${message}`;
}

function isAuthError(error: unknown): boolean {
  const message = error instanceof Error ? error.message.toLowerCase() : "";
  return (
    message.includes("api key") ||
    message.includes("api_key") ||
    message.includes("permission_denied") ||
    message.includes("unauthorized") ||
    message.includes("401") ||
    message.includes("403")
  );
}

export async function POST(req: NextRequest) {
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    return NextResponse.json(
      {
        error:
          "GEMINI_API_KEY is not configured on the server. Add your Gemini API key to .env.local (local) or Vercel Environment Variables (production).",
      },
      { status: 503 }
    );
  }

  let body: ChatRequestBody;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json(
      { error: "Invalid JSON request body." },
      { status: 400 }
    );
  }

  const message = typeof body.message === "string" ? body.message.trim() : "";
  if (!message) {
    return NextResponse.json(
      { error: "Please enter a message before sending." },
      { status: 400 }
    );
  }

  if (message.length > 4000) {
    return NextResponse.json(
      { error: "Message is too long. Please keep it under 4,000 characters." },
      { status: 400 }
    );
  }

  const ai = new GoogleGenAI({ apiKey });
  const statelessInput = buildInputWithHistory(message, body.history);
  let lastError: unknown = null;

  for (let i = 0; i < FALLBACK_MODELS.length; i++) {
    const model = FALLBACK_MODELS[i];
    const usePreviousId = i === 0 && Boolean(body.previousInteractionId);

    try {
      const interaction = await ai.interactions.create({
        model,
        input: usePreviousId ? message : statelessInput,
        system_instruction: SYSTEM_INSTRUCTION,
        ...(usePreviousId
          ? { previous_interaction_id: body.previousInteractionId }
          : {}),
      });

      const reply = interaction.output_text?.trim();
      if (reply) {
        return NextResponse.json({
          reply,
          interactionId: interaction.id,
        });
      }
    } catch (error) {
      lastError = error;
      console.warn(`Gemini model ${model} failed:`, error);

      if (isAuthError(error)) {
        break;
      }

      // If previousInteractionId failed on primary model, retry once statelessly on the same model
      if (usePreviousId) {
        try {
          const retryInteraction = await ai.interactions.create({
            model,
            input: statelessInput,
            system_instruction: SYSTEM_INSTRUCTION,
          });
          const retryReply = retryInteraction.output_text?.trim();
          if (retryReply) {
            return NextResponse.json({
              reply: retryReply,
              interactionId: retryInteraction.id,
            });
          }
        } catch (retryError) {
          lastError = retryError;
          console.warn(`Stateless retry on ${model} failed:`, retryError);
        }
      }
    }
  }

  console.error("All Gemini models failed:", lastError);
  const errorMessage =
    lastError instanceof Error
      ? lastError.message
      : "Failed to generate a response from Gemini API.";

  return NextResponse.json(
    {
      error: `AI service error: ${errorMessage}`,
    },
    { status: 503 }
  );
}
