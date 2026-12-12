import type { MetadataRoute } from "next";
import { allTools, findTool } from "@/lib/tools-data";
import { toolVariants } from "@/lib/tool-variants";
import { allPosts, pillars } from "@/lib/blog";
import { locales } from "@/lib/i18n/config";
import { toolTranslations } from "@/lib/i18n/tool-translations";

export default function sitemap(): MetadataRoute.Sitemap {
  const base = "https://toolkitties.com";
  const toolRoutes = allTools.map((tool) => ({
    url: `${base}/${tool.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));
  const variantRoutes = toolVariants.map((v) => ({
    url: `${base}/${v.slug}`,
    changeFrequency: "weekly" as const,
    priority: 0.6,
  }));

  const blogRoutes = allPosts.map((p) => ({
    url: `${base}/blog/${p.slug}`,
    lastModified: new Date(p.updated + "T00:00:00Z"),
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  const localeHomeRoutes = locales.map((locale) => ({
    url: `${base}/${locale}`,
    changeFrequency: "weekly" as const,
    priority: 0.7,
  }));

  const localeToolRoutes = locales.flatMap((locale) =>
    Object.entries(toolTranslations)
      .filter(([baseSlug]) => findTool(baseSlug)?.tool.functional)
      .map(([, byLocale]) => byLocale[locale])
      .filter(Boolean)
      .map((t) => ({
        url: `${base}/${locale}/${t.slug}`,
        changeFrequency: "weekly" as const,
        priority: 0.6,
      }))
  );

  return [
    { url: base, changeFrequency: "daily", priority: 1 },
    { url: `${base}/all-tools`, changeFrequency: "weekly", priority: 0.7 },
    { url: `${base}/accessibility`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/refund`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${base}/apps`, changeFrequency: "monthly", priority: 0.6 },
    { url: `${base}/apps/desktop`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/apps/android`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/apps/ios`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${base}/blog`, changeFrequency: "weekly", priority: 0.7 },
    ...pillars.map((p) => ({ url: `${base}/guides/${p.slug}`, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${base}/ilovepdf-alternative-no-limits`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/smallpdf-alternative-free`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${base}/solutions/pdf-file-too-large-to-upload`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/solutions/free-pdf-tool-daily-limit-reached`, changeFrequency: "monthly", priority: 0.7 },
    { url: `${base}/about`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/contact`, changeFrequency: "yearly", priority: 0.4 },
    { url: `${base}/how-it-works`, changeFrequency: "yearly", priority: 0.5 },
    { url: `${base}/privacy`, changeFrequency: "yearly", priority: 0.3 },
    { url: `${base}/terms`, changeFrequency: "yearly", priority: 0.3 },
    ...toolRoutes,
    ...variantRoutes,
    ...blogRoutes,
    ...localeHomeRoutes,
    ...localeToolRoutes,
  ];
}
