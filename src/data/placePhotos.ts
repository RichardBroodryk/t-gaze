// Small photos for the See & do, Day trips and Eat & drink cards.
// Wikimedia Commons only (CC BY, CC BY-SA, CC0 or public domain); cropped and resized.
// Photos without a sourceUrl/license were supplied by the site owner.
export type PlacePhoto = { src: string; credit: string; sourceUrl?: string; license?: { name: string; url: string } };

const placePhotos: Record<string, PlacePhoto> = {};

export function placePhoto(courseSlug: string, name: string) {
  return placePhotos[`${courseSlug}|${name}`];
}
