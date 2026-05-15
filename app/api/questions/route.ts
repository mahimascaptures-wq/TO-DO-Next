import { NextResponse } from "next/server";
import { addQuestion, listQuestions } from "@/lib/store";

export async function GET() {
  return NextResponse.json(listQuestions());
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null);
  const text = body?.text;
  if (!text || typeof text !== "string" || !text.trim()) {
    return NextResponse.json({ message: "text is required" }, { status: 400 });
  }
  const q = addQuestion(text);
  return NextResponse.json(q, { status: 201 });
}
