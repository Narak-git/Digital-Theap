import { readDb } from "@/lib/store";
import { AdminDashboard } from "@/components/AdminDashboard";

export const dynamic = "force-dynamic";

export default async function AdminPage({
  searchParams,
}: {
  searchParams: Promise<{ slug?: string; template?: string }>;
}) {
  const query = await searchParams;
  const db = readDb();

  return (
    <AdminDashboard
      initialEvents={db.events}
      initialGuests={db.guests}
      initialWishes={db.wishes}
      initialGifts={db.gifts}
      templates={db.templates}
      initialSettings={db.settings}
      initialSlug={query.slug}
      initialTemplateId={query.template}
    />
  );
}
