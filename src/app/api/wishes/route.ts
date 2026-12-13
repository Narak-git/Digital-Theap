import { NextRequest, NextResponse } from "next/server";
import { readDb, uid, writeDb } from "@/lib/store";
import { Wish } from "@/types/theap";

export async function GET(req: NextRequest) {
  const eventSlug = req.nextUrl.searchParams.get("eventSlug");
  const includeHidden = req.nextUrl.searchParams.get("all") === "1";
  const db = readDb();
  const wishes = db.wishes.filter((w) => {
    if (eventSlug && w.eventSlug !== eventSlug) return false;
    if (!includeHidden && !w.approved) return false;
    return true;
  });
  return NextResponse.json({ wishes });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      eventSlug?: string;
      guestName?: string;
      message?: string;
    };
    if (!body.eventSlug || !body.guestName?.trim() || !body.message?.trim()) {
      return NextResponse.json(
        { error: "eventSlug, guestName, and message are required" },
        { status: 400 }
      );
    }
    const db = readDb();
    const wish: Wish = {
      id: uid("wsh"),
      eventSlug: body.eventSlug,
      guestName: body.guestName.trim(),
      message: body.message.trim(),
      approved: true,
      createdAt: new Date().toISOString(),
    };
    db.wishes.unshift(wish);
    writeDb(db);
    return NextResponse.json({ wish }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Failed to post wish" }, { status: 400 });
  }
}

export async function PATCH(req: NextRequest) {
  try {
    const body = (await req.json()) as { id?: string; approved?: boolean };
    if (!body.id) {
      return NextResponse.json({ error: "Wish id required" }, { status: 400 });
    }
    const db = readDb();
    const wish = db.wishes.find((w) => w.id === body.id);
    if (!wish) {
      return NextResponse.json({ error: "Wish not found" }, { status: 404 });
    }
    wish.approved = Boolean(body.approved);
    writeDb(db);
    return NextResponse.json({ wish });
  } catch {
    return NextResponse.json({ error: "Failed to update wish" }, { status: 400 });
  }
}

export async function DELETE(req: NextRequest) {
  const id = req.nextUrl.searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Wish id required" }, { status: 400 });
  }
  const db = readDb();
  db.wishes = db.wishes.filter((w) => w.id !== id);
  writeDb(db);
  return NextResponse.json({ ok: true });
}
