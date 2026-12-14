import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { allTools } from "@/lib/tools-data";
import { SITE_URL, SOCIAL_LINKS, SOCIAL_URLS } from "@/lib/site-config";

const url = `${SITE_URL}/about`;
const title = "About Toolkitties: Free, Private Online Tools";
const description =
  "Toolkitties is a free set of online tools built by Ahsan Ali. They run in your browser with no signup, and each page says what its tool can and cannot do.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "Toolkitties", type: "website", images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "About Toolkitties" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og/home.png"] },
};

const principles = [
  { icon: "💸", title: "Free, really", copy: "No account, no trial, no paid plans and nothing gated behind payment. You open a tool and use it." },
  { icon: "🔒", title: "Private by design", copy: "For the tools that run in the browser, your file stays on your own device and is not uploaded to a Toolkitties server." },
  { icon: "🧭", title: "Honest about limits", copy: "Each page says what its tool does and does not do. For example, PDF to Word copies text only, and Unlock PDF needs the password." },
  { icon: "⚡", title: "Simple and fast", copy: "No installs, no pop-ups and no waiting for an email. It works on a phone, tablet or computer." },
];

export default function AboutPage() {
  const count = allTools.filter((t) => t.functional).length;

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "AboutPage",
      name: title,
      url,
      description,
      isPartOf: { "@type": "WebSite", name: "Toolkitties", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "Person",
      "@id": `${SITE_URL}/about#ahsan-ali`,
      name: "Ahsan Ali",
      url,
      description: "Developer and website builder from Pakistan. Builds and runs Toolkitties.",
      sameAs: SOCIAL_URLS,
      worksFor: { "@type": "Organization", name: "Toolkitties", url: SITE_URL },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: "Toolkitties",
      url: SITE_URL,
      logo: `${SITE_URL}/icon`,
      founder: { "@type": "Person", "@id": `${SITE_URL}/about#ahsan-ali`, name: "Ahsan Ali", url },
      sameAs: SOCIAL_URLS,
    },
  ];

  return (
    <>
      <Navbar />
      <main id="main-content" className="container-content py-14 md:py-20">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <header className="max-w-3xl">
          <p className="inline-block rounded-full border border-moss/20 bg-white/60 px-4 py-1.5 text-sm font-medium text-moss">About us</p>
          <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
            About Toolkitties and the person behind it
          </h1>
          <p className="mt-4 text-base leading-7 text-slate md:text-lg">
            I am Ahsan Ali, a developer and website builder from Pakistan. I hold an FSc in Pre-Medical and I am a Hafiz-e-Quran.
            I built Toolkitties, a free collection of {count} online tools for PDFs, images, text, developers and small businesses,
            and I run it today.
          </p>
        </header>

        <section className="mt-12 max-w-3xl" aria-labelledby="why">
          <h2 id="why" className="font-display text-2xl font-semibold text-ink">Why Toolkitties exists</h2>
          <p className="mt-3 text-base leading-7 text-slate">
            The site has three aims. The first is to help people solve everyday problems quickly, such as merging a PDF, shrinking a
            photo, counting words or working out a total, without hunting for an installer or opening an account.
          </p>
          <p className="mt-3 text-base leading-7 text-slate">
            The second is to save people money. Every tool on the site is free to use, and there are no paid plans, so a small job does
            not turn into a subscription.
          </p>
          <p className="mt-3 text-base leading-7 text-slate">
            The third is privacy. For the tools that really run in the browser, your file stays on your own device while the work is
            done. That removes a risk that comes with upload-based tools: files stored on someone else&apos;s servers can leak.
          </p>
        </section>

        <section className="mt-12 max-w-3xl" aria-labelledby="browser">
          <h2 id="browser" className="font-display text-2xl font-semibold text-ink">Which tools run only in your browser, and which do not</h2>
          <p className="mt-3 text-base leading-7 text-slate">
            Most tools process your file entirely inside your browser, and nothing you open is sent to a Toolkitties server. A few tools
            need to download something or contact an outside service first, and it is better to say so plainly:
          </p>
          <ul className="mt-3 grid gap-2 text-base leading-7 text-slate">
            <li>The text recognition (OCR) tools download their recognition engine and English language data the first time you use them.</li>
            <li>PDF question answering downloads a small language model the first time you use it.</li>
            <li>The Invoice Generator asks a public exchange-rate service for current currency rates.</li>
            <li>The file-sharing tool connects two browsers through a public broker. The file itself is encrypted between the two browsers.</li>
          </ul>
          <p className="mt-3 text-base leading-7 text-slate">
            None of these sends the document you chose to a Toolkitties server. The <Link href="/how-it-works" className="bl-link">How it works</Link> page
            lists every outside service and shows how to check it yourself in your browser&apos;s DevTools.
          </p>
        </section>

        <div className="mt-12 grid max-w-4xl gap-5 sm:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title} className="rounded-[24px] border border-ink/[0.06] bg-white/70 p-6 shadow-[0_8px_30px_rgba(21,23,26,0.03)] backdrop-blur">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gradient-to-br from-moss/10 to-gold/20 text-2xl" aria-hidden="true">{p.icon}</span>
              <h3 className="mt-4 font-display text-lg font-semibold text-ink">{p.title}</h3>
              <p className="mt-1.5 text-sm leading-6 text-slate">{p.copy}</p>
            </div>
          ))}
        </div>

        <section className="mt-14 max-w-3xl rounded-3xl bg-ink p-8 text-paper" aria-labelledby="reach">
          <h2 id="reach" className="font-display text-2xl font-semibold">How to reach me</h2>
          <p className="mt-3 text-base leading-7 text-paper/80">
            The quickest way is a direct message on TikTok or Instagram, where I usually reply within 1 to 2 days. I am also on X and
            YouTube. To report a bug, suggest a tool or ask for a correction, see the <Link href="/contact" className="underline hover:no-underline">Contact page</Link>.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            {SOCIAL_LINKS.map((l) => (
              <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-paper hover:bg-white/10">{l.name}</a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
