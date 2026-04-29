import type { APIRoute } from "astro";
import { siteSettings } from "@/data/site";

export const GET: APIRoute = () =>
  new Response(
    `User-agent: *
Allow: /
Disallow: /admin
Disallow: /api

Sitemap: ${siteSettings.productionUrl}/sitemap-index.xml
`,
    { headers: { "Content-Type": "text/plain" } },
  );
