
import type { MetadataRoute } from "next";
import { locations } from "./locations/data";

const baseUrl =
  "https://www.allproclimatecontrolscorporation.com";

const pages = [
  "",
  "/financing",
  "/estimate",
  "/services/air-conditioning",
  "/services/boilers",
  "/services/commercial-hvac",
  "/services/emergency",
  "/services/heat-pumps",
  "/services/heating",
  "/services/hvac-repair",
  "/services/indoor-air-quality",
  "/services/maintenance",
  "/services/mini-splits",
  "/services/refrigeration",
  "/services/water-heaters",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const lastModified = new Date();

  const mainPages = pages.map((page) => ({
    url: `${baseUrl}${page}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: page === "" ? 1 : 0.8,
  }));

  const locationPages = locations.map((location) => ({
    url: `${baseUrl}/locations/${location.slug}`,
    lastModified,
    changeFrequency: "monthly" as const,
    priority: 0.7,
  }));

  return [
    ...mainPages,
    {
      url: `${baseUrl}/locations`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    ...locationPages,
  ];
}
