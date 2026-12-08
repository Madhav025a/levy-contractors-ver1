import { createFileRoute } from "@tanstack/react-router";
import { lazy, Suspense } from "react";

const StudioApp = lazy(() => import("@/sanity/studio-app"));

export const Route = createFileRoute("/studio/$")({
  ssr: false,
  head: () => ({ meta: [{ title: "Levy Contractors CMS" }, { name: "robots", content: "noindex, nofollow" }] }),
  component: StudioPage,
});

function StudioPage() {
  return (
    <div style={{ height: "100vh", maxHeight: "100dvh", overflow: "auto" }}>
      <Suspense fallback={<p style={{ padding: 24 }}>Loading content editor…</p>}>
        <StudioApp />
      </Suspense>
    </div>
  );
}
