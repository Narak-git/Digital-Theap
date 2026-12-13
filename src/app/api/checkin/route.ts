import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/store";

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      qrToken?: string;
      guestId?: string;
      eventSlug?: string;
      undo?: boolean;
    };

    const db = readDb();
    const guest = db.guests.find((g) => {
      if (body.eventSlug && g.eventSlug !== body.eventSlug) return false;
      if (body.guestId && g.id === body.guestId) return true;
      if (
        body.qrToken &&
        g.qrToken.toUpperCase() === body.qrToken.trim().toUpperCase()
      ) {
        return true;
      }
      return false;
    });

    if (!guest) {
      return NextResponse.json(
        { error: "Guest QR pass not found for this event" },
        { status: 404 }
      );
    }

    if (body.undo) {
      guest.checkedIn = false;
      guest.checkedInAt = undefined;
    } else {
      guest.checkedIn = true;
      guest.checkedInAt = new Date().toISOString();
      if (guest.rsvpStatus === "pending") {
        guest.rsvpStatus = "attending";
      }
    }

    writeDb(db);
    return NextResponse.json({ guest });
  } catch {
    return NextResponse.json({ error: "Check-in failed" }, { status: 400 });
  }
}
