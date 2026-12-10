import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { approvedMedicines } from "@/data/medicines";
import { courses } from "@/data/courses";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = siteConfig.domain;

  const staticRoutes = [
    "",
    "/about",
    "/medicines",
    "/courses",
    "/siddha-alchemy",
    "/yoga-spirituality",
    "/academy",
    "/contact",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: route === "" ? 1.0 : 0.8,
  }));

  const medicineRoutes = approvedMedicines.map((med) => ({
    url: `${baseUrl}/medicines/${med.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  const courseRoutes = courses.map((course) => ({
    url: `${baseUrl}/courses/${course.slug}`,
    lastModified: new Date(),
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [...staticRoutes, ...medicineRoutes, ...courseRoutes];
}

