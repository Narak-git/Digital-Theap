import { NextRequest, NextResponse } from "next/server";
import { readDb, writeDb } from "@/lib/store";
import { PricingPlan, SiteSettings } from "@/types/theap";

export async function GET() {
  const db = readDb();
  return NextResponse.json({
    settings: db.settings,
    plans: db.plans,
    templates: db.templates,
  });
}

export async function PATCH(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      settings?: Partial<SiteSettings>;
      plans?: PricingPlan[];
    };
    const db = readDb();
    if (body.settings) {
      db.settings = { ...db.settings, ...body.settings };
    }
    if (body.plans) {
      db.plans = body.plans;
    }
    writeDb(db);
    return NextResponse.json({ settings: db.settings, plans: db.plans });
  } catch {
    return NextResponse.json({ error: "Failed to save settings" }, { status: 400 });
  }
}
