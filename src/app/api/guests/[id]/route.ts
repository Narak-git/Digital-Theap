import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/store";
import { Guest } from "@/types/theap";

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await params;
    const body = (await req.json()) as Partial<Guest>;
    const db = readDb();
    const idx = db.guests.findIndex((g) => g.id === id);
    if (idx === -1) {
      return NextResponse.json({ error: "Guest not found" }, { status: 404 });
    }
    const existing = db.guests[idx];
    db.guests[idx] = {
      ...existing,
      ...body,
      id: existing.id,
      qrToken: existing.qrToken,
    };
    writeDb(db);
    return NextResponse.json({ guest: db.guests[idx] });
  } catch {
    return NextResponse.json({ error: "Failed to update guest" }, { status: 400 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const db = readDb();
  const next = db.guests.filter((g) => g.id !== id);
  if (next.length === db.guests.length) {
    return NextResponse.json({ error: "Guest not found" }, { status: 404 });
  }
  db.guests = next;
  writeDb(db);
  return NextResponse.json({ ok: true });
}
