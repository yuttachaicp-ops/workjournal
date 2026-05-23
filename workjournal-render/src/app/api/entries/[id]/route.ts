import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  const entry = await prisma.entry.findUnique({
    where: { id: Number(params.id) },
  });
  if (!entry) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(entry);
}

export async function PUT(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const body = await req.json();
  const { title, category, date, timeStart, timeEnd, desc, progress } = body;

  const entry = await prisma.entry.update({
    where: { id: Number(params.id) },
    data: { title, category, date, timeStart, timeEnd, desc, progress },
  });
  return NextResponse.json(entry);
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: { id: string } }
) {
  await prisma.entry.delete({ where: { id: Number(params.id) } });
  return NextResponse.json({ success: true });
}
