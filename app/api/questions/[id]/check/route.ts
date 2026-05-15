import { NextResponse } from "next/server";
import { checkAnswer } from "@/lib/store";

type Ctx = { params: Promise<{ id: string }> };

export async function POST(req: Request, { params }: Ctx) {
  const { id } = await params;
  const body = await req.json().catch(() => null);
  const answerId = body?.answerId;
  if (answerId === undefined || answerId === null) {
    return NextResponse.json({ message: "answerId is required" }, { status: 400 });
  }
  const result = checkAnswer(Number(id), Number(answerId));
  if (!result) return NextResponse.json({ message: "Not found" }, { status: 404 });
  return NextResponse.json(result);
}
