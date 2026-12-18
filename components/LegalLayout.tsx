import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Link from "next/link";
import { LAST_UPDATED, LAST_UPDATED_ISO, SITE_URL } from "@/lib/site-config";
import type { LegalSection } from "@/lib/legal-content";

export default function LegalLayout({
  title,
  lead,
  sections,
  path,
}: {
  title: string;
  lead: string;
  sections: LegalSection[];
  /** URL path this page lives at, e.g. "/privacy" — used for the WebPage schema's url/@id. */
  path: string;
}) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    name: title,
    description: lead,
    url: `${SITE_URL}${path}`,
    dateModified: LAST_UPDATED_ISO,
    isPartOf: { "@type": "WebSite", name: "Toolkitties", url: SITE_URL },
  };

  return (
    <>
      <Navbar />
      <main id="main-content" className="container-content py-14 md:py-20">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <header className="max-w-3xl">
          <p className="inline-block rounded-full border border-moss/20 bg-white/60 px-4 py-1.5 text-sm font-medium text-moss">
            Last updated: {LAST_UPDATED}
          </p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">{title}</h1>
          <p className="mt-4 text-base text-slate md:text-lg">{lead}</p>
        </header>

        <div className="mt-12 grid gap-10 lg:grid-cols-[16rem_minmax(0,1fr)]">
          <nav aria-label="On this page" className="lg:sticky lg:top-24 lg:self-start">
            <div className="rounded-[24px] border border-ink/[0.06] bg-white/70 p-4 shadow-[0_8px_30px_rgba(21,23,26,0.03)] backdrop-blur">
              <p className="px-2 pb-2 text-xs font-semibold uppercase tracking-wider text-slate">On this page</p>
              <ol className="flex flex-col">
                {sections.map((section, i) => (
                  <li key={section.id}>
                    <a
                      href={`#${section.id}`}
                      className="block rounded-lg px-2 py-1.5 text-sm text-slate transition hover:bg-moss/10 hover:text-ink"
                    >
                      {i + 1}. {section.title}
                    </a>
                  </li>
                ))}
              </ol>
            </div>
          </nav>

          <article className="max-w-3xl space-y-10">
            {sections.map((section, i) => (
              <section key={section.id} id={section.id} className="scroll-mt-24">
                <h2 className="font-display text-2xl font-semibold text-ink">
                  {i + 1}. {section.title}
                </h2>
                {section.paragraphs?.map((text) => (
                  <p key={text} className="mt-3 text-base leading-7 text-slate">
                    {text}
                  </p>
                ))}
                {section.bullets && (
                  <ul className="mt-3 list-disc space-y-2 pl-6 text-base leading-7 text-slate marker:text-moss">
                    {section.bullets.map((text) => (
                      <li key={text}>{text}</li>
                    ))}
                  </ul>
                )}
                {section.closing?.map((text) => (
                  <p key={text} className="mt-3 text-base leading-7 text-slate">
                    {text}
                  </p>
                ))}
              </section>
            ))}
          </article>
        </div>
        <nav aria-label="Related pages" className="mt-12 flex flex-wrap gap-3 text-sm font-semibold">
          <Link href="/about" className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-ink hover:border-moss hover:text-moss">About Ahsan Ali</Link>
          <Link href="/how-it-works" className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-ink hover:border-moss hover:text-moss">How it works</Link>
          <Link href="/contact" className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-ink hover:border-moss hover:text-moss">Contact</Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}
