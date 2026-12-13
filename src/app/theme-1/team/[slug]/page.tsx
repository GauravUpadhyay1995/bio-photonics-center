import { ResearcherDetailView } from "@/components/shared/LabsTeamEventsNewsViews";
import { TEAM_MEMBERS } from "@/data";

export function generateStaticParams() {
  return TEAM_MEMBERS.map((item) => ({ slug: item.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ResearcherDetailView themeId="theme-1" slug={slug} />;
}
