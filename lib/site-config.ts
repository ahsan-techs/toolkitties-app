// One place for the details that appear on the Privacy, Terms and Contact pages.
export const SITE_NAME = "Toolkitties";
export const SITE_URL = "https://toolkitties.com";
export const LAST_UPDATED = "December 11, 2026";
// Same date as LAST_UPDATED, in ISO form for schema.org dateModified fields
// (keep both in sync when this changes).
export const LAST_UPDATED_ISO = "2026-12-11";

// The owner's public profiles. Used for the Contact page, the footer and the sameAs lists in the schema.
export const SOCIAL_LINKS = [
  { name: "TikTok", url: "https://www.tiktok.com/@toolkitties.com" },
  { name: "Instagram", url: "https://www.instagram.com/toolkitties/" },
  { name: "X", url: "https://x.com/Ahsan6648" },
  { name: "YouTube", url: "https://www.youtube.com/@AhsanAli-g8e4x" },
] as const;

export const SOCIAL_URLS: string[] = SOCIAL_LINKS.map((l) => l.url);

// Number of working tools. Keep in step with allTools (checked by the content scripts).
export const TOOL_COUNT = 67;
