import { notFound } from "next/navigation";
import { readDb } from "@/lib/store";
import { DigitalTheapCard } from "@/components/DigitalTheapCard";

export const dynamic = "force-dynamic";

export default async function InvitePage({
  params,
  searchParams,
}: {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ g?: string; guest?: string }>;
}) {
  const { slug } = await params;
  const query = await searchParams;
  const db = readDb();

  const event = db.events.find((e) => e.slug === slug);
  if (!event) {
    notFound();
  }

  const wishes = db.wishes.filter((w) => w.eventSlug === slug && w.approved);
  const matchedGuest = query.g
    ? db.guests.find(
        (g) =>
          g.eventSlug === slug &&
          (g.qrToken.toUpperCase() === query.g?.toUpperCase() || g.id === query.g)
      ) || null
    : null;

  return (
    <DigitalTheapCard
      event={event}
      initialWishes={wishes}
      matchedGuest={matchedGuest}
      guestNameQuery={query.guest || ""}
    />
  );
}
