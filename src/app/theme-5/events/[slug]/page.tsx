import { EventDetailView } from "@/components/shared/LabsTeamEventsNewsViews";
import { EVENTS } from "@/data";

export function generateStaticParams() {
  return EVENTS.map((item) => ({ slug: item.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <EventDetailView themeId="theme-5" slug={slug} />;
}
