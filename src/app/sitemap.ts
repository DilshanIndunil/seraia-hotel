import type { MetadataRoute } from "next";
import { ROOMS } from "@/data/rooms";
import { EXPERIENCES } from "@/data/experiences";
import { OFFERS } from "@/data/offers";
import { JOURNAL_ARTICLES } from "@/data/journal";

const BASE = "https://seraia-hotel.vercel.app";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes = [
    "",
    "/rooms",
    "/dining",
    "/wellness",
    "/experiences",
    "/offers",
    "/gallery",
    "/about",
    "/location",
    "/journal",
    "/book",
    "/contact",
    "/gatherings",
    "/privacy",
    "/terms",
    "/style-guide",
  ];

  const allUrls = [
    ...staticRoutes,
    ...ROOMS.map((r) => `/rooms/${r.slug}`),
    ...EXPERIENCES.map((e) => `/experiences/${e.slug}`),
    ...OFFERS.map((o) => `/offers/${o.slug}`),
    ...JOURNAL_ARTICLES.map((j) => `/journal/${j.slug}`),
  ];

  return allUrls.map((path) => ({
    url: `${BASE}${path}`,
    lastModified: new Date("2026-12-09"),
    changeFrequency: path === "" ? "weekly" : "monthly",
    priority: path === "" ? 1 : 0.8,
  }));
}
