"use client";

import React, { useState } from "react";
import { PreviewToolbar, type ViewportMode } from "./PreviewToolbar";
import { BackToTop } from "./BackToTop";
import type { ThemeId } from "@/types";

export function ThemeShellFrame({
  themeId,
  children,
}: {
  themeId: ThemeId;
  children: React.ReactNode;
}) {
  const [viewport, setViewport] = useState<ViewportMode>("desktop");

  const frameClass =
    viewport === "mobile"
      ? "mx-auto my-6 w-[390px] max-w-full overflow-x-hidden rounded-2xl border-4 border-neutral-800 shadow-2xl"
      : viewport === "tablet"
      ? "mx-auto my-6 w-[768px] max-w-full overflow-x-hidden rounded-xl border-4 border-neutral-800 shadow-2xl"
      : "w-full min-h-screen";

  return (
    <div
      className={
        viewport === "desktop"
          ? "min-h-screen"
          : "min-h-screen bg-neutral-900/95 py-4 px-2"
      }
    >
      <div className={frameClass}>{children}</div>
      <BackToTop />
      <PreviewToolbar
        themeId={themeId}
        viewport={viewport}
        onViewportChange={setViewport}
      />
    </div>
  );
}
