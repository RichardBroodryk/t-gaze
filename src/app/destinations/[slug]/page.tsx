import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { regions, getRegion } from "@/data/regions";
import { coursesIn } from "@/data/courses";
import CourseCard from "@/components/CourseCard";
import BookBox from "@/components/BookBox";
import { Flags } from "@/components/Flag";

type Params = { slug: string };

export function generateStaticParams(): Params[] {
  return regions.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const r = getRegion(slug);
  if (!r) return {};
  return {
    alternates: { canonical: `/destinations/${r.slug}/` },
    title: `Golf trips to ${r.name}: the best courses you can play`,
    description: `Plan a golf trip to ${r.name}: the bucket-list courses visitors can play, best time to go, money and getting around.`,
  };
}

export default async function RegionPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const r = getRegion(slug);
  if (!r) notFound();
  const list = coursesIn(r.slug);
  const hero = list.find((c) => c.photo)?.photo;
  return (
    <>
      <section className="hero compact" style={hero ? { backgroundImage: `linear-gradient(90deg, rgba(4,26,72,0.92) 0%, rgba(4,26,72,0.7) 55%, rgba(4,26,72,0.35) 100%), url(${hero.src})`, backgroundSize: "cover", backgroundPosition: hero.position ?? "center" } : undefined}>
        <div className="container">
          <div className="breadcrumb"><Link href="/destinations/">Destinations</Link> › {r.name}</div>
          <h1><Flags codes={r.flags} size={28} /> Golf in {r.name}</h1>
          <p className="lead">{r.intro}</p>
        </div>
      </section>
      <section>
        <div className="container">
          <h2 className="section-title">Courses you can play</h2>
          <div className="grid course-grid">
            {list.map((c) => (
              <CourseCard key={c.slug} c={c} />
            ))}
          </div>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="container two-col">
          <div>
            <h2 className="section-title">Trip basics</h2>
            <ul className="list">
              <li><strong>Best time to go</strong><span>{r.bestTime}</span></li>
              <li><strong>Money</strong><span>{r.money}</span></li>
              <li><strong>Getting around</strong><span>{r.gettingAround}</span></li>
            </ul>
          </div>
          <div>
            <h2 className="section-title">Tips</h2>
            <ul className="list">
              {r.tips.map((t) => (
                <li key={t}><span>{t}</span></li>
              ))}
            </ul>
          </div>
        </div>
      </section>
      <section style={{ paddingTop: 0 }}>
        <div className="container">
          <BookBox place={r.name.replace(/ \(.*\)$/, "")} label={r.name.replace(/ \(.*\)$/, "")} />
        </div>
      </section>
    </>
  );
}
