import { partnerLinks } from "@/lib/booking";
import { site } from "@/lib/site";

// Travel essentials for golf trips (affiliate partners).
export default function TravelEssentials() {
  const items = [
    {
      title: "Flights to the course",
      text: "Every course page has a flight search to its nearest airport, from wherever you are.",
      links: [{ label: "Search flights (Kiwi.com)", href: partnerLinks.flightsKiwi }],
    },
    {
      title: "Car hire with room for clubs",
      text: "Most golf trips need a car. Book an estate or SUV so your bags fit.",
      links: [{ label: "Compare car hire (QEEQ)", href: partnerLinks.carHireQeeq }],
    },
    {
      title: "Airport transfers",
      text: "A driver waiting at arrivals, with space for golf bags.",
      links: [
        { label: "Welcome Pickups", href: partnerLinks.transfersWelcomePickups },
        { label: "Kiwitaxi", href: partnerLinks.transfersKiwitaxi },
        { label: "Klook", href: partnerLinks.transfersKlook },
      ],
    },
    {
      title: "Mobile data abroad",
      text: "An eSIM gives you data the moment you land, for maps and tee-time apps.",
      links: [
        { label: "Airalo", href: partnerLinks.esimAiralo },
        { label: "Saily", href: partnerLinks.esimSaily },
        { label: "Yesim", href: partnerLinks.esimYesim },
      ],
    },
  ];
  return (
    <div>
      <h2 className="section-title">Travel essentials</h2>
      <div className="grid">
        {items.map((i) => (
          <div key={i.title} className="card">
            <h3>{i.title}</h3>
            <p>{i.text}</p>
            <div className="essential-links">
              {i.links.map((l) => (
                <a key={l.label} href={l.href} target="_blank" rel="sponsored noopener">{l.label} →</a>
              ))}
            </div>
          </div>
        ))}
      </div>
      <p className="fine">Partner links may earn {site.name} a small commission at no extra cost to you.</p>
    </div>
  );
}
