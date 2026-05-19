import { MetadataRoute } from "next";
import { siteData } from "@/lib/siteData";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteData.website;

  // Main pages
  const mainPages = [
    "",
    "/about",
    "/contact",
    "/financing",
    "/maintenance",
    "/reviews",
    "/services",
    "/service-areas",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  // Service pages
  const servicePages = siteData.services.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  // Service Area pages
  const serviceAreaPages = siteData.serviceAreas.map((area) => {
    const slug = area.toLowerCase().replace(/ /g, "-");
    return {
      url: `${baseUrl}/service-areas/${slug}`,
      lastModified: new Date(),
      changeFrequency: "monthly" as const,
      priority: 0.6,
    };
  });

  return [...mainPages, ...servicePages, ...serviceAreaPages];
}
