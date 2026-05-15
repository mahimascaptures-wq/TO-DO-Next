import { NextResponse } from "next/server";
import { deleteQuestion, findQuestion, updateQuestion } from "@/lib/store";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const q = findQuestion(Number(id));
  if (!q) return NextResponse.json({ message: "Question not found" }, { status: 404 });
  return NextResponse.json(q);
}

export async function PUT(req: Request, { params }: Ctx) {
  const { id } = await params;
  const body = await req.json().catch(() => null);
  if (typeof body?.text !== "string") {
    return NextResponse.json({ message: "text is required" }, { status: 400 });
  }
  const q = updateQuestion(Number(id), body.text);
  if (!q) return NextResponse.json({ message: "Question not found" }, { status: 404 });
  return NextResponse.json(q);
}

export async function DELETE(_req: Request, { params }: Ctx) {
  const { id } = await params;
  const ok = deleteQuestion(Number(id));
  if (!ok) return NextResponse.json({ message: "Question not found" }, { status: 404 });
  return NextResponse.json({ success: true });
}
