import type { Metadata } from "next";
import Link from "next/link";
import { events } from "@/data/events";
import Flag from "@/components/Flag";

export const metadata: Metadata = {
  alternates: { canonical: "/events/" },
  title: "Golf events 2027: Ryder Cup and the majors travel guides",
  description: "Travel guides for the Ryder Cup 2027 at Adare Manor and the four men's majors: the Masters, PGA Championship, US Open and The Open at St Andrews.",
};

export default function EventsPage() {
  return (
    <>
      <section className="hero compact">
        <div className="container">
          <span className="eyebrow">Events</span>
          <h1>Golf's big weeks in 2027</h1>
          <p className="lead">Where to stay, how to get there and where official tickets are sold for the Ryder Cup and the majors.</p>
        </div>
      </section>
      <section>
        <div className="container grid">
          {events.map((e) => (
            <Link key={e.slug} href={`/events/${e.slug}/`} className="card">
              <span className="course-card-where"><Flag code={e.flag} size={14} /> {e.town}</span>
              <h3>{e.name}</h3>
              <p><strong>{e.dates}</strong></p>
              <p>{e.venue}</p>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
