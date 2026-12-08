import { createFileRoute } from "@tanstack/react-router";

// The content editor is a prebuilt static app in public/studio (kept out of the site bundle so
// its global CSS never touches the public pages). This serves its index.html for /studio and every
// deep link inside it.
export const Route = createFileRoute("/studio/$")({
  server: {
    handlers: {
      GET: async ({ request }) => {
        const res = await fetch(new URL("/studio/index.html", request.url));
        return new Response(await res.text(), {
          status: res.ok ? 200 : 502,
          headers: { "Content-Type": "text/html; charset=utf-8", "X-Robots-Tag": "noindex, nofollow", "Cache-Control": "no-cache" },
        });
      },
    },
  },
});
