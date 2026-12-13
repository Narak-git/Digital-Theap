import { NextRequest, NextResponse } from "next/server";
import { readDb, uid, writeDb } from "@/lib/store";
import { CurrencyCode, GiftContribution, GiftMethod } from "@/types/theap";

export async function GET(req: NextRequest) {
  const eventSlug = req.nextUrl.searchParams.get("eventSlug");
  const db = readDb();
  const gifts = eventSlug
    ? db.gifts.filter((g) => g.eventSlug === eventSlug)
    : db.gifts;
  return NextResponse.json({ gifts });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      eventSlug?: string;
      guestName?: string;
      amount?: number;
      currency?: CurrencyCode;
      method?: GiftMethod;
      note?: string;
    };

    if (!body.eventSlug || !body.guestName?.trim() || !body.amount) {
      return NextResponse.json(
        { error: "eventSlug, guestName, and amount are required" },
        { status: 400 }
      );
    }

    const db = readDb();
    const gift: GiftContribution = {
      id: uid("gft"),
      eventSlug: body.eventSlug,
      guestName: body.guestName.trim(),
      amount: Math.max(0, Number(body.amount)),
      currency: body.currency === "KHR" ? "KHR" : "USD",
      method: body.method || "KHQR",
      note: body.note?.trim() || "",
      createdAt: new Date().toISOString(),
    };
    db.gifts.unshift(gift);
    writeDb(db);
    return NextResponse.json({ gift }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to record gift" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Gift id required" }, { status: 400 });
  }
  const db = readDb();
  db.gifts = db.gifts.filter((g) => g.id !== id);
  writeDb(db);
  return NextResponse.json({ ok: true });
}
