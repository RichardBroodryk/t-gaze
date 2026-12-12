import type { Photo } from "./types";

// Hero photos. Wikimedia Commons photos (CC BY / CC BY-SA / CC0 / public domain)
// show author, licence link and changes, as the licences require.
// Photos without a sourceUrl/license were supplied to the site by its owner.
const supplied = "Photo supplied to T-GAZE";

export const coursePhotos: Record<string, Photo> = {
  "monte-rei": {
    src: "/photos/monte-rei.webp",
    alt: "Aerial view of Monte Rei with a lake, the clubhouse and the eastern Algarve hills",
    credit: supplied,
  },
  "tpc-sawgrass": {
    src: "/photos/tpc-sawgrass.webp",
    alt: "The TPC Sawgrass clubhouse above the 18th hole during THE PLAYERS Championship",
    credit: supplied,
    position: "center 30%",
  },
  fancourt: {
    src: "/photos/fancourt.webp",
    alt: "Fancourt clubhouse, a green by the water and the Outeniqua Mountains",
    credit: supplied,
    position: "center 60%",
  },
  "old-course-st-andrews": {
    src: "/photos/old-course-st-andrews.webp",
    alt: "The Swilcan Bridge and the R&A clubhouse on the Old Course, St Andrews",
    credit: "Photo: Optograph / Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/w/index.php?curid=21067710",
    license: { name: "CC BY-SA 3.0", url: "https://creativecommons.org/licenses/by-sa/3.0/" },
    modified: "resized",
  },
  "carnoustie": {
    src: "/photos/carnoustie.webp",
    alt: "The Barry Burn crossing Carnoustie's Championship Course",
    credit: "Photo: JThomas / Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/w/index.php?curid=122149423",
    license: { name: "CC BY-SA 2.0", url: "https://creativecommons.org/licenses/by-sa/2.0/" },
    modified: "resized",
  },
  "royal-troon": {
    src: "/photos/royal-troon.webp",
    alt: "Fairways of Royal Troon on the Ayrshire coast",
    credit: "Photo: Billy McCrorie / Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/w/index.php?curid=123240147",
    license: { name: "CC BY-SA 2.0", url: "https://creativecommons.org/licenses/by-sa/2.0/" },
    modified: "resized",
  },
  "royal-dornoch": {
    src: "/photos/royal-dornoch.webp",
    alt: "Golfers on a fairway at Royal Dornoch with yellow gorse",
    credit: "Photo: Julian Paren / Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/w/index.php?curid=157503098",
    license: { name: "CC BY-SA 2.0", url: "https://creativecommons.org/licenses/by-sa/2.0/" },
    modified: "resized",
  },
  "royal-portrush": {
    src: "/photos/royal-portrush.webp",
    alt: "The 5th hole at Royal Portrush above White Rocks beach",
    credit: "Photo: Average Golfer / Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/w/index.php?curid=80598177",
    license: { name: "CC BY 3.0", url: "https://creativecommons.org/licenses/by/3.0/" },
    modified: "resized",
  },
  "ballybunion": {
    src: "/photos/ballybunion.webp",
    alt: "Dunes and the beach beside Ballybunion's Old Course",
    credit: "Photo: Bernard Gagnon / Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/w/index.php?curid=49759047",
    license: { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
    modified: "resized",
  },
  "adare-manor": {
    src: "/photos/adare-manor.webp",
    alt: "Adare Manor house seen from the golf course",
    credit: "Photo: SullyShave / Wikimedia Commons",
    sourceUrl: "https://commons.wikimedia.org/w/index.php?curid=130829528",
    license: { name: "CC BY-SA 4.0", url: "https://creativecommons.org/licenses/by-sa/4.0/" },
    modified: "resized",
  },
  "pearl-valley": {
    src: "/photos/pearl-valley.webp",
    alt: "Pearl Valley's fairways and lake with the Drakenstein mountains behind",
    credit: supplied,
  },
  "gary-player-country-club": {
    src: "/photos/gary-player-country-club.webp",
    alt: "A green by the water at Sun City, with the Cascades hotel and the bushveld hills behind",
    credit: supplied,
    position: "center 45%",
  },
  barnbougle: {
    src: "/photos/barnbougle.webp",
    alt: "Aerial view of a Barnbougle fairway, the lodge and Bass Strait",
    credit: supplied,
    position: "center 35%",
  },
  "kauri-cliffs": {
    src: "/photos/kauri-cliffs.webp",
    alt: "A golfer putting below the lodge at Kauri Cliffs",
    credit: supplied,
    position: "center 40%",
  },
  "emirates-golf-club": {
    src: "/photos/emirates-golf-club.webp",
    alt: "The tent-shaped Majlis clubhouse at Emirates Golf Club with the Dubai Marina towers behind",
    credit: supplied,
    position: "center 60%",
  },
  "celtic-manor": {
    src: "/photos/celtic-manor.webp",
    alt: "Golfers on a green at Celtic Manor, with the resort hotel and the Severn estuary behind",
    credit: supplied,
    position: "center 40%",
  },
  "heritage-golf-club": {
    src: "/photos/heritage-golf-club.webp",
    alt: "Aerial view of Heritage Golf Club's lakes and fairways by the lagoon at Bel Ombre",
    credit: supplied,
    position: "center 60%",
  },
  "royal-county-down": {
    src: "/photos/royal-county-down.webp",
    alt: "Royal County Down's dunes and greens with the Slieve Donard Hotel and the Mountains of Mourne behind",
    credit: supplied,
    position: "center 40%",
  },
  "black-mountain-hua-hin": {
    src: "/photos/black-mountain-hua-hin.webp",
    alt: "Bunkered fairway and lake at Black Mountain, Hua Hin, with the clubhouse and hills behind",
    credit: supplied,
  },
  "royal-birkdale": {
    src: "/photos/royal-birkdale.webp",
    alt: "Royal Birkdale's art-deco clubhouse above the dunes at sunset",
    credit: supplied,
  },
  "royal-st-georges": {
    src: "/photos/royal-st-georges.webp",
    alt: "Thatched shelters beside a tee at Royal St George's at dawn",
    credit: supplied,
    position: "center 45%",
  },
  "quinta-do-lago-south": {
    src: "/photos/quinta-do-lago-south.webp",
    alt: "A Quinta do Lago fairway lined with umbrella pines, the lake and the Ria Formosa behind",
    credit: supplied,
    position: "center 55%",
  },
  "pga-catalunya": {
    src: "/photos/pga-catalunya.webp",
    alt: "Aerial view of a PGA Catalunya green beside a lake, with pine-lined fairways",
    credit: supplied,
    position: "center 55%",
  },
  "pebble-beach": {
    src: "/photos/pebble-beach.webp",
    alt: "The 18th hole at Pebble Beach curving along Carmel Bay, with The Lodge behind",
    credit: supplied,
  },
  "pinehurst-no-2": {
    src: "/photos/pinehurst-no-2.webp",
    alt: "Aerial view of pine-lined fairways and sandy waste areas at Pinehurst",
    credit: supplied,
  },
  "bandon-dunes": {
    src: "/photos/bandon-dunes.webp",
    alt: "Aerial view of Bandon Dunes fairways above the Pacific beach",
    credit: supplied,
  },
  "kiawah-ocean-course": {
    src: "/photos/kiawah-ocean-course.webp",
    alt: "Aerial view of the Ocean Course clubhouse and holes along the Atlantic dunes at Kiawah Island",
    credit: supplied,
    position: "center 40%",
  },
  "pinnacle-point": {
    src: "/photos/pinnacle-point.webp",
    alt: "Aerial view of Pinnacle Point's clubhouse and greens on the cliffs above the Indian Ocean",
    credit: supplied,
  },
  "leopard-creek": {
    src: "/photos/leopard-creek.webp",
    alt: "Waterbuck on a Leopard Creek fairway in front of the thatched clubhouse",
    credit: supplied,
    position: "center 40%",
  },
  "cape-kidnappers": {
    src: "/photos/cape-kidnappers.webp",
    alt: "Cape Kidnappers fairways on cliff-top ridges above the Pacific at sunset",
    credit: supplied,
  },
  "laguna-lang-co": {
    src: "/photos/laguna-lang-co.webp",
    alt: "A Laguna Lăng Cô hole between sandy waste areas, the bay and the jungle-covered hills",
    credit: supplied,
  },
  "yas-links": {
    src: "/photos/yas-links.webp",
    alt: "Golfers on Yas Links by the water, with Abu Dhabi's round Aldar headquarters behind",
    credit: supplied,
    position: "center 55%",
  },
  "valderrama": {
    src: "/photos/valderrama.webp",
    alt: "Aerial view of Real Club Valderrama at sunset, with cork oaks, a lake and the clubhouse",
    credit: supplied,
  },
  "ile-aux-cerfs": {
    src: "/photos/ile-aux-cerfs.webp",
    alt: "Aerial view of a green on Île aux Cerfs, between thick tropical trees and the turquoise lagoon",
    credit: supplied,
    position: "center 40%",
  },
};
