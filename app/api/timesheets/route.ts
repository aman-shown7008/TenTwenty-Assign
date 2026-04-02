import { Timesheet } from "@/types/timesheet";
import { NextRequest, NextResponse } from 'next/server';

let timesheets: Timesheet[] = [
  { id: 1, week: 1, dateRange: "1 - 5 January, 2024", status: "COMPLETED" },
  { id: 2, week: 2, dateRange: "8 - 12 January, 2024", status: "COMPLETED" },
  { id: 3, week: 3, dateRange: "15 - 19 January, 2024", status: "INCOMPLETE" },
  { id: 4, week: 4, dateRange: "22 - 26 January, 2024", status: "COMPLETED" },
  { id: 5, week: 5, dateRange: "28 January - 1 February, 2024", status: "MISSING" },
];

export async function GET() {
  return NextResponse.json(timesheets);
}

export async function POST(req: NextRequest) {
  const body = await req.json();
  const newEntry = { id: Date.now(), ...body };

  timesheets.push(newEntry); // ✅ fixed

  return NextResponse.json(newEntry);
}

export async function PUT(req: NextRequest) {
  const body = await req.json();

  timesheets = timesheets.map((e) =>
    e.id === body.id ? body : e
  ); // ✅ fixed

  return NextResponse.json(body);
}

export async function DELETE(req: NextRequest) {
  const { id } = await req.json();

  timesheets = timesheets.filter((e) => e.id !== id); // ✅ fixed

  return NextResponse.json({ success: true });
}