import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { events, getEvent } from "@/data/events";
import { getCourse } from "@/data/courses";
import BookBox from "@/components/BookBox";
import JsonLd from "@/components/JsonLd";
import Flag from "@/components/Flag";
import { site } from "@/lib/site";
import { mapsLink } from "@/lib/booking";
import { heroStyle, PhotoCredit } from "@/components/HeroPhoto";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return events.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const e = getEvent(slug);
  if (!e) return {};
  return {
    alternates: { canonical: `/events/${e.slug}/` },
    title: `${e.name} travel guide: where to stay, getting there, tickets`,
    description: `Going to ${e.name} at ${e.venue}? Dates, where to stay, how to get there and official ticket and hospitality information.`,
  };
}

export default async function EventPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const e = getEvent(slug);
  if (!e) notFound();
  const course = e.playNearby.map((p) => (p.slug ? getCourse(p.slug) : undefined)).find((c) => c?.photo);
  const photo = course?.photo;
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "SportsEvent",
          name: e.name,
          url: `${site.url}/events/${e.slug}/`,
          sport: "Golf",
          location: { "@type": "Place", name: e.venue, address: { "@type": "PostalAddress", addressLocality: e.town, addressCountry: e.country } },
        }}
      />
      <section className="hero compact" style={heroStyle(photo)}>
        <div className="container">
          <div className="breadcrumb"><Link href="/events/">Events</Link> › {e.name}</div>
          <h1>{e.name}</h1>
          <p className="tagline">{e.venue}</p>
          <p className="lead">{e.intro}</p>
          <div className="info-row">
            <span className="pill"><Flag code={e.flag} size={14} /> {e.town}</span>
            <span className="pill">{e.dates}</span>
            <span className="pill">{e.timeZone}</span>
          </div>
          <PhotoCredit photo={photo} />
        </div>
      </section>
      <section>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Dates &amp; tickets</h2>
            <ul className="list">
              <li><strong>Tournament days</strong><span>{e.dates}</span></li>
              <li><strong>Tournament week</strong><span>{e.week}</span></li>
              {e.tickets.map((t) => (
                <li key={t}><span>{t}</span></li>
              ))}
              <li><a href={e.officialUrl} target="_blank" rel="noopener">Official site: {e.officialUrl.replace(/^https?:\/\/(www\.)?/, "")} →</a></li>
            </ul>
          </div>
          <div>
            <h2 className="section-title">Getting there</h2>
            <ul className="list">
              <li><strong>Nearest airport</strong><span>{e.airport}</span></li>
              {e.gettingThere.map((t) => (
                <li key={t}><span>{t}</span></li>
              ))}
              <li><a href={mapsLink(`${e.venue}, ${e.town}`)} target="_blank" rel="noopener">Open in Google Maps →</a></li>
            </ul>
          </div>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Where to stay</h2>
            <ul className="list">
              {e.stay.map((s) => (
                <li key={s.name}><strong>{s.name}</strong><span>{s.why}</span></li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="section-title">Play golf while you are there</h2>
            <ul className="list">
              {e.playNearby.map((p) => (
                <li key={p.name}>
                  <strong>{p.slug ? <Link href={`/courses/${p.slug}/`}>{p.name} →</Link> : p.name}</strong>
                  <span>{p.why}</span>
                </li>
              ))}
            </ul>
            <h2 className="section-title" style={{ marginTop: 28 }}>Tips</h2>
            <ul className="list">
              {e.tips.map((t) => (
                <li key={t}><span>{t}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <BookBox place={e.town} label={e.town.split(",")[0]} airport={e.airport} note={`Rooms near ${e.venue} sell out months ahead: book early, with free cancellation if you can.`} />
          <p className="notice">
            Check before you go: dates and ticket details come from official
            announcements ({e.sources.map((s, i) => (
              <span key={s.url}>{i > 0 && ", "}<a href={s.url} target="_blank" rel="noopener">{s.label}</a></span>
            ))}) and can change. {site.name} is independent and does not sell tickets.
          </p>
        </div>
      </section>
    </>
  );
}
