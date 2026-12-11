import { coursesEurope } from "./coursesEurope";
import { coursesWorld } from "./coursesWorld";
import { coursePhotos } from "./photos";
import { regions } from "./regions";

// Every course with a guide page, with its hero photo attached (if any).
export const courses = [...coursesEurope, ...coursesWorld].map((c) => ({ ...c, photo: c.photo ?? coursePhotos[c.slug] }));

export function getCourse(slug: string) {
  return courses.find((c) => c.slug === slug);
}

export function coursesIn(regionSlug: string) {
  return courses.filter((c) => c.region === regionSlug);
}

export function regionOf(slug: string) {
  return regions.find((r) => r.slug === slug)!;
}
