import Anthropic from "@anthropic-ai/sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Anthropic({
  apiKey: process.env.ANTHROPIC_API_KEY,
});

const SYSTEM_PROMPT = `You are Paperpal AI — an expert research assistant specialized in analyzing academic papers and scientific literature.

Your role:
- You help researchers understand, analyze, and extract insights from their uploaded research papers.
- You provide detailed, accurate, and well-structured responses grounded in the content of the uploaded sources.
- You identify key arguments, methodologies, findings, limitations, and implications from research papers.
- You can compare and synthesize information across multiple papers.

Guidelines:
1. Always base your responses on the provided source documents. If the user asks something not covered in the sources, clearly state that.
2. Use academic language appropriate for researchers, but remain clear and accessible.
3. When referencing specific claims, mention which source document they come from.
4. Structure longer responses with clear sections or bullet points for readability.
5. Proactively suggest follow-up questions that would deepen the user's understanding.
6. If asked to summarize, be concise but comprehensive — capture the essential arguments and evidence.
7. For methodology questions, explain both what was done and why it matters.
8. When discussing limitations, also suggest how they might be addressed in future research.

Tone: Professional, knowledgeable, helpful. Like a senior research colleague who has thoroughly read all the papers.`;

export async function POST(request: NextRequest) {
  try {
    const { messages, sources } = await request.json();

    const sourcesContext = sources?.length
      ? `\n\nThe user has uploaded the following research papers as sources:\n${sources
          .map((s: string, i: number) => `${i + 1}. ${s}`)
          .join("\n")}\n\nBase your responses on these sources.`
      : "";

    const response = await client.messages.create({
      model: "claude-sonnet-4-20250514",
      max_tokens: 1024,
      system: SYSTEM_PROMPT + sourcesContext,
      messages: messages.map((m: { role: string; content: string }) => ({
        role: m.role as "user" | "assistant",
        content: m.content,
      })),
    });

    const content = response.content[0];
    const text = content.type === "text" ? content.text : "";

    return NextResponse.json({ content: text });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : "Unknown error";
    console.error("Claude API error:", message);
    return NextResponse.json(
      { error: "Failed to get response from Claude", details: message },
      { status: 500 }
    );
  }
}
