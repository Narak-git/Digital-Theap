import { NextRequest, NextResponse } from "next/server";
import { readDb, uid, writeDb } from "@/lib/store";
import { Guest, GuestSide, RsvpStatus } from "@/types/theap";

export async function GET(req: NextRequest) {
  const eventSlug = req.nextUrl.searchParams.get("eventSlug");
  const db = readDb();
  const guests = eventSlug
    ? db.guests.filter((g) => g.eventSlug === eventSlug)
    : db.guests;
  return NextResponse.json({ guests });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      eventSlug?: string;
      name?: string;
      phone?: string;
      group?: string;
      side?: GuestSide;
      pax?: number;
      rsvpStatus?: RsvpStatus;
      note?: string;
      bulkLines?: string;
    };

    const eventSlug = body.eventSlug;
    if (!eventSlug) {
      return NextResponse.json({ error: "eventSlug is required" }, { status: 400 });
    }

    const db = readDb();
    const now = new Date().toISOString();
    const created: Guest[] = [];

    if (body.bulkLines && body.bulkLines.trim()) {
      const lines = body.bulkLines
        .split(/\r?\n/)
        .map((l) => l.trim())
        .filter(Boolean);
      for (const line of lines) {
        const parts = line.split(",").map((p) => p.trim());
        const name = parts[0];
        if (!name) continue;
        const guest: Guest = {
          id: uid("gst"),
          eventSlug,
          name,
          phone: parts[1] || "",
          group: parts[2] || "General",
          side: (parts[3] as GuestSide) || body.side || "friend",
          rsvpStatus: "pending",
          pax: 1,
          note: "",
          qrToken: uid("THEAP"),
          checkedIn: false,
          createdAt: now,
        };
        created.push(guest);
        db.guests.unshift(guest);
      }
    } else if (body.name && body.name.trim()) {
      const guest: Guest = {
        id: uid("gst"),
        eventSlug,
        name: body.name.trim(),
        phone: body.phone?.trim() || "",
        group: body.group?.trim() || "General",
        side: body.side || "friend",
        rsvpStatus: body.rsvpStatus || "pending",
        pax: Math.max(1, Number(body.pax) || 1),
        note: body.note?.trim() || "",
        qrToken: uid("THEAP"),
        checkedIn: false,
        createdAt: now,
      };
      created.push(guest);
      db.guests.unshift(guest);
    } else {
      return NextResponse.json({ error: "Guest name or bulkLines required" }, { status: 400 });
    }

    writeDb(db);
    return NextResponse.json({ guests: created }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to add guest" }, { status: 400 });
  }
}
