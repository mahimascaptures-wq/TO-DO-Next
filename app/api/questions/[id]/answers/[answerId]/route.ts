import { NextResponse } from "next/server";
import { deleteAnswer, updateAnswer } from "@/lib/store";

type Ctx = { params: Promise<{ id: string; answerId: string }> };

export async function PUT(req: Request, { params }: Ctx) {
  const { id, answerId } = await params;
  const body = await req.json().catch(() => ({}));
  const a = updateAnswer(Number(id), Number(answerId), {
    text: typeof body?.text === "string" ? body.text : undefined,
    isCorrect:
      typeof body?.isCorrect === "boolean" ? body.isCorrect : undefined,
  });
  if (!a) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(a);
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id, answerId } = await params;
  const ok = deleteAnswer(Number(id), Number(answerId));
  if (!ok) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json({ success: true });
}
