import { pages, siteSettings } from "@/data/site";

export async function getMigratedPage(slug: string) {
  const apiUrl = import.meta.env.PAYLOAD_API_URL;
  if (apiUrl) {
    try {
      const url = new URL("/api/pages", apiUrl);
      url.searchParams.set("where[slug][equals]", slug);
      url.searchParams.set("depth", "2");
      const response = await fetch(url);
      if (response.ok) {
        const json = await response.json();
        const doc = json?.docs?.[0];
        if (doc) return doc;
      }
    } catch {
      // Build-time fallback keeps local development usable before CMS is running.
    }
  }

  return pages.find((page) => page.slug === slug);
}

export async function getGlobalSettings() {
  const apiUrl = import.meta.env.PAYLOAD_API_URL;
  if (apiUrl) {
    try {
      const response = await fetch(new URL("/api/globals/site-settings", apiUrl));
      if (response.ok) return await response.json();
    } catch {
      // See fallback note above.
    }
  }

  return siteSettings;
}
