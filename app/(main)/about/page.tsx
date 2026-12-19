import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import SocialIcons from "@/components/SocialIcons";
import { SITE_URL, SOCIAL_URLS, TOOL_COUNT } from "@/lib/site-config";

const OWNER = "Ahsan Ali";
const ROLE = "Founder, owner and developer of Toolkitties";
const title = "Ahsan Ali: Founder and Developer of Toolkitties";
const description =
  "Ahsan Ali is the founder, owner and developer of Toolkitties, a free set of online tools that run in your browser. Read his story and how to reach him.";
const url = `${SITE_URL}/about`;
const personId = `${url}#ahsan-ali`;
const photoUrl = `${SITE_URL}/images/ahsan-ali.jpg`;
const ogImage = "/og/about.png";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    title,
    description,
    url,
    siteName: "Toolkitties",
    type: "profile",
    images: [{ url: ogImage, width: 1200, height: 630, alt: "Ahsan Ali, founder and developer of Toolkitties" }],
  },
  twitter: { card: "summary_large_image", title, description, images: [ogImage] },
};

// The name is always bold with an accent underline, never plain text. Dark text keeps it readable in every colour theme.
function Name() {
  return <strong className="font-semibold text-ink underline decoration-moss decoration-2 underline-offset-4">{OWNER}</strong>;
}

// Shows any "Ahsan Ali" inside a plain string with the same highlight (the schema keeps the plain text).
function WithName({ text }: { text: string }) {
  const parts = text.split(OWNER);
  return (
    <>
      {parts.map((part, i) => (
        <span key={i}>
          {part}
          {i < parts.length - 1 ? <Name /> : null}
        </span>
      ))}
    </>
  );
}

const faqs: { q: string; a: string }[] = [
  { q: "Who owns Toolkitties?", a: "Toolkitties is owned by Ahsan Ali, who is also its founder." },
  { q: "Who is the developer?", a: "Ahsan Ali is the developer of Toolkitties. He is a developer and website builder from Pakistan." },
  { q: "Is Toolkitties free?", a: "Yes. Every tool is free to use, with no account, no ads and no paid plan." },
  {
    q: "Are my files uploaded?",
    a: "For the tools that run in the browser, no: your file stays on your device. A few tools download an engine or a model first, or use a public service, and the How it works page lists each one. None of them sends your file to a Toolkitties server.",
  },
  {
    q: "Why does Toolkitties exist?",
    a: "It gives people a free, private place to work on sensitive files without fear, as an alternative to sites that are full of ads or sit behind a paywall. It started in 2026.",
  },
  {
    q: "How can I contact the owner?",
    a: "Message Ahsan Ali on TikTok, Instagram, X or YouTube. He usually replies on TikTok and Instagram within 1 to 2 days. The Contact page has the links.",
  },
];

const promises = [
  { title: "Privacy first", copy: "Privacy comes first whenever I decide how a tool should work." },
  { title: "Trust through plain words", copy: "I say plainly what a tool does, and where it has limits, its page says so." },
  { title: "No leaks from servers", copy: "For the tools that really run in the browser, your file stays on your device, so there is no server copy that could leak." },
  { title: "Free, with no ads and no paid walls", copy: "There is no account, no paid plan and nothing hidden behind payment." },
  { title: "Honest about limits", copy: "If a tool needs a download or an outside service, I say so instead of hiding it." },
  { title: "No hidden uploads for browser tools", copy: "You do not have to take my word for it. The How it works page shows how to check it yourself." },
];

const person = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  "@id": `${url}#profile`,
  url,
  name: title,
  description,
  dateModified: "2026-12-16",
  mainEntity: {
    "@type": "Person",
    "@id": personId,
    name: OWNER,
    jobTitle: ROLE,
    url,
    image: { "@type": "ImageObject", url: photoUrl, width: 800, height: 800 },
    description: "Founder, owner and developer of Toolkitties. Developer and website builder from Pakistan.",
    nationality: { "@type": "Country", name: "Pakistan" },
    alumniOf: {
      "@type": "EducationalOrganization",
      name: "Stars College",
      address: { "@type": "PostalAddress", addressLocality: "Lahore", addressCountry: "PK" },
    },
    worksFor: { "@type": "Organization", "@id": `${SITE_URL}/#organization`, name: "Toolkitties", url: SITE_URL },
    sameAs: SOCIAL_URLS,
  },
};

const organization = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: "Toolkitties",
  url: SITE_URL,
  logo: `${SITE_URL}/icon`,
  foundingDate: "2026",
  founder: { "@type": "Person", "@id": personId, name: OWNER, url },
  sameAs: SOCIAL_URLS,
};

const faqPage = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })),
};

const h2 = "font-display text-2xl font-semibold text-ink md:text-3xl";
const p = "mt-3 text-base leading-7 text-slate";

