import { NextRequest, NextResponse } from "next/server";
import { prisma } from "@/lib/prisma";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const date = searchParams.get("date");
  const category = searchParams.get("category");
  const status = searchParams.get("status");

  const where: Record<string, unknown> = {};
  if (date) where.date = date;
  if (category) where.category = category;
  if (status === "done") where.progress = 100;
  else if (status === "prog") where.progress = { gt: 0, lt: 100 };
  else if (status === "todo") where.progress = 0;

  const entries = await prisma.entry.findMany({
    where,
    orderBy: { createdAt: "desc" },
  });

  return NextResponse.json(entries);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const { title, category, date, timeStart, timeEnd, desc, progress } = body;

  if (!title || !date) {
    return NextResponse.json(
      { error: "title and date are required" },
      { status: 400 }
    );
  }

  const entry = await prisma.entry.create({
    data: { title, category, date, timeStart, timeEnd, desc, progress: progress ?? 0 },
  });

  return NextResponse.json(entry, { status: 201 });
}
