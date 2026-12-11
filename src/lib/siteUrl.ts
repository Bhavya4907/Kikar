export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit && explicit.startsWith("http")) {
    return explicit.replace(/\/+$/, "");
  }

  // Only trust Vercel's auto-injected production URL if it is a verified .vercel.app alias
  // (prevents unverified/unowned custom domains in Vercel settings from breaking OG/Twitter cards).
  const prod = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (prod && prod.endsWith(".vercel.app")) {
    return `https://${prod}`;
  }

  return "https://kikkar.vercel.app";
}
