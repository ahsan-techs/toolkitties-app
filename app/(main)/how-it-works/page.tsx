import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { SITE_URL } from "@/lib/site-config";

const title = "How Toolkitties Works and How to Check It | Toolkitties";
const description = "Toolkitties runs its tools in your browser. See what that means, which outside services some tools contact, and how to check it yourself in DevTools.";
const url = `${SITE_URL}/how-it-works`;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, siteName: "Toolkitties", type: "website", images: [{ url: "/og/home.png", width: 1200, height: 630, alt: "How Toolkitties works" }] },
  twitter: { card: "summary_large_image", title, description, images: ["/og/home.png"] },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  name: title,
  description,
  url,
  isPartOf: { "@type": "WebSite", name: "Toolkitties", url: SITE_URL },
  author: { "@type": "Person", "@id": `${SITE_URL}/about#ahsan-ali`, name: "Ahsan Ali", url: `${SITE_URL}/about` },
  dateModified: "2026-12-11",
};

const contacts = [
  ["Toolkitties and its host (Vercel)", "Every page you open", "Your IP address and normal request details, as with any website", "No"],
  ["Exchange-rate service (open.er-api.com)", "Invoice Generator, when it loads currency rates", "A request for rates. It contains no invoice details", "No"],
  ["jsDelivr content network (cdn.jsdelivr.net)", "First use of the OCR tools and of PDF question answering", "Your IP address and browser details, while your browser downloads engine and language files", "No"],
  ["Hugging Face (huggingface.co)", "First use of PDF question answering", "Your IP address and browser details, while your browser downloads a small language model", "No"],
  ["PeerJS broker (0.peerjs.com), a Google STUN server (stun.l.google.com) and PeerJS relays (turn.peerjs.com)", "The file-sharing tool, to connect two browsers", "Connection details. The relays only carry traffic that the browsers have already encrypted", "No, the file is encrypted by the browsers (WebRTC)"],
  ["Lemon Squeezy", "Only if you click a support-plan link and leave the site", "Whatever you enter on their checkout page", "No"],
  ["Email delivery service", "Only when the contact form is available and you press send", "Your message and the reply address you chose to type", "No"],
];

export default function HowItWorksPage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="container-content py-14 md:py-20">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
        <article className="mx-auto max-w-3xl">
          <header>
            <p className="inline-block rounded-full border border-moss/20 bg-white/60 px-4 py-1.5 text-sm font-medium text-moss">How it works</p>
            <h1 className="mt-4 font-display text-4xl font-semibold leading-tight text-ink md:text-5xl">
              How Toolkitties works, and how to check it yourself
            </h1>
            <p className="mt-4 text-base leading-7 text-slate md:text-lg">
              Toolkitties is built and run by <Link href="/about" className="bl-link">Ahsan Ali</Link>. Its tools run in your browser, so the files you open stay on your device. This page explains what that means, lists the outside services that some tools contact, and shows how to confirm it with your own browser instead of taking our word for it.
            </p>
          </header>

          <section className="mt-12" aria-labelledby="what">
            <h2 id="what" className="font-display text-2xl font-semibold text-ink">What &quot;runs in your browser&quot; means</h2>
            <p className="mt-3 text-base leading-7 text-slate">
              When you open a tool, our host sends your browser the page and the tool&apos;s code, like any website. After that, the work is done by that code on your own computer or phone. Your browser reads the file you choose, JavaScript or WebAssembly processes it in memory, and the result is handed back to you as a download. There is no step where the file is posted to a Toolkitties server.
            </p>
            <p className="mt-3 text-base leading-7 text-slate">
              The site has no accounts, no analytics and no advertising, and its fonts are served from the same site, so a page view does not ask a font service for anything.
            </p>
          </section>

          <section className="mt-12" aria-labelledby="contacts">
            <h2 id="contacts" className="font-display text-2xl font-semibold text-ink">What your browser does contact</h2>
            <p className="mt-3 text-base leading-7 text-slate">
              Running in the browser does not mean making no network requests at all. This is the full list we found by reading the code and the default settings of the libraries it uses, on 11 December 2026. None of these receives your file or the text you type.
            </p>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-ink/10 bg-white/70">
              <table className="min-w-[44rem] w-full border-collapse text-left text-sm">
                <thead className="bg-ink/[0.04] text-ink">
                  <tr>
                    <th className="px-4 py-3 font-semibold">Service</th>
                    <th className="px-4 py-3 font-semibold">When</th>
                    <th className="px-4 py-3 font-semibold">What it can see</th>
                    <th className="px-4 py-3 font-semibold">Your file?</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-ink/10 text-slate">
                  {contacts.map((r) => (
                    <tr key={r[0]}>
                      {r.map((c, i) => <td key={i} className="px-4 py-3 align-top">{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-base leading-7 text-slate">
              The library defaults come from tesseract.js 7.0.0 (OCR), @xenova/transformers 2.17.2 (question answering) and PeerJS 1.5.5 (file sharing). A later version could change them, which is why the browser check below is the final word. If you see a request that is not on this list, please report it on the <Link href="/contact" className="bl-link">contact page</Link>.
            </p>
          </section>

          <section className="mt-12" aria-labelledby="check">
            <h2 id="check" className="font-display text-2xl font-semibold text-ink">Check it yourself with DevTools</h2>
            <ol className="mt-4 grid gap-3 text-base leading-7 text-slate">
              <li><strong className="font-semibold text-ink">1. Open the tool</strong> in Chrome, Edge or Firefox, for example Merge PDF.</li>
              <li><strong className="font-semibold text-ink">2. Open DevTools</strong> with F12 (on a Mac, Option + Command + I) and click the Network tab.</li>
              <li><strong className="font-semibold text-ink">3. Clear the list</strong> with the clear button, and tick &quot;Preserve log&quot;.</li>
              <li><strong className="font-semibold text-ink">4. Add your file and run the tool</strong> as you normally would.</li>
              <li><strong className="font-semibold text-ink">5. Read the list.</strong> A tool that uploads a file shows a request with the method POST or PUT whose size is about the size of your file. Click any request and check &quot;Request Payload&quot; or the size column. For a tool that runs locally you will not find one.</li>
              <li><strong className="font-semibold text-ink">6. Expect downloads on first use of some tools.</strong> The OCR and question-answering tools fetch their engine or model with GET requests the first time. Those are downloads into your browser, and the files you chose are not in them.</li>
            </ol>
          </section>

          <section className="mt-12" aria-labelledby="limits">
            <h2 id="limits" className="font-display text-2xl font-semibold text-ink">What this page does not promise</h2>
            <p className="mt-3 text-base leading-7 text-slate">
              Our host keeps normal access logs, and the outside services above keep their own. We cannot see what your browser extensions do. And if you type a secret into a tool and then copy it into another website, that is outside what any tool can protect. The <Link href="/privacy" className="bl-link">privacy policy</Link> covers the legal side, and <Link href="/blog/are-online-pdf-tools-safe" className="bl-link">Are online PDF tools safe?</Link> explains the difference between upload-based and browser-based tools.
            </p>
          </section>
        </article>
      </main>
      <Footer />
    </>
  );
}
