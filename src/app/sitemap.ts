import type { MetadataRoute } from "next";
import { COMPANY } from "@/config/company";
import { BUSINESS_DIVISIONS } from "@/config/businesses";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/about",
    "/dr-chaan-wickramasinghe",
    "/dr-chaan-wickramasinghe/about",
    "/dr-chaan-wickramasinghe/services",
    "/dr-chaan-wickramasinghe/consultations",
    "/dr-chaan-wickramasinghe/contact",
    "/global-presence",
    "/businesses",
    "/contact",
    "/privacy-policy",
    "/terms-and-conditions",
  ];

  const divisionRoutes = BUSINESS_DIVISIONS.flatMap((b) => [
    b.internalPath,
    `${b.internalPath}/about`,
    `${b.internalPath}/services`,
    `${b.internalPath}/gallery`,
    `${b.internalPath}/contact`,
  ]);

  return [...staticRoutes, ...divisionRoutes].map((route) => ({
    url: `${COMPANY.domain}${route}`,
    lastModified: new Date(),
    images: route === "" ? [`${COMPANY.domain}/images/hero-desktop.webp`] : undefined,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/businesses") ? 0.9 : 0.7,
  }));
}
