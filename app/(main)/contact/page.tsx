import type { Metadata } from "next";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ContactForm from "@/components/ContactForm";
import { SITE_URL } from "@/lib/site-config";

const title = "Contact and Feedback | Toolkitties";
const description = "Report a broken tool, suggest a new one or ask for a correction on Toolkitties. Here is what to include so the message is useful.";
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
  { icon: "🛠️", title: "Report a problem", copy: "Say which tool, what you did and what went wrong. The browser and device you use help a lot." },
  { icon: "💡", title: "Suggest a tool", copy: "Missing something you use every day? Describe the job you want done and what you do today instead." },
  { icon: "✅", title: "Request a correction", copy: "If a page has a wrong or out-of-date fact, name the page and the line, and link to the source if you have one." },
];

// The form is shown only when the delivery settings exist (set in the hosting dashboard, never in code).
// If they are missing the page says so instead of showing a form that cannot work.
const formEnabled = Boolean(process.env.RESEND_API_KEY && process.env.CONTACT_TO_EMAIL && process.env.CONTACT_FROM_EMAIL);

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
            Toolkitties is built and run by Ahsan Ali. Bug reports, tool requests and corrections all make the tools better, and each one is read.
          </p>
        </header>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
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

        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1fr)_20rem]">
          <section id="feedback" aria-labelledby="feedback-title" className="scroll-mt-24 rounded-[24px] border border-ink/[0.06] bg-white/70 p-6 shadow-[0_8px_30px_rgba(21,23,26,0.03)] backdrop-blur md:p-9">
            <h2 id="feedback-title" className="font-display text-2xl font-semibold text-ink">
              Send a message
            </h2>
            {formEnabled ? (
              <>
                <p className="mb-6 mt-2 text-sm text-slate">
                  Your message goes straight to the site owner. It is not stored on this site, and no tracking or CAPTCHA service is used. See the <a className="font-semibold text-moss underline" href="/privacy">privacy policy</a> for the delivery details.
                </p>
                <ContactForm />
              </>
            ) : (
              <p className="mt-3 text-sm leading-6 text-slate">
                The contact form is not available at the moment. When it returns it will appear here. Until then, the
                <a className="mx-1 font-semibold text-moss underline" href="/about">About page</a>
                explains who runs the site, and the
                <a className="mx-1 font-semibold text-moss underline" href="/how-it-works">How it works page</a>
                explains how to check for yourself what each tool does with your files.
              </p>
            )}
          </section>

          <aside className="grid content-start gap-5">
            <div className="rounded-3xl bg-ink p-7 text-paper">
              <h2 className="font-display text-lg font-semibold">What to include</h2>
              <ul className="mt-3 grid gap-2 text-sm text-paper/80">
                <li>The tool or page address.</li>
                <li>What you expected and what happened.</li>
                <li>Your browser and device, for a bug.</li>
                <li>A link to a source, for a correction.</li>
              </ul>
            </div>
            <div className="rounded-[24px] border border-ink/[0.06] bg-white/70 p-7 shadow-[0_8px_30px_rgba(21,23,26,0.03)] backdrop-blur">
              <h2 className="font-display text-lg font-semibold text-ink">Please keep files private</h2>
              <p className="mt-2 text-sm leading-6 text-slate">
                You never need to send a file to get help. Describe the problem in words, and never include passwords or
                personal documents.
              </p>
            </div>
          </aside>
        </div>
      </main>
      <Footer />
    </>
  );
}
