// Sitemap generation.

import type { MetadataRoute } from "next";
import { focusAreas } from "@/content/focusAreas";
import { site, DONATE_ENABLED, VOLUNTEER_ENABLED } from "@/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = site.url;
  const now = new Date();
  const routes = [
    "",
    "/about",
    "/what-we-do",
    "/where-we-work",
    "/donate",
    "/get-involved",
    "/get-involved/corporate",
    "/get-involved/volunteer",
    "/contact",
    "/transparency",
    "/media",
    "/blog",
    "/privacy",
    "/terms",
    "/refund-policy",
    "/grievance-redressal",
    "/cookie-policy",
    "/child-protection-policy",
  ];
  const focus = focusAreas.map((f) => `/what-we-do/${f.slug}`);
  return [...routes, ...focus]
    .filter((path) => DONATE_ENABLED || path !== "/donate")
    .filter((path) => VOLUNTEER_ENABLED || path !== "/get-involved/volunteer")
    .map((path) => ({
    url: `${base}${path}`,
    lastModified: now,
    changeFrequency: "weekly",
    priority: path === "" ? 1 : 0.7,
  }));
}