export default function AboutPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="container-content py-14 md:py-20">
        {[person, organization, faqPage].map((d, i) => (
          <script key={i} type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(d) }} />
        ))}

        <header className="flex flex-col items-center gap-8 md:flex-row-reverse md:items-center md:justify-between md:gap-12">
          <picture className="shrink-0">
            <source
              type="image/webp"
              srcSet="/images/ahsan-ali-400.webp 400w, /images/ahsan-ali.webp 800w"
              sizes="(min-width: 768px) 288px, 240px"
            />
            <img
              src="/images/ahsan-ali.jpg"
              width={800}
              height={800}
              alt="Ahsan Ali, founder and developer of Toolkitties"
              decoding="async"
              className="aspect-square h-60 w-60 rounded-[2rem] border border-ink/15 object-cover shadow-[0_20px_50px_rgba(21,23,26,0.14)] md:h-72 md:w-72"
            />
          </picture>
          <div className="max-w-2xl text-center md:text-left">
            <p className="inline-block rounded-full border border-moss/20 bg-white/60 px-4 py-1.5 text-sm font-medium text-moss">About</p>
            <h1 className="mt-4 font-display text-5xl font-bold leading-[1.05] text-ink md:text-7xl"><span className="border-b-[6px] border-moss pb-1">Ahsan Ali</span></h1>
            <p className="mt-4 text-xl font-semibold text-ink md:text-2xl">Founder, owner and developer of Toolkitties</p>
            <p className="mt-1 text-base text-slate md:text-lg">Developer and website builder from Pakistan</p>
            <SocialIcons className="mt-6 justify-center md:justify-start" />
          </div>
        </header>

        <section className="mt-16 max-w-3xl" aria-labelledby="who">
          <h2 id="who" className={h2}>Who is behind Toolkitties</h2>
          <p className={p}>
            I am <Name />, the founder, owner and developer of Toolkitties. I am a developer and website builder from Pakistan, and I started
            Toolkitties in 2026. I run the site myself, so there is one person to ask when something is wrong or missing.
          </p>
        </section>

        <section className="mt-12 max-w-3xl" aria-labelledby="background">
          <h2 id="background" className={h2}>My background</h2>
          <p className={p}>
            My education is an FSc in Pre-Medical at Stars College, Lahore, Pakistan. I am also a Hafiz-e-Quran, someone who has memorised the Holy
            Qur&apos;an. Today I work as a developer and website builder, and Toolkitties is the project I run.
          </p>
        </section>

        <section className="mt-12 max-w-3xl" aria-labelledby="why">
          <h2 id="why" className={h2}>Why I started Toolkitties in 2026</h2>
          <p className={p}>
            I wanted a place where people can work on sensitive files without fear. A lot of websites that offer simple tools are boring to use,
            full of ads, or locked behind a payment. I wanted a free alternative that respects the person using it.
          </p>
          <p className={p}>
            That starts with trust. If a tool asks you to open a contract, an ID scan or a medical report, you should be able to see what happens to
            it. So the site explains how it works, says where a tool has limits, and shows you how to check the claims yourself.
          </p>
        </section>

        <section className="mt-12" aria-labelledby="promise">
          <h2 id="promise" className={h2}>What I promise</h2>
          <ul className="mt-5 grid gap-4 sm:grid-cols-2">
            {promises.map((x) => (
              <li key={x.title} className="rounded-[24px] border border-ink/[0.06] bg-white/70 p-6 shadow-[0_8px_30px_rgba(21,23,26,0.03)] backdrop-blur">
                <h3 className="font-display text-lg font-semibold text-ink">{x.title}</h3>
                <p className="mt-1.5 text-sm leading-6 text-slate">{x.copy}</p>
              </li>
            ))}
          </ul>
          <p className={`${p} max-w-3xl`}>
            You can verify the browser claim in a few minutes: the <Link href="/how-it-works" className="bl-link">How it works</Link> page shows which
            outside services a tool may contact and how to watch your own browser.
          </p>
        </section>

        <section className="mt-12 max-w-3xl" aria-labelledby="browser">
          <h2 id="browser" className={h2}>Which tools run only in your browser, and which do not</h2>
          <p className={p}>
            Most of the {TOOL_COUNT} tools process your file entirely inside your browser, and nothing you open is sent to a Toolkitties server. A few tools
            need to download something or contact an outside service first, and it is better to say so plainly:
          </p>
          <ul className="mt-3 grid gap-2 text-base leading-7 text-slate">
            <li>The text recognition (OCR) tools download their recognition engine and English language data the first time you use them.</li>
            <li>PDF question answering downloads a small language model the first time you use it.</li>
            <li>The Invoice Generator asks a public exchange-rate service for current currency rates.</li>
            <li>The file-sharing tool connects two browsers through a public broker. The file itself is encrypted between the two browsers.</li>
          </ul>
          <p className={p}>None of these sends the document you chose to a Toolkitties server.</p>
        </section>

        <section className="mt-12 max-w-3xl" aria-labelledby="faq">
          <h2 id="faq" className={h2}>Frequently asked questions</h2>
          <dl className="mt-5 grid gap-5">
            {faqs.map((f) => (
              <div key={f.q} className="rounded-[20px] border border-ink/[0.06] bg-white/70 p-5">
                <dt className="font-display text-lg font-semibold text-ink">{f.q}</dt>
                <dd className="mt-1.5 text-base leading-7 text-slate"><WithName text={f.a} /></dd>
              </div>
            ))}
          </dl>
        </section>

        <section className="mt-14 max-w-3xl rounded-3xl bg-ink p-8 text-paper" aria-labelledby="reach">
          <h2 id="reach" className="font-display text-2xl font-semibold md:text-3xl">Reach me</h2>
          <p className="mt-3 text-base leading-7 text-paper/80">
            The quickest way is a direct message on TikTok or Instagram, where I usually reply within 1 to 2 days. I am also on X and YouTube.
            To report a bug, suggest a tool or ask for a correction, see the <Link href="/contact" className="underline hover:no-underline">Contact page</Link>.
          </p>
          <SocialIcons variant="buttons" className="mt-5" />
        </section>

        <nav aria-label="Related pages" className="mt-10 flex flex-wrap gap-3 text-sm font-semibold">
          <Link href="/how-it-works" className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-ink hover:border-moss hover:text-moss">How it works</Link>
          <Link href="/privacy" className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-ink hover:border-moss hover:text-moss">Privacy</Link>
          <Link href="/contact" className="rounded-full border border-ink/15 bg-white px-5 py-2.5 text-ink hover:border-moss hover:text-moss">Contact</Link>
        </nav>
      </main>
      <Footer />
    </>
  );
}
