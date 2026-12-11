import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { courses } from "@/data/courses";
import { regions } from "@/data/regions";
import { events } from "@/data/events";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = [
    "/",
    "/destinations/",
    ...regions.map((r) => `/destinations/${r.slug}/`),
    ...courses.map((c) => `/courses/${c.slug}/`),
    "/events/",
    ...events.map((e) => `/events/${e.slug}/`),
    "/about/",
  ];
  return paths.map((p) => ({ url: `${site.url}${p}` }));
}
