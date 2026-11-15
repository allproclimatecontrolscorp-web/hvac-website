
import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl =
    "https://www.allproclimatecontrolscorporation.com";

  const routes = [
    "",
    "/services",
    "/services/air-conditioning",
    "/services/heating",
    "/services/heat-pumps",
    "/services/boilers",
    "/services/mini-splits",
    "/services/hvac-repair",
    "/services/maintenance",
    "/services/indoor-air-quality",
    "/services/refrigeration",
    "/services/commercial-hvac",
    "/services/emergency",
    "/financing",
    "/estimate",
  ];

  return routes.map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: new Date(),
    changeFrequency: "monthly",
    priority: route === "" ? 1 : 0.7,
  }));
}
