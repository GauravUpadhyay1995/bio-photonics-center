import { NewsDetailView } from "@/components/shared/LabsTeamEventsNewsViews";
import { NEWS_ITEMS } from "@/data";

export function generateStaticParams() {
  return NEWS_ITEMS.map((item) => ({ slug: item.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <NewsDetailView themeId="theme-6" slug={slug} />;
}
