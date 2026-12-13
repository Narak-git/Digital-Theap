import { NextRequest, NextResponse } from "next/server";
import { readDb, uid, writeDb } from "@/lib/store";
import { Guest, RsvpStatus } from "@/types/theap";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      eventSlug?: string;
      guestToken?: string;
      name?: string;
      phone?: string;
      rsvpStatus?: RsvpStatus;
      pax?: number;
      note?: string;
    };

    if (!body.eventSlug || !body.rsvpStatus) {
      return NextResponse.json(
        { error: "eventSlug and rsvpStatus are required" },
        { status: 400 }
      );
    }

    const db = readDb();
    let guest: Guest | undefined;

    if (body.guestToken) {
      guest = db.guests.find(
        (g) =>
          g.eventSlug === body.eventSlug &&
          (g.qrToken === body.guestToken || g.id === body.guestToken)
      );
    }

    if (guest) {
      guest.rsvpStatus = body.rsvpStatus;
      guest.pax = Math.max(1, Number(body.pax) || guest.pax);
      if (body.name?.trim()) guest.name = body.name.trim();
      if (body.phone?.trim()) guest.phone = body.phone.trim();
      if (body.note !== undefined) guest.note = body.note.trim();
    } else {
      if (!body.name?.trim()) {
        return NextResponse.json({ error: "Guest name is required" }, { status: 400 });
      }
      guest = {
        id: uid("gst"),
        eventSlug: body.eventSlug,
        name: body.name.trim(),
        phone: body.phone?.trim() || "",
        group: "Online RSVP",
        side: "friend",
        rsvpStatus: body.rsvpStatus,
        pax: Math.max(1, Number(body.pax) || 1),
        note: body.note?.trim() || "",
        qrToken: uid("THEAP"),
        checkedIn: false,
        createdAt: new Date().toISOString(),
      };
      db.guests.unshift(guest);
    }

    writeDb(db);
    return NextResponse.json({ guest }, { status: 200 });
  } catch {
    return NextResponse.json({ error: "Failed to record RSVP" }, { status: 400 });
  }
}
