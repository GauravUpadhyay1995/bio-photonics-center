import React from "react";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { THEME_TOKENS } from "@/config/theme-styles";
import type { ThemeId } from "@/types";

export function InternalPageHeader({
  themeId,
  title,
  subtitle,
  breadcrumbs,
}: {
  themeId: ThemeId;
  title: string;
  subtitle: string;
  breadcrumbs: { label: string; href?: string }[];
}) {
  const t = THEME_TOKENS[themeId];
  return (
    <section className={`${t.heroHeaderBg} ${t.heroHeaderText} py-12`}>
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="mb-3 flex flex-wrap items-center gap-1.5 text-xs opacity-80">
          {breadcrumbs.map((b, i) => (
            <React.Fragment key={b.label}>
              {i > 0 && <ChevronRight className="h-3 w-3 opacity-60" />}
              {b.href ? (
                <Link href={b.href} className="hover:underline">
                  {b.label}
                </Link>
              ) : (
                <span className="font-semibold">{b.label}</span>
              )}
            </React.Fragment>
          ))}
        </nav>
        <h1 className={`${t.fontHeading} text-3xl font-bold tracking-tight sm:text-4xl`}>
          {title}
        </h1>
        <p className="mt-2 max-w-2xl text-sm opacity-85 leading-relaxed">{subtitle}</p>
      </div>
    </section>
  );
}
