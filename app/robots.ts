import type { MetadataRoute } from "next";
import { publicSiteUrl } from "@/lib/seo";

export default function robots(): MetadataRoute.Robots {
  return {
    // Let crawlers fetch the page and see its noindex directive on the preview.
    rules: { userAgent: "*", allow: "/" },
    sitemap: publicSiteUrl ? new URL("/sitemap.xml", publicSiteUrl).href : undefined,
  };
}
