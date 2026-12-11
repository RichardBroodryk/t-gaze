import Link from "next/link";
import Flag from "@/components/Flag";
import type { Course } from "@/data/types";

export default function CourseCard({ c }: { c: Course }) {
  return (
    <Link href={`/courses/${c.slug}/`} className="card course-card">
      {c.photo ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img className="course-card-img" src={c.photo.src} alt={c.photo.alt} loading="lazy" />
      ) : (
        <div className="course-card-img course-card-blank" aria-hidden="true">⛳</div>
      )}
      <div className="course-card-body">
        <span className="course-card-where"><Flag code={c.flag} size={14} /> {c.town}</span>
        <h3>{c.name}</h3>
        <span className={`access access-${c.access.split(" ")[0].toLowerCase()}`}>{c.access}</span>
      </div>
    </Link>
  );
}
