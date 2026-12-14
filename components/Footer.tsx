import Link from "next/link";
import { SOCIAL_LINKS } from "@/lib/site-config";
import { allTools, toolGroups } from "@/lib/tools-data";
import { locales, localeLabels } from "@/lib/i18n/config";

// The footer lists every tool, grouped like the home page, with its icon. Real links to every
// tool page also help search engines find and understand all of them.
const toolCount = allTools.filter((t) => t.functional).length;

// Every figure here is one already shown and verified elsewhere on the site (same
// toolCount the rest of the footer uses, same locales list the language pages are
// built from) — nothing invented just to fill out a trust-badge row.
const trustBadges = [
  { icon: "🛠️", text: `${toolCount}+ free tools` },
  { icon: "🔒", text: "Files never uploaded" },
  { icon: "🌍", text: `${locales.length + 1} languages` },
  { icon: "🚫", text: "No ads, no tracking" },
];

export default function Footer() {
  return (
    <footer className="border-t border-ink/10 bg-white py-14">
      <div className="container-content">
        <div className="max-w-md">
          <div className="flex items-center gap-2">
            <svg width="26" height="26" viewBox="0 0 26 26" fill="none" aria-hidden="true">
              <rect x="2" y="2" width="9" height="9" rx="2" stroke="#15171A" strokeWidth="2" />
              <rect x="15" y="2" width="9" height="9" rx="2" fill="#1F5C4C" />
              <rect x="2" y="15" width="9" height="9" rx="2" fill="#C7862B" />
              <rect x="15" y="15" width="9" height="9" rx="2" stroke="#15171A" strokeWidth="2" />
            </svg>
            <span className="font-display text-lg font-semibold">Toolkitties</span>
          </div>
          <p className="mt-3 text-sm text-slate">
            {toolCount} free everyday tools that run entirely in your browser. No signup, no login, no waiting.
          </p>
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            {trustBadges.map((b) => (
              <li key={b.text} className="flex items-center gap-1.5 text-xs font-medium text-ink/70">
                <span aria-hidden="true">{b.icon}</span>
                {b.text}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5">
          {toolGroups.map((group) => (
            <nav key={group.id} aria-label={group.title}>
              <p className="font-display text-sm font-semibold text-ink">{group.title}</p>
              <ul className="mt-3 flex flex-col gap-1.5">
                {group.tools.map((tool) => (
                  <li key={tool.slug}>
                    <Link href={`/${tool.slug}`} className="group inline-flex items-center gap-2 py-0.5 text-sm text-slate transition hover:text-moss">
                      <span aria-hidden="true" className="flex h-6 w-6 flex-none items-center justify-center rounded-md bg-moss/10 text-sm transition group-hover:bg-moss/20">
                        {tool.icon}
                      </span>
                      <span>{tool.name}</span>
                      {!tool.functional && <span className="rounded bg-sand px-1.5 py-0.5 text-[10px] font-medium text-slate/80">Coming Soon</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 grid gap-x-8 gap-y-8 border-t border-ink/10 pt-8 sm:grid-cols-3">
          <nav aria-label="Guides">
            <p className="font-display text-sm font-semibold text-ink">Guides</p>
            <ul className="mt-3 flex flex-col gap-1.5 text-sm text-slate">
              <li><Link href="/guides/pdf" className="hover:text-moss">PDF guide</Link></li>
              <li><Link href="/guides/images" className="hover:text-moss">Image guide</Link></li>
              <li><Link href="/guides/business" className="hover:text-moss">Business guide</Link></li>
              <li><Link href="/guides/writing" className="hover:text-moss">Writing guide</Link></li>
              <li><Link href="/guides/privacy" className="hover:text-moss">Privacy guide</Link></li>
            </ul>
          </nav>
          <nav aria-label="Compare">
            <p className="font-display text-sm font-semibold text-ink">Compare</p>
            <ul className="mt-3 flex flex-col gap-1.5 text-sm text-slate">
              <li><Link href="/ilovepdf-alternative-no-limits" className="hover:text-moss">iLovePDF alternative</Link></li>
              <li><Link href="/smallpdf-alternative-free" className="hover:text-moss">Smallpdf alternative</Link></li>
              <li><Link href="/blog/pdf24-vs-toolkitties" className="hover:text-moss">PDF24 compared</Link></li>
              <li><Link href="/blog/dochub-alternative-no-monthly-limit" className="hover:text-moss">DocHub alternative</Link></li>
              <li><Link href="/blog/camscanner-alternative-free-no-watermark" className="hover:text-moss">CamScanner alternative</Link></li>
              <li><Link href="/blog/free-pdf-tool-limits-compared" className="hover:text-moss">PDF tool limits compared</Link></li>
            </ul>
          </nav>
          <nav aria-label="Help">
            <p className="font-display text-sm font-semibold text-ink">Help</p>
            <ul className="mt-3 flex flex-col gap-1.5 text-sm text-slate">
              <li><Link href="/solutions/free-pdf-tool-daily-limit-reached" className="hover:text-moss">Hit a daily limit?</Link></li>
              <li><Link href="/solutions/pdf-file-too-large-to-upload" className="hover:text-moss">PDF too large to upload</Link></li>
            </ul>
          </nav>
        </div>
      </div>

      <div className="container-content mt-12 border-t border-ink/10 pt-6">
        <nav aria-label="Other languages" className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-slate">
          <span className="font-semibold text-ink/70">Also available in:</span>
          <Link href="/" className="font-semibold text-moss">English</Link>
          {locales.map((l) => (
            <Link key={l} href={`/${l}`} className="hover:text-moss">
              {localeLabels[l].native}
            </Link>
          ))}
        </nav>
      </div>

      <div className="container-content mt-6 flex flex-col items-center justify-between gap-3 border-t border-ink/10 pt-6 text-xs text-slate md:flex-row">
        <p>© {new Date().getFullYear()} Toolkitties. Built by <Link href="/about" className="font-medium text-ink hover:text-moss">Ahsan Ali</Link>. All files are processed locally in your browser.</p>
        <nav aria-label="Social profiles" className="flex flex-wrap justify-center gap-x-5 gap-y-2 font-medium text-ink">
          {SOCIAL_LINKS.map((l) => (
            <a key={l.name} href={l.url} target="_blank" rel="noopener noreferrer" className="hover:text-moss">{l.name}</a>
          ))}
        </nav>
        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-5 gap-y-2">
          <Link href="/#free" className="hover:text-moss">Free forever</Link>
          <Link href="/apps" className="hover:text-moss">Get the app</Link>
          <Link href="/all-tools" className="hover:text-moss">All tools</Link>
          <Link href="/blog" className="hover:text-moss">Guides</Link>
          <Link href="/about" className="hover:text-moss">About</Link>
          <Link href="/accessibility" className="hover:text-moss">Accessibility</Link>
          <Link href="/how-it-works" className="hover:text-moss">How it works</Link>
          <Link href="/privacy" className="hover:text-moss">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-moss">Terms of Service</Link>
          <Link href="/contact" className="hover:text-moss">Contact</Link>
        </nav>
      </div>
    </footer>
  );
}
