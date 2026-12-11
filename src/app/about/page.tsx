import type { Metadata } from "next";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  alternates: { canonical: "/about/" },
  title: `About ${site.name}, privacy & affiliate links`,
  description: `Who makes ${site.name}, how the guide is funded, and how we handle your privacy.`,
};

export default function AboutPage() {
  return (
    <>
      <section className="hero compact">
        <div className="container">
          <span className="eyebrow">{site.longName}</span>
          <h1>About {site.name}</h1>
          <p className="tagline">{site.tagline}</p>
        </div>
      </section>
      <section>
        <div className="container prose">
          <h2>What {site.name} is</h2>
          <p>
            {site.name} is a free travel guide for golfers: one page for each
            famous course that visitors can play, covering how to get there,
            how to book a tee time, rough green fees, where to stay, where to
            eat and what else to do nearby. It also covers the big events of
            the year, such as the Ryder Cup and the majors. It is the sister
            site of <a href={site.trazUrl}>T-RAZ</a> (rugby) and{" "}
            <a href={site.tcazUrl}>T-CAZ</a> (cricket).
          </p>

          <h2>Independent</h2>
          <p>
            {site.name} is not affiliated with, or endorsed by, any golf club,
            resort, tour, governing body or event organiser. Course and event
            names are used only to describe what the guide covers. We do not use
            official logos or emblems. For tee times and tickets, always use the
            official channels linked on each page.
          </p>

          <h2>Check before you go</h2>
          <p>
            Green fees are shown as rough bands in local currency, not exact
            prices. Fees, visitor days, handicap rules and event dates change
            every year, so please confirm with the course or event before you
            book or travel.
          </p>

          <h2>How the guide stays free</h2>
          <p>
            Some booking links (for example hotels, flights, car hire, tours
            and eSIMs) are affiliate links. If you book through them,{" "}
            {site.name} may earn a small commission at no extra cost to you. This
            never changes what we recommend. The affiliate networks we work with
            or have applied to include Travelpayouts, Stay22, GetYourGuide and
            Awin.
          </p>

          <h2>Privacy</h2>
          <p>
            {site.name} does not ask you to create an account and does not
            collect personal information such as your name or email.
          </p>
          <p>
            To earn commission, {site.name} uses the affiliate networks
            Travelpayouts and Stay22. Their scripts recognise links to booking
            partners (for example hotels) and may use cookies or similar
            technology so that a booking can be credited to {site.name}. When you
            follow a link to a booking partner, that partner&apos;s own privacy
            policy applies.
          </p>

          <h2>Credits</h2>
          <p>
            Photos: Wikimedia Commons contributors, credited on each page with
            author and licence. Photos marked &ldquo;Photo supplied to {site.name}&rdquo;
            were supplied to the site. Flags:{" "}
            <a href="https://github.com/lipis/flag-icons" target="_blank" rel="noopener">flag-icons</a>{" "}
            (MIT licence).
          </p>

          <h2>Contact</h2>
          <p>
            Questions, corrections or partnership enquiries:{" "}
            <a href={`mailto:${site.email}`}>{site.email}</a>. This one address
            is shared by {site.name} and its sister sites{" "}
            <a href={site.trazUrl}>T-RAZ</a> and <a href={site.tcazUrl}>T-CAZ</a>.
          </p>
          <p>
            Follow us on TikTok:{" "}
            <a href={site.tiktokUrl} target="_blank" rel="noopener me">@raz69148</a>
          </p>
          <p>Site builder: RF Broodryk.</p>
        </div>
      </section>
    </>
  );
}
