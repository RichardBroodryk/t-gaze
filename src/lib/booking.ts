// =====================================================
// BOOKING / AFFILIATE LINKS
//
// Every outbound booking link is built here, so adding a
// partner ID below turns every link on the site into a paying link.
// =====================================================

export const affiliateIds = {
  bookingAid: "", // Booking.com: not approved yet (hotel links are converted by Stay22 instead)
  getYourGuidePartnerId: "4TZE0AU", // GetYourGuide partner_id (shared by all the sites)
  awinPublisherId: "3183487", // Awin publisher ID (The Rugby Anthem Zone (Pty) Ltd)
};

function withParam(url: string, key: string, value: string) {
  if (!value) return url;
  const u = new URL(url);
  u.searchParams.set(key, value);
  return u.toString();
}

export function hotelsLink(place: string) {
  const url = `https://www.booking.com/searchresults.html?ss=${encodeURIComponent(place)}`;
  return withParam(url, "aid", affiliateIds.bookingAid);
}

export function toursLink(place: string) {
  const url = `https://www.getyourguide.com/s/?q=${encodeURIComponent(place)}`;
  return withParam(url, "partner_id", affiliateIds.getYourGuidePartnerId);
}

// Awin deep link to any page of an approved advertiser (e.g. Golfbreaks once approved).
export function awinLink(advertiserId: string, destination: string) {
  return `https://www.awin1.com/cread.php?awinmid=${advertiserId}&awinaffid=${affiliateIds.awinPublisherId}&ued=${encodeURIComponent(destination)}`;
}

// Travelpayouts partner short links.
// TODO: replace with the golf site's own short links once it is its own
// Travelpayouts project (these are the T-RAZ ones, marker 611836).
export const partnerLinks = {
  esimAiralo: "https://airalo.tpx.lu/dYmAmVqK",
  esimYesim: "https://yesim.tpx.lu/nasOmG5c",
  esimSaily: "https://saily.tpx.lu/87sNoMgE",
  toursKlook: "https://klook.tpx.lu/UconrX41",
  flightsKiwi: "https://kiwi.tpx.lu/xX2gVTpj",
  carHireQeeq: "https://qeeq.tpx.lu/4OHzNA0X",
  transfersWelcomePickups: "https://tpx.lu/9DhrSiyn",
  transfersKiwitaxi: "https://kiwitaxi.tpx.lu/foEv2sw8",
  cityPassGoCity: "https://gocity.tpx.lu/RMB4VC7F",
  transfersKlook: "https://klook.tpx.lu/ogi3KvD7",
};

// Kiwi.com deep link to the airport named in an "airport" text such as
// "Edinburgh Airport (EDI), about 1 h 15 min". No departure airport is set,
// because golfers fly in from all over the world: Kiwi.com fills in the
// visitor's nearest airport. Falls back to the plain Kiwi.com link.
// TODO: swap kiwiAffil for the golf site's own Kiwi deep link from Travelpayouts.
const kiwiAffil = "affilid=travelpayoutsdeeplink_www.t-raz.co.za_ff3a9cfe222d4ce28e5efaa91-817130&sub1=ff3a9cfe222d4ce28e5efaa91-817130";
export function flightsTo(airport?: string) {
  const code = airport?.match(/\(([A-Z]{3})\)/)?.[1];
  if (!code) return partnerLinks.flightsKiwi;
  return `https://www.kiwi.com/deep?${kiwiAffil}&lang=en&to=${code}`;
}

export function mapsLink(place: string) {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(place)}`;
}
