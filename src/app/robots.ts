import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// Screens that only make sense with a child's profile are marked noindex in
// their layouts. They stay crawlable here so search engines can see that.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
