// Shared types for the golf guide.

export type Photo = {
  src: string;
  alt: string;
  credit: string;
  sourceUrl?: string;
  license?: { name: string; url: string };
  modified?: string;
  position?: string; // CSS background-position, e.g. "center 75%"
};

export type Item = { name: string; why: string };

// How easy it is for a visitor to get a tee time.
export type Access = "Public" | "Visitors welcome" | "Set visitor days" | "Resort guests first" | "Private (limited)";

export type Course = {
  slug: string;
  name: string; // course name as golfers know it
  club?: string; // club or resort, if different
  region: string; // region slug
  country: string; // e.g. "Scotland", "Northern Ireland (UK)"
  flag: string; // flag-icons code, e.g. "gb-sct"
  town: string; // nearest town
  intro: string;
  facts: string[]; // design, year, championships: short lines
  access: Access;
  visitors: string; // who can play, and how
  booking: string[]; // how to get a tee time
  greenFee: string; // rough band in local currency, always "check before you go"
  airport: string; // main airport with (IATA) code and drive time
  gettingThere: string[];
  stay: Item[];
  eat: Item[];
  sights: Item[];
  dayTrips: Item[];
  bestTime: string;
  goodToKnow?: string[];
  officialUrl: string;
  timeZone: string; // e.g. "UK time (GMT / BST)"
  lat: number;
  lng: number;
  photo?: Photo;
  verified: boolean; // details checked against the official course site
};

export type Region = {
  slug: string;
  name: string;
  flags: string[]; // flag-icons codes
  intro: string;
  bestTime: string;
  money: string;
  gettingAround: string;
  tips: string[];
  photo?: Photo;
};
