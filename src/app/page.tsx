import type { Metadata } from "next";
import Link from "next/link";
import { site } from "@/lib/site";
import { regions } from "@/data/regions";
import { courses, coursesIn } from "@/data/courses";
import { events } from "@/data/events";
import CourseCard from "@/components/CourseCard";
import TravelEssentials from "@/components/TravelEssentials";
import Flag, { Flags } from "@/components/Flag";

export const metadata: Metadata = { alternates: { canonical: "/" } };

const featured = ["old-course-st-andrews", "pebble-beach", "royal-portrush", "pinnacle-point", "tpc-sawgrass", "cape-kidnappers"];

export default function HomePage() {
  return (
    <>
      <section className="hero">
        <div className="container">
          <h1 className="hero-logo">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/tgaze-logo.webp" alt={`${site.name}: ${site.longName}`} width={520} height={316} />
          </h1>
          <p className="tagline">{site.tagline}</p>
          <p className="lead">
            Free travel guides to the world&apos;s great golf courses you can
            actually play: how to get a tee time, rough green fees, the nearest
            airport, where to stay and what to do when the round is over.
          </p>
          <div className="btn-row">
            <Link className="btn btn-gold" href="/destinations/">Browse {courses.length} courses</Link>
            <Link className="btn btn-ghost" href="/events/ryder-cup-2027/">Ryder Cup 2027 guide</Link>
          </div>
        </div>
      </section>

      <section>
        <div className="container">
          <h2 className="section-title">Bucket-list courses</h2>
          <p className="section-intro">A few of the famous courses with a full trip guide.</p>
          <div className="grid course-grid">
            {featured.map((s) => {
              const c = courses.find((x) => x.slug === s)!;
              return <CourseCard key={s} c={c} />;
            })}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">Destinations</h2>
          <div className="grid">
            {regions.map((r) => (
              <Link key={r.slug} href={`/destinations/${r.slug}/`} className="card">
                <h3><Flags codes={r.flags} size={18} /> {r.name}</h3>
                <p>{coursesIn(r.slug).map((c) => c.name).join(" · ")}</p>
                <div className="more">{coursesIn(r.slug).length} course guides →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <h2 className="section-title">2027 events</h2>
          <div className="grid">
            {events.map((e) => (
              <Link key={e.slug} href={`/events/${e.slug}/`} className="card">
                <div className="meta"><Flag code={e.flag} size={14} /> {e.dates}</div>
                <h3>{e.name}</h3>
                <p>{e.venue}, {e.town}</p>
                <div className="more">Where to stay &amp; getting there →</div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <TravelEssentials />
        </div>
      </section>
    </>
  );
}
