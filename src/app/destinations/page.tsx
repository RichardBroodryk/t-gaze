import type { Metadata } from "next";
import Link from "next/link";
import { regions } from "@/data/regions";
import { coursesIn } from "@/data/courses";
import CourseCard from "@/components/CourseCard";
import { Flags } from "@/components/Flag";

export const metadata: Metadata = {
  alternates: { canonical: "/destinations/" },
  title: "Golf destinations: bucket-list courses you can play",
  description: "Golf travel guides by region: Scotland, Ireland, England & Wales, Portugal, Spain, the USA, South Africa, Mauritius, Australia & New Zealand, Dubai and South-East Asia.",
};

export default function DestinationsPage() {
  return (
    <>
      <section className="hero compact">
        <div className="container">
          <span className="eyebrow">Destinations</span>
          <h1>Where will you play next?</h1>
          <p className="lead">Famous courses the public can play, with a travel guide for each: getting there, booking, where to stay and what else to do.</p>
        </div>
      </section>
      {regions.map((r) => (
        <section key={r.slug} style={{ paddingBottom: 8 }}>
          <div className="container">
            <h2 className="section-title">
              <Link href={`/destinations/${r.slug}/`}><Flags codes={r.flags} size={20} /> {r.name}</Link>
            </h2>
            <div className="grid course-grid">
              {coursesIn(r.slug).map((c) => (
                <CourseCard key={c.slug} c={c} />
              ))}
            </div>
          </div>
        </section>
      ))}
    </>
  );
}
