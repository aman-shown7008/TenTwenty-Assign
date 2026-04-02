import { NextRequest, NextResponse } from "next/server";

let entries: any[] = [];

export async function GET() {
  return NextResponse.json(entries);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const newEntry = {
    id: Date.now(),
    ...body,
  };
  entries.push(newEntry);
  return NextResponse.json(newEntry);
}

export async function PUT(req: NextRequest) {
  const body = await req.json();
  entries = entries.map((e) => (e.id === body.id ? body : e));
  return NextResponse.json(body);
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();
  entries = entries.filter((e) => e.id !== id);
  return NextResponse.json({ success: true });
}