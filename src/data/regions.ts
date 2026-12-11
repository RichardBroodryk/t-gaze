import type { Region } from "./types";

// Destination regions, in menu order.
export const regions: Region[] = [
  {
    slug: "scotland",
    name: "Scotland",
    flags: ["gb-sct"],
    intro:
      "The home of golf. St Andrews, the Open rota links and the wild Highland courses make Scotland the first trip on most golfers' list. Links golf is about wind, firm ground and the bounce of the ball: bring a low shot and a waterproof.",
    bestTime: "May to September for long days (light until 10pm in June). April and October are cheaper and quieter, but colder and windier.",
    money: "Pound sterling (£). Cards are accepted almost everywhere.",
    gettingAround:
      "Fly into Edinburgh or Glasgow. A hire car is the easiest way to link courses; trains reach St Andrews (via Leuchars), Carnoustie and Troon. Drive on the left.",
    tips: [
      "Most championship links ask for a handicap certificate: carry your official handicap record.",
      "Book the famous courses 6–12 months ahead for summer.",
      "Caddies are worth it on your first round on a links.",
    ],
  },
  {
    slug: "ireland",
    name: "Ireland",
    flags: ["ie", "gb"],
    intro:
      "Huge dunes, empty beaches and some of the warmest welcomes in golf. The island is played as one golf country: the Republic of Ireland and Northern Ireland (UK) together. In September 2027 the Ryder Cup comes to Adare Manor.",
    bestTime: "May to September. Spring and autumn are quieter and cheaper; winter can close some links days to visitors.",
    money: "Euro (€) in the Republic; pound sterling (£) in Northern Ireland.",
    gettingAround:
      "Shannon and Dublin suit the west and south-west; Belfast and Dublin for the north. A hire car is close to essential. Road distances look short but country roads are slow.",
    tips: [
      "Northern Ireland is in the UK: check the UK's ETA travel permit rules if you need one.",
      "Combine Ballybunion, Lahinch and Adare from Shannon, or Portrush and Royal County Down from Belfast.",
    ],
  },
  {
    slug: "england-wales",
    name: "England & Wales",
    flags: ["gb-eng", "gb-wls"],
    intro:
      "Open Championship links on the Lancashire and Kent coasts, heathland gems around London and the 2010 Ryder Cup course in Wales. Easy to reach, with trains to most of the big names.",
    bestTime: "May to September. Heathland courses play well into October.",
    money: "Pound sterling (£).",
    gettingAround:
      "London (Heathrow, Gatwick) and Manchester are the main gateways. Trains reach Southport, Sandwich and Newport; a car helps between courses.",
    tips: ["Many members' clubs set aside certain weekdays for visitors: plan your route around them."],
  },
  {
    slug: "portugal",
    name: "Portugal (Algarve)",
    flags: ["pt"],
    intro:
      "Sunshine, umbrella pines and short transfers from Faro airport. The Algarve is Europe's favourite winter golf break, with dozens of courses within an hour of each other.",
    bestTime: "October to May for golf. Summer is hot and busy with beach holidays; many courses cut fees then.",
    money: "Euro (€).",
    gettingAround: "Fly into Faro (FAO). Most courses are 15–45 minutes away; transfers or a hire car both work.",
    tips: ["Buggies are often compulsory or recommended in the hotter months.", "Twilight rates are common and good value."],
  },
  {
    slug: "spain",
    name: "Spain",
    flags: ["es"],
    intro:
      "From the cork trees of Valderrama on the Costa del Sol to the Costa Brava near Girona, Spain has winter sun, great food and courses that have hosted the Ryder Cup and the Solheim Cup.",
    bestTime: "Autumn and spring are best. Winter is mild on the Costa del Sol; summer is very hot inland.",
    money: "Euro (€).",
    gettingAround: "Málaga, Gibraltar and Barcelona/Girona are the main golf gateways. Hire a car to link courses.",
    tips: ["Lunch is late and long: book tee times around it."],
  },
  {
    slug: "usa",
    name: "USA",
    flags: ["us"],
    intro:
      "Pebble Beach, Pinehurst, TPC Sawgrass and Bandon Dunes are public courses you can book, and the Masters in Augusta is the trip of a lifetime for spectators. Expect top-band fees and big-resort packages.",
    bestTime: "Depends on the coast: Florida and the Carolinas in spring and autumn; California and Oregon from late spring to autumn.",
    money: "US dollar ($). Tipping caddies and staff is expected.",
    gettingAround: "Fly into the nearest regional airport and hire a car. Distances are big: plan one area per trip.",
    tips: ["Most visitors need an ESTA or visa before flying.", "Staying at the resort often unlocks earlier tee-time booking."],
  },
  {
    slug: "south-africa",
    name: "South Africa",
    flags: ["za"],
    intro:
      "Top courses at a fraction of European and American prices, plus safaris, wine and the Garden Route coast. Combine cliff-top golf at Pinnacle Point with a Winelands week or a Kruger safari near Leopard Creek.",
    bestTime: "October to April on the Garden Route and in the Winelands (summer). The bushveld and Sun City are pleasant all year, hot in summer.",
    money: "South African rand (ZAR). Courses quote in rand; it is very good value for visitors from the UK, Europe and the US.",
    gettingAround:
      "Fly into Cape Town (CPT) or Johannesburg (JNB). Domestic flights to George (GRJ) for the Garden Route; hire a car to link courses. Drive on the left.",
    tips: ["Caddies and golf carts are common; tip your caddie.", "Combine golf with a safari: Leopard Creek sits on the edge of the Kruger National Park."],
  },
  {
    slug: "mauritius",
    name: "Mauritius",
    flags: ["mu"],
    intro:
      "Tropical golf by the Indian Ocean, often included in resort stays. Courses run along lagoons and sugar-cane fields, with island-hopping boats to Île aux Cerfs.",
    bestTime: "May to November is cooler and drier. December to April is hot and humid, with a cyclone risk from January to March.",
    money: "Mauritian rupee (MUR); resorts usually quote in euros.",
    gettingAround: "Fly into SSR International (MRU). Most resorts arrange transfers; the island is small, with no drive over about 90 minutes.",
    tips: ["Ask your resort about free or reduced green fees for guests."],
  },
  {
    slug: "australia-new-zealand",
    name: "Australia & New Zealand",
    flags: ["au", "nz"],
    intro:
      "Wild coastal golf at the end of the world: Barnbougle in Tasmania and the cliff-top courses of New Zealand's North Island. Long flights, but unforgettable.",
    bestTime: "October to April (southern summer).",
    money: "Australian dollar (AUD) and New Zealand dollar (NZD).",
    gettingAround: "Fly into Melbourne, Sydney or Auckland, then a short domestic flight. Hire a car; drive on the left.",
    tips: ["Visitors need an ETA (Australia) or NZeTA (New Zealand) before flying."],
  },
  {
    slug: "uae",
    name: "Dubai & UAE",
    flags: ["ae"],
    intro:
      "Green fairways in the desert, floodlit night golf and world-class hotels. Dubai and Abu Dhabi host DP World Tour events every January.",
    bestTime: "November to March. Summer is extremely hot.",
    money: "UAE dirham (AED).",
    gettingAround: "Fly into Dubai (DXB) or Abu Dhabi (AUH). Taxis and ride-hailing are easy; the cities are about an hour apart.",
    tips: ["Book early tee times or twilight/night golf to avoid the heat."],
  },
  {
    slug: "thailand-vietnam",
    name: "Thailand & Vietnam",
    flags: ["th", "vn"],
    intro:
      "Great-value golf with caddies, beaches and food that is a trip in itself. Hua Hin is Thailand's original golf town; central Vietnam's coast has newer championship courses.",
    bestTime: "Thailand: November to February (cool and dry). Central Vietnam: February to August; the rainy season runs roughly September to December.",
    money: "Thai baht (THB) and Vietnamese dong (VND). Resorts in Vietnam may quote in US dollars.",
    gettingAround: "Bangkok (BKK) for Hua Hin by road; Da Nang (DAD) for central Vietnam.",
    tips: ["A caddie is usually compulsory and tipped separately."],
  },
];

export function getRegion(slug: string) {
  return regions.find((r) => r.slug === slug);
}
