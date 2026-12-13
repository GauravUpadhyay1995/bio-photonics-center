import { ProjectDetailView } from "@/components/shared/ProjectsPubsTechViews";
import { RESEARCH_PROJECTS } from "@/data";

export function generateStaticParams() {
  return RESEARCH_PROJECTS.map((item) => ({ slug: item.slug }));
}

export default async function Page({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return <ProjectDetailView themeId="theme-7" slug={slug} />;
}
