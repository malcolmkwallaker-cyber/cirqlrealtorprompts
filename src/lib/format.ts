const WORD_OVERRIDES: Record<string, string> = {
  cma: "CMA",
  fsbo: "FSBO",
  mls: "MLS",
  seo: "SEO",
  faq: "FAQ",
  ai: "AI",
  gbp: "GBP",
};

/** Turns a dev-style slug ("listing-description-writer") into a human title. */
export function humanize(slug: string): string {
  return slug
    .split("-")
    .map((word) => WORD_OVERRIDES[word] ?? word.charAt(0).toUpperCase() + word.slice(1))
    .join(" ");
}

export function formatMinutes(minutes: number): string {
  if (minutes < 60) return `~${minutes} min saved`;
  const hours = Math.round((minutes / 60) * 10) / 10;
  return `~${hours} hr saved`;
}

export function initials(name: string): string {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((p) => p[0]?.toUpperCase())
    .join("");
}

export function timeAgo(iso: string): string {
  const diffMs = Date.now() - new Date(iso).getTime();
  const mins = Math.floor(diffMs / 60000);
  if (mins < 1) return "just now";
  if (mins < 60) return `${mins}m ago`;
  const hours = Math.floor(mins / 60);
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days}d ago`;
  return new Date(iso).toLocaleDateString();
}
