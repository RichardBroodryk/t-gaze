import { flightsTo, hotelsLink, partnerLinks, toursLink } from "@/lib/booking";
import { site } from "@/lib/site";

type Props = { place: string; label: string; note?: string; airport?: string; goCity?: boolean };

// "Plan your trip" box of partner links, shown on every guide page.
export default function BookBox({ place, label, note = "Golf trips book up early: compare prices as soon as you have a tee time.", airport, goCity = false }: Props) {
  return (
    <div className="book-box">
      <h3>Plan your {label} trip</h3>
      <p>{note}</p>
      <div className="btn-row">
        <a className="btn btn-gold" href={hotelsLink(place)} target="_blank" rel="sponsored noopener">
          Hotels near {label}
        </a>
        <a className="btn btn-ghost" href={flightsTo(airport)} target="_blank" rel="sponsored noopener">
          {airport ? `Flights to ${airport.match(/\(([A-Z]{3})\)/)?.[1] ?? label}` : "Flights"}
        </a>
        <a className="btn btn-ghost" href={partnerLinks.carHireQeeq} target="_blank" rel="sponsored noopener">
          Car hire
        </a>
        <a className="btn btn-ghost" href={toursLink(place)} target="_blank" rel="sponsored noopener">
          Tours &amp; activities
        </a>
      </div>
      <div className="more-links">
        <span>More for your trip:</span>
        <a href={partnerLinks.transfersWelcomePickups} target="_blank" rel="sponsored noopener">Airport transfers (Welcome Pickups)</a>
        <a href={partnerLinks.transfersKiwitaxi} target="_blank" rel="sponsored noopener">Transfers (Kiwitaxi)</a>
        <a href={partnerLinks.esimAiralo} target="_blank" rel="sponsored noopener">eSIM data (Airalo)</a>
        <a href={partnerLinks.esimSaily} target="_blank" rel="sponsored noopener">eSIM (Saily)</a>
        <a href={partnerLinks.esimYesim} target="_blank" rel="sponsored noopener">eSIM (Yesim)</a>
        <a href={partnerLinks.toursKlook} target="_blank" rel="sponsored noopener">Tours &amp; deals (Klook)</a>
        {goCity && <a href={partnerLinks.cityPassGoCity} target="_blank" rel="sponsored noopener">City passes (Go City)</a>}
      </div>
      <p className="disclosure">
        Some links may earn {site.name} a small commission at no extra cost to you.
        It keeps the guide free.
      </p>
    </div>
  );
}
