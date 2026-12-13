import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/store";
import { InvitationEvent } from "@/types/theap";

export async function GET(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const db = readDb();
  const event = db.events.find((e) => e.slug === slug);
  if (!event) {
    return NextResponse.json({ error: "Event not found" }, { status: 404 });
  }
  const wishes = db.wishes.filter((w) => w.eventSlug === slug && w.approved);
  return NextResponse.json({ event, wishes });
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await params;
    const body = (await req.json()) as Partial<InvitationEvent>;
    const db = readDb();
    const idx = db.events.findIndex((e) => e.slug === slug);
    if (idx === -1) {
      return NextResponse.json({ error: "Event not found" }, { status: 404 });
    }
    const existing = db.events[idx];
    const updated: InvitationEvent = {
      ...existing,
      ...body,
      id: existing.id,
      slug: existing.slug,
      updatedAt: new Date().toISOString(),
    };
    db.events[idx] = updated;
    writeDb(db);
    return NextResponse.json({ event: updated });
  } catch {
    return NextResponse.json({ error: "Failed to update event" }, { status: 400 });
  }
}

export async function DELETE(
  _req: NextRequest,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const db = readDb();
  const exists = db.events.some((e) => e.slug === slug);
  if (!exists) {
    return NextResponse.json({ error: "Event not found" }, { status: 404 });
  }
  db.events = db.events.filter((e) => e.slug !== slug);
  db.guests = db.guests.filter((g) => g.eventSlug !== slug);
  db.wishes = db.wishes.filter((w) => w.eventSlug !== slug);
  db.gifts = db.gifts.filter((g) => g.eventSlug !== slug);
  writeDb(db);
  return NextResponse.json({ ok: true });
}
