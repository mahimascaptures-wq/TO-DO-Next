import { NextResponse } from "next/server";
import { addAnswer } from "@/lib/store";

type Ctx = { params: Promise<{ id: string }> };

export async function POST(req: Request, { params }: Ctx) {
  const { id } = await params;
  const body = await req.json().catch(() => null);
  const text = body?.text;
  if (!text || typeof text !== "string" || !text.trim()) {
    return NextResponse.json({ message: "text is required" }, { status: 400 });
  }
  const a = addAnswer(Number(id), text, Boolean(body?.isCorrect));
  if (!a) return NextResponse.json({ message: "Question not found" }, { status: 404 });
  return NextResponse.json(a, { status: 201 });
}
