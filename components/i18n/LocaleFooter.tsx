import { localeLabels, type Locale } from "@/lib/i18n/config";
import { uiStrings } from "@/lib/i18n/ui-translations";
import Link from "next/link";
import SocialIcons from "@/components/SocialIcons";

export default function LocaleFooter({ locale }: { locale: Locale }) {
  const t = uiStrings[locale];
  const dir = localeLabels[locale].dir;

  return (
    <footer className="border-t border-ink/10 bg-white py-10" dir={dir}>
      <div className="container-content flex flex-col items-center gap-2 text-center">
        <span className="font-display text-base font-semibold">Toolkitties</span>
        <p className="max-w-md text-sm text-slate">{t.footerTagline}</p>
        <p className="mt-4 text-xs text-slate">© {new Date().getFullYear()} Toolkitties. {t.footerCopyright}</p>
        <p className="text-xs text-slate" dir="ltr">Built by <Link href="/about" className="font-semibold text-ink underline decoration-moss underline-offset-2 hover:decoration-2">Ahsan Ali</Link>, founder of Toolkitties.</p>
        <SocialIcons className="mt-3 justify-center" />
      </div>
    </footer>
  );
}
