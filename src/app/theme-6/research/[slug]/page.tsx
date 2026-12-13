import { ResearchAreaDetailView } from "@/components/shared/AboutAndResearchViews";
import { RESEARCH_AREAS } from "@/data";

export function generateStaticParams() {
  return RESEARCH_AREAS.map((item) => ({ slug: item.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ResearchAreaDetailView themeId="theme-6" slug={slug} />;
}
