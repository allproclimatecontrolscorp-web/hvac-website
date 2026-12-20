import type { MetadataRoute } from "next";
import { locations } from "./locations/data";
import { projects } from "./projects/data";

const baseUrl = "https://www.allproclimatecontrolscorporation.com";
const pages = [
  "/", "/estimate", "/owner", "/services", "/locations", "/projects",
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
  return [
    ...pages.map((path) => ({ url: `${baseUrl}${path}` })),
    ...locations.map(({ slug }) => ({ url: `${baseUrl}/locations/${slug}` })),
    ...projects.map(({ slug }) => ({ url: `${baseUrl}/projects/${slug}` })),
  ];
}
