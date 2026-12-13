import { NextRequest, NextResponse } from "next/server";
import { readDb, slugify, uid, writeDb } from "@/lib/store";
import { InvitationEvent } from "@/types/theap";

export async function GET() {
  const db = readDb();
  return NextResponse.json({
    events: db.events,
    templates: db.templates,
    plans: db.plans,
  });
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as Partial<InvitationEvent>;
    const db = readDb();

    const baseSlug = slugify(body.slug || body.titleEn || "new-theap");
    let finalSlug = baseSlug;
    let counter = 2;
    while (db.events.some((e) => e.slug === finalSlug)) {
      finalSlug = `${baseSlug}-${counter}`;
      counter++;
    }

    const now = new Date().toISOString();
    const newEvent: InvitationEvent = {
      id: uid("evt"),
      slug: finalSlug,
      category: body.category || "wedding",
      templateId: body.templateId || "tpl-t01",
      theme: body.theme || "khmer-royal-gold",
      accentColor: body.accentColor || "#A67C2E",
      published: body.published ?? true,
      titleEn: body.titleEn || "New Digital Invitation",
      titleKm: body.titleKm || "ធៀបអញ្ជើញឌីជីថលថ្មី",
      monogram: body.monogram || "E & T",
      parentsLeftEn: body.parentsLeftEn || "Host Family Side A",
      parentsLeftKm: body.parentsLeftKm || "គ្រួសារខាងប្រុស / ម្ចាស់កម្មវិធី",
      parentsRightEn: body.parentsRightEn || "Host Family Side B",
      parentsRightKm: body.parentsRightKm || "គ្រួសារខាងស្រី",
      hostPrimaryEn: body.hostPrimaryEn || "Host One",
      hostPrimaryKm: body.hostPrimaryKm || "ម្ចាស់កម្មវិធីទី១",
      hostSecondaryEn: body.hostSecondaryEn || "Host Two",
      hostSecondaryKm: body.hostSecondaryKm || "ម្ចាស់កម្មវិធីទី២",
      greetingEn:
        body.greetingEn ||
        "We cordially invite you to join and bless our special celebration.",
      greetingKm:
        body.greetingKm ||
        "សូមគោរពអញ្ជើញភ្ញៀវកិត្តិយសចូលរួមអបអរសាទរក្នុងកម្មវិធីសិរីមង្គលរបស់យើងខ្ញុំ។",
      ceremonyNoteEn: body.ceremonyNoteEn || "Your presence is our greatest honor.",
      ceremonyNoteKm: body.ceremonyNoteKm || "វត្តមានរបស់លោកអ្នកគឺជាកិត្តិយសដ៏ឧត្ដុង្គឧត្ដម។",
      thankYouEn: body.thankYouEn || "Thank you for celebrating with us!",
      thankYouKm: body.thankYouKm || "សូមអរគុណសម្រាប់ការអញ្ជើញចូលរួម!",
      eventDateISO: body.eventDateISO || new Date(Date.now() + 30 * 86400000).toISOString(),
      displayDateEn: body.displayDateEn || "Upcoming Celebration • 5:00 PM",
      displayDateKm: body.displayDateKm || "ថ្ងៃខាងមុខ • ម៉ោង ៥:០០ ល្ងាច",
      venueNameEn: body.venueNameEn || "Grand Ballroom, Phnom Penh",
      venueNameKm: body.venueNameKm || "សាលមហោស្រព រាជធានីភ្នំពេញ",
      addressEn: body.addressEn || "Phnom Penh, Cambodia",
      addressKm: body.addressKm || "រាជធានីភ្នំពេញ កម្ពុជា",
      mapUrl: body.mapUrl || "https://maps.google.com/?q=Phnom+Penh",
      musicTitle: body.musicTitle || "Khmer Ceremonial Chimes",
      musicUrl: body.musicUrl || "",
      coverImageUrl: body.coverImageUrl || "",
      galleryImages: body.galleryImages || [],
      videoUrl: body.videoUrl || "",
      khqrBankName: body.khqrBankName || "ABA / Bakong KHQR",
      khqrAccountName: body.khqrAccountName || "HOST ACCOUNT",
      khqrAccountNumber: body.khqrAccountNumber || "000 111 222",
      khqrImageUrl: body.khqrImageUrl || "",
      enableRsvp: body.enableRsvp ?? true,
      enableWishes: body.enableWishes ?? true,
      enableKhqr: body.enableKhqr ?? true,
      enableQrPass: body.enableQrPass ?? true,
      customDomain: body.customDomain || "",
      schedule: body.schedule?.length
        ? body.schedule
        : [
            {
              id: uid("sch"),
              timeEn: "05:00 PM",
              timeKm: "០៥:០០ ល្ងាច",
              titleEn: "Guest Welcome & Reception",
              titleKm: "ទទួលបដិសណ្ឋារកិច្ចភ្ញៀវកិត្តិយស",
            },
          ],
      createdAt: now,
      updatedAt: now,
    };

    db.events.unshift(newEvent);
    writeDb(db);
    return NextResponse.json({ event: newEvent }, { status: 201 });
  } catch {
    return NextResponse.json({ error: "Invalid request payload" }, { status: 400 });
  }
}
