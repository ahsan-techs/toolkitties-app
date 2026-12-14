import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_URL, SOCIAL_LINKS } from "@/lib/site-config";

const title = "Contact Toolkitties and Report a Problem | Toolkitties";
const description = "Message Ahsan Ali on TikTok, Instagram, X or YouTube to report a broken tool, suggest a new one or ask for a correction. Replies usually take 1 to 2 days.";
const url = `${SITE_URL}/contact`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: title,
  description,
  url,
  isPartOf: { "@type": "WebSite", name: "Toolkitties", url: SITE_URL },
  about: { "@type": "Organization", name: "Toolkitties", url: SITE_URL },
};

const reasons = [
  { icon: "🛠️", title: "Report a problem", copy: "Say which tool, what you did and what went wrong. Name your browser and device: it often shows the cause straight away." },
  { icon: "💡", title: "Suggest a tool", copy: "Missing something you use every day? Describe the job you want done and how you do it today." },
  { icon: "✅", title: "Request a correction", copy: "If a page has a wrong or out-of-date fact, name the page and the line, and send a link to the source if you have one." },
];

export default function ContactPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="container-content py-14 md:py-20">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <header className="max-w-3xl">
          <p className="inline-block rounded-full border border-moss/20 bg-white/60 px-4 py-1.5 text-sm font-medium text-moss">
            Contact and feedback
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
            Contact Toolkitties
          </h1>
          <p className="mt-4 text-base text-slate md:text-lg">
            Toolkitties is built and run by Ahsan Ali. The quickest way to reach him is a direct message on TikTok or Instagram,
            where he usually replies within 1 to 2 days. He is also on X and YouTube.
          </p>
        </header>

        <section className="mt-10" aria-labelledby="profiles-title">
          <h2 id="profiles-title" className="font-display text-2xl font-semibold text-ink">Message me here</h2>
          <div className="mt-5 flex flex-wrap gap-3">
            {SOCIAL_LINKS.map((l) => (
              <a
                key={l.name}
                href={l.url}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-premium rounded-full bg-ink px-7 py-3 text-sm font-semibold text-paper hover:bg-ink/85"
              >
                {l.name}
              </a>
            ))}
          </div>
          <p className="mt-4 max-w-2xl text-sm leading-6 text-slate">
            These are ordinary links to other websites. Each service handles your message under its own rules, and the Toolkitties site does not see it.
          </p>
        </section>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {reasons.map((r) => (
            <div key={r.title} className="rounded-[24px] border border-ink/[0.06] bg-white/70 p-6 shadow-[0_8px_30px_rgba(21,23,26,0.03)] backdrop-blur">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-moss/10 to-gold/20 text-2xl" aria-hidden="true">
                {r.icon}
              </span>
              <h2 className="mt-4 font-display text-lg font-semibold text-ink">{r.title}</h2>
              <p className="mt-1.5 text-sm leading-6 text-slate">{r.copy}</p>
            </div>
          ))}
        </div>

        <div className="mt-12 grid max-w-4xl gap-5 md:grid-cols-2">
          <div className="rounded-3xl bg-ink p-7 text-paper">
            <h2 className="font-display text-lg font-semibold">What to include</h2>
            <ul className="mt-3 grid gap-2 text-sm text-paper/80">
              <li>The tool or the page address.</li>
              <li>What you expected and what happened.</li>
              <li>Your browser and device, for a bug.</li>
              <li>A link to a source, for a correction.</li>
            </ul>
          </div>
          <div className="rounded-[24px] border border-ink/[0.06] bg-white/70 p-7 shadow-[0_8px_30px_rgba(21,23,26,0.03)] backdrop-blur">
            <h2 className="font-display text-lg font-semibold text-ink">Please keep files private</h2>
            <p className="mt-2 text-sm leading-6 text-slate">
              You never need to send a file to get help. Describe the problem in words, and never send passwords or personal documents.
              For privacy questions or to ask about your data, message me here and say which page you mean.
            </p>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
