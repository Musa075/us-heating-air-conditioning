import { MetadataRoute } from "next";
import { siteData } from "@/lib/siteData";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
    },
    sitemap: `${siteData.website}/sitemap.xml`,
  };
}
