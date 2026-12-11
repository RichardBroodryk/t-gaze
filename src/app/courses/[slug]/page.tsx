import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { courses, getCourse, coursesIn, regionOf } from "@/data/courses";
import { events } from "@/data/events";
import { mapsLink, partnerLinks } from "@/lib/booking";
import BookBox from "@/components/BookBox";
import DraftNotice from "@/components/DraftNotice";
import JsonLd from "@/components/JsonLd";
import Flag from "@/components/Flag";
import CourseCard from "@/components/CourseCard";
import { site } from "@/lib/site";
import { heroStyle, PhotoCredit } from "@/components/HeroPhoto";
import PlaceItem, { PlaceCredits } from "@/components/PlaceItem";
import { placePhoto } from "@/data/placePhotos";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return courses.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const c = getCourse(slug);
  if (!c) return {};
  return {
    alternates: { canonical: `/courses/${c.slug}/` },
    title: `${c.name}: golf trip guide (green fees, getting there, where to stay)`,
    description: `Plan a golf trip to ${c.name} in ${c.town}: can visitors play, how to book, green fee band, nearest airport, where to stay, eat and what else to do.`,
    openGraph: c.photo ? { images: [{ url: c.photo.src, alt: c.photo.alt }] } : undefined,
  };
}

export default async function CoursePage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const c = getCourse(slug);
  if (!c) notFound();
  const r = regionOf(c.region);
  const place = `${c.town}, ${c.country.replace(/ \(.*\)$/, "")}`;
  const relatedEvents = events.filter((e) => e.playNearby.some((p) => p.slug === c.slug));
  const others = coursesIn(c.region).filter((x) => x.slug !== c.slug);

  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "GolfCourse",
          name: c.name,
          url: `${site.url}/courses/${c.slug}/`,
          address: { "@type": "PostalAddress", addressLocality: c.town, addressCountry: c.country },
          geo: { "@type": "GeoCoordinates", latitude: c.lat, longitude: c.lng },
          sameAs: [c.officialUrl],
        }}
      />
      <section className="hero compact" style={heroStyle(c.photo)}>
        <div className="container">
          <div className="breadcrumb">
            <Link href="/destinations/">Destinations</Link> › <Link href={`/destinations/${r.slug}/`}>{r.name}</Link> › {c.name}
          </div>
          <h1>{c.name}</h1>
          {c.club && <p className="tagline">{c.club}</p>}
          <p className="lead">{c.intro}</p>
          <div className="info-row">
            <span className="pill"><Flag code={c.flag} size={14} /> {c.country}</span>
            <span className="pill">{c.town}</span>
            <span className="pill">{c.access}</span>
            <span className="pill">{c.timeZone}</span>
          </div>
          <PhotoCredit photo={c.photo} />
        </div>
      </section>

      <section>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Can visitors play?</h2>
            <ul className="list">
              <li><strong>{c.access}</strong><span>{c.visitors}</span></li>
              {c.booking.map((b) => (
                <li key={b}><span>{b}</span></li>
              ))}
              <li>
                <strong>Green fee (rough band)</strong>
                <span>{c.greenFee} <em className="check">Check before you go.</em></span>
              </li>
              <li>
                <a href={c.officialUrl} target="_blank" rel="noopener">Official site: {c.officialUrl.replace(/^https?:\/\/(www\.)?/, "")} →</a>
              </li>
            </ul>
            <h2 className="section-title" style={{ marginTop: 28 }}>About the course</h2>
            <ul className="list">
              {c.facts.map((f) => (
                <li key={f}><span>{f}</span></li>
              ))}
              <li><strong>Best time to go</strong><span>{c.bestTime}</span></li>
            </ul>
          </div>
          <div>
            <h2 className="section-title">Getting there</h2>
            <ul className="list">
              <li><strong>Nearest airport</strong><span>{c.airport}</span></li>
              {c.gettingThere.map((t) => (
                <li key={t}><span>{t}</span></li>
              ))}
              <li>
                <a href={mapsLink(`${c.name}, ${place}`)} target="_blank" rel="noopener">Open in Google Maps →</a>
                <span className="inline-links">
                  <a href={partnerLinks.transfersWelcomePickups} target="_blank" rel="sponsored noopener">Book an airport transfer →</a>
                  <a href={partnerLinks.carHireQeeq} target="_blank" rel="sponsored noopener">Car hire →</a>
                </span>
              </li>
            </ul>
            <h2 className="section-title" style={{ marginTop: 28 }}>Where to stay</h2>
            <ul className="list">
              {c.stay.map((a) => (
                <li key={a.name}><strong>{a.name}</strong><span>{a.why}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div>
            <h2 className="section-title">See &amp; do</h2>
            <ul className="list">
              {c.sights.map((s) => (
                <PlaceItem key={s.name} photo={placePhoto(c.slug, s.name)} alt={s.name}><strong>{s.name}</strong><span>{s.why}</span></PlaceItem>
              ))}
            </ul>
            <h2 className="section-title" style={{ marginTop: 28 }}>Day trips</h2>
            <ul className="list">
              {c.dayTrips.map((d) => (
                <PlaceItem key={d.name} photo={placePhoto(c.slug, d.name)} alt={d.name}><strong>{d.name}</strong><span>{d.why}</span></PlaceItem>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="section-title">Eat &amp; drink</h2>
            <ul className="list">
              {c.eat.map((a) => (
                <PlaceItem key={a.name} photo={placePhoto(c.slug, a.name)} alt={a.name}>
                  <strong><a href={mapsLink(`${a.name}, ${place}`)} target="_blank" rel="noopener">{a.name}</a></strong>
                  <span>{a.why}</span>
                </PlaceItem>
              ))}
            </ul>
            {(c.goodToKnow || relatedEvents.length > 0) && (
              <>
                <h2 className="section-title" style={{ marginTop: 28 }}>Good to know</h2>
                <ul className="list">
                  {c.goodToKnow?.map((t) => (
                    <li key={t}><span>{t}</span></li>
                  ))}
                  {relatedEvents.map((e) => (
                    <li key={e.slug}>
                      <strong><Link href={`/events/${e.slug}/`}>{e.name} travel guide →</Link></strong>
                      <span>{e.dates}</span>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <BookBox place={place} label={c.town.split(",")[0]} airport={c.airport} />
          {!c.verified && <DraftNotice />}
          <PlaceCredits items={[...c.sights, ...c.dayTrips, ...c.eat].map((x) => ({ name: x.name, photo: placePhoto(c.slug, x.name) }))} />
        </div>
      </section>

      {others.length > 0 && (
        <section style={{ paddingTop: 0 }}>
          <div className="container">
            <h2 className="section-title">More golf in {r.name}</h2>
            <div className="grid course-grid">
              {others.map((o) => (
                <CourseCard key={o.slug} c={o} />
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
