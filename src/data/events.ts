import type { Item } from "./types";

// Big golf events worth travelling to. Dates checked against official sites
// and news reports in December 2026: always confirm before booking.
export type GolfEvent = {
  slug: string;
  name: string;
  short: string; // menu label
  flag: string;
  venue: string;
  town: string;
  country: string;
  dates: string; // playing days
  week: string; // full week incl. practice days
  intro: string;
  tickets: string[];
  officialUrl: string;
  airport: string; // with (IATA) for flight links
  gettingThere: string[];
  stay: Item[];
  playNearby: { slug?: string; name: string; why: string }[];
  tips: string[];
  sources: { label: string; url: string }[];
  timeZone: string;
};

export const events: GolfEvent[] = [
  {
    slug: "ryder-cup-2027",
    name: "Ryder Cup 2027",
    short: "Ryder Cup 2027",
    flag: "ie",
    venue: "Adare Manor",
    town: "Adare, County Limerick",
    country: "Ireland",
    dates: "Friday 17 – Sunday 19 September 2027 (match days)",
    week: "13–19 September 2027, with practice days from Monday",
    intro:
      "Europe against the USA at Adare Manor, in the centenary year of the Ryder Cup. The first Ryder Cup in Ireland since the K Club in 2006, with Limerick and Shannon the nearest bases.",
    tickets: [
      "General admission sold out after the 2026 ballot (more than 12 times oversubscribed). Match-day tickets were €499 and week-long passes €1,999.",
      "Official Premium Experiences (hospitality) were still on sale at the time of writing: check rydercup.com.",
      "Only buy from official channels. Unofficial resale tickets may be cancelled.",
    ],
    officialUrl: "https://www.rydercup.com",
    airport: "Shannon Airport (SNN), about 35 minutes",
    gettingThere: [
      "Shannon (SNN) is closest; Cork (ORK) and Kerry (KIR) are 1–1.5 hours; Dublin (DUB) about 2 h 15 min.",
      "Expect official park-and-ride and shuttle services: the transport plan will be on rydercup.com closer to the event.",
      "Adare village itself is tiny: plan to stay elsewhere and travel in.",
    ],
    stay: [
      { name: "Limerick city", why: "The biggest choice of hotels, about 20–25 minutes by car." },
      { name: "Ennis & Shannon area", why: "Near the airport, about 45 minutes." },
      { name: "Killarney", why: "Tourist town with many hotels, about 1 h 15 min." },
      { name: "Cork", why: "Big city about 1 h 30 min away, with Cork airport." },
    ],
    playNearby: [
      { slug: "adare-manor", name: "Adare Manor", why: "The Ryder Cup course (resort guests first)." },
      { slug: "ballybunion", name: "Ballybunion Old Course", why: "Classic links about 1 h 15 min west." },
      { name: "Lahinch", why: "The 'St Andrews of Ireland', about 1 h 15 min north." },
    ],
    tips: [
      "Book rooms now: everything within an hour of Adare will be full.",
      "September in Ireland means rain jackets and layers.",
      "Northern Ireland and the Republic use different currencies; the event is in the Republic (euro).",
    ],
    sources: [
      { label: "Ryder Cup: tickets sold out", url: "https://www.rydercup.com/news-media/general-admission-tickets-sold-out-for-the-2027-ryder-cup" },
      { label: "Ryder Cup 2027 FAQs", url: "https://www.rydercup.com/2027-faqs" },
    ],
    timeZone: "Irish time (IST, UTC+1 in September)",
  },
  {
    slug: "masters-2027",
    name: "The Masters 2027",
    short: "The Masters",
    flag: "us",
    venue: "Augusta National Golf Club",
    town: "Augusta, Georgia",
    country: "USA",
    dates: "Thursday 8 – Sunday 11 April 2027",
    week: "5–11 April 2027 (practice rounds Monday–Wednesday, Par-3 Contest on Wednesday)",
    intro:
      "The first major of the year and the only one played at the same course every year. Augusta National is private: you cannot play it, but you can walk it as a spectator ('patron').",
    tickets: [
      "Tickets ('badges') are sold through an annual application on masters.com, usually open in the summer of the year before. Places are drawn at random.",
      "Official hospitality is available through Augusta National's own programme.",
      "Resale is common but risky: Augusta can cancel badges sold on.",
    ],
    officialUrl: "https://www.masters.com",
    airport: "Augusta Regional (AGS), about 20 minutes",
    gettingThere: [
      "Most international visitors fly into Atlanta (ATL), about 2 h 30 min by car.",
      "Columbia, South Carolina (CAE) is about 1 h 15 min; Charlotte (CLT) about 2 h 45 min.",
      "Free official parking near the course on Washington Road.",
    ],
    stay: [
      { name: "Augusta", why: "Hotels near the course triple their prices in Masters week: book very early." },
      { name: "Aiken, South Carolina", why: "Pretty horse-country town, about 40 minutes." },
      { name: "Home rentals", why: "Many locals rent out their homes for Masters week." },
      { name: "Columbia or Atlanta", why: "Cheaper rooms, but a long daily drive." },
    ],
    playNearby: [
      { name: "Aiken and Augusta public courses", why: "Local public and resort courses take Masters-week golfers." },
      { slug: "kiawah-ocean-course", name: "Kiawah Island Ocean Course", why: "About 3 hours away: add a few days on the coast." },
    ],
    tips: [
      "No mobile phones are allowed on the grounds: leave yours in the car or hotel.",
      "Food and drink inside are famously cheap (the pimento cheese sandwich).",
      "Early April can be warm by day and cool in the morning.",
    ],
    sources: [{ label: "PGA TOUR: Masters 2027", url: "https://www.pgatour.com/tournaments/2027/masters-tournament/R2027014/overview" }],
    timeZone: "US Eastern time",
  },
  {
    slug: "pga-championship-2027",
    name: "PGA Championship 2027",
    short: "PGA Championship",
    flag: "us",
    venue: "Fields Ranch East, PGA Frisco",
    town: "Frisco, Texas",
    country: "USA",
    dates: "Thursday 20 – Sunday 23 May 2027",
    week: "17–23 May 2027",
    intro:
      "The 109th PGA Championship is the first at PGA Frisco, the new home of the PGA of America just north of Dallas. A Gil Hanse design, with a big resort hotel on site.",
    tickets: [
      "Tickets are sold through pgachampionship.com; registration opened in 2026.",
      "Hospitality packages are sold by the PGA of America.",
    ],
    officialUrl: "https://www.pgachampionship.com",
    airport: "Dallas Fort Worth International (DFW), about 35 minutes",
    gettingThere: [
      "Dallas Love Field (DAL) is about 35 minutes.",
      "Frisco is spread out: expect official parking and shuttles rather than public transport.",
    ],
    stay: [
      { name: "Omni PGA Frisco Resort", why: "On site, but expect to need event packages." },
      { name: "Frisco & Plano", why: "Many chain hotels within 20 minutes." },
      { name: "Dallas (Uptown)", why: "City nightlife, about 35–45 minutes." },
    ],
    playNearby: [
      { name: "Fields Ranch West, PGA Frisco", why: "The resort's second course: check availability around the event." },
    ],
    tips: ["Late May in Texas is hot: sunscreen, a hat and water.", "Thunderstorms can delay play."],
    sources: [{ label: "PGA Media Center: 2027 PGA Championship", url: "https://www.pgamediacenter.com/events/2027-pga-championship" }],
    timeZone: "US Central time",
  },
  {
    slug: "us-open-2027",
    name: "US Open 2027",
    short: "US Open",
    flag: "us",
    venue: "Pebble Beach Golf Links",
    town: "Pebble Beach, California",
    country: "USA",
    dates: "Thursday 17 – Sunday 20 June 2027",
    week: "14–20 June 2027",
    intro:
      "The seventh US Open at Pebble Beach, on the cliffs of Carmel Bay. One of the most scenic majors to watch, and you can play the course yourself before or after.",
    tickets: ["Tickets are sold by the USGA through usopen.com.", "Official hospitality packages are sold by the USGA."],
    officialUrl: "https://www.usopen.com",
    airport: "Monterey Regional (MRY), about 20 minutes",
    gettingThere: [
      "San Jose (SJC) is about 1 h 30 min and San Francisco (SFO) about 2 hours.",
      "Expect official park-and-ride shuttles: roads on the Monterey Peninsula are narrow.",
    ],
    stay: [
      { name: "Monterey & Pacific Grove", why: "Closest choice of hotels, 15 minutes." },
      { name: "Carmel-by-the-Sea", why: "Charming but small and pricey." },
      { name: "Salinas & Marina", why: "Better value, 25–30 minutes." },
      { name: "San Jose", why: "Big city, but a long daily drive." },
    ],
    playNearby: [
      { slug: "pebble-beach", name: "Pebble Beach Golf Links", why: "Closed around the event: play it later in the year." },
      { name: "Spyglass Hill & Spanish Bay", why: "Pebble Beach Resorts' other courses." },
    ],
    tips: ["June mornings on the coast can be foggy and cool: bring layers."],
    sources: [{ label: "USGA: 2027 US Open tickets", url: "https://www.usopen.com/2027/tickets.html" }],
    timeZone: "US Pacific time",
  },
  {
    slug: "the-open-2027",
    name: "The Open 2027",
    short: "The Open",
    flag: "gb-sct",
    venue: "The Old Course, St Andrews",
    town: "St Andrews, Fife",
    country: "Scotland",
    dates: "Thursday 15 – Sunday 18 July 2027",
    week: "11–18 July 2027",
    intro:
      "The 155th Open returns to the Home of Golf: the 31st Open on the Old Course. The town is small and the crowds are huge, so plan early.",
    tickets: [
      "Tickets are sold by The R&A through theopen.com (a registration or ballot system is used for big years).",
      "Official hospitality packages are sold through theopen.com.",
    ],
    officialUrl: "https://www.theopen.com",
    airport: "Edinburgh Airport (EDI), about 1 h 15 min",
    gettingThere: [
      "Trains from Edinburgh to Leuchars (about 1 hour), then shuttle buses during The Open.",
      "Dundee is 25 minutes; Aberdeen (ABZ) and Glasgow (GLA) airports are about 2 hours.",
    ],
    stay: [
      { name: "St Andrews", why: "Walk to the course, but rooms sell out and prices soar." },
      { name: "University of St Andrews rooms", why: "The university rents student rooms for Open week." },
      { name: "Dundee", why: "City 25 minutes away with good trains and buses." },
      { name: "Edinburgh", why: "Huge choice; about 1 h 30 min each way by train and shuttle." },
    ],
    playNearby: [
      { slug: "old-course-st-andrews", name: "The Old Course", why: "Closed around The Open: play it another week." },
      { slug: "carnoustie", name: "Carnoustie", why: "Open rota links 40 minutes north." },
      { name: "Kingsbarns", why: "Cliff-top links 15 minutes south." },
    ],
    tips: ["Scottish summer weather changes fast: waterproofs and layers.", "Long daylight: play until 9pm or later."],
    sources: [
      { label: "The Open: St Andrews 2027", url: "https://www.theopen.com/latest/st-andrews-host-in-2027" },
      { label: "The R&A announcement", url: "https://www.randa.org/articles/the-open-returns-to-the-home-of-golf-in-2027" },
    ],
    timeZone: "UK time (BST, UTC+1)",
  },
];

export function getEvent(slug: string) {
  return events.find((e) => e.slug === slug);
}
