import { regions } from "@/data/regions";
import { coursesIn } from "@/data/courses";
import { events } from "@/data/events";

// The main menu. An item without href shows as "Soon" (not a link).
export type MenuItem = { label: string; href?: string; note?: string; flags?: string[] };
export type MenuSection = { label: string; href?: string; items?: MenuItem[] };

export const menu: MenuSection[] = [
  {
    label: "Destinations",
    items: [
      { label: "All destinations", href: "/destinations/", note: "Every region and course" },
      ...regions.map((r) => ({
        label: r.name,
        flags: r.flags,
        href: `/destinations/${r.slug}/`,
        note: coursesIn(r.slug).map((c) => c.name.replace(/ (Golf Links|Golf Club|Country Club|Championship Course|Championship Links|Dunluce Links|Stadium Course|Old Course|North Course|South Course|Jack Nicklaus Signature Golf Course)$/, "").replace(/^Real Club /, "")).map((n) => (n === "The" ? "Old Course" : n)).slice(0, 3).join(" · "),
      })),
    ],
  },
  {
    label: "Events",
    items: [
      { label: "All events", href: "/events/", note: "Ryder Cup 2027 and the majors" },
      ...events.map((e) => ({ label: e.short, flags: [e.flag], href: `/events/${e.slug}/`, note: `${e.venue} · ${e.dates.replace(/^\w+ /, "").replace(/\(.*\)/, "")}` })),
    ],
  },
  { label: "About", href: "/about/" },
];
