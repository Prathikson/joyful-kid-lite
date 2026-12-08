// SERVER ONLY. Reads payment settings from environment variables (see .env.example).
import type { CardLink, PayOptions } from "./pay-format";

const env = (k: string) => (process.env[k] ?? "").trim();
const on = (k: string, fallback = false) => (env(k) ? /^(1|true|yes)$/i.test(env(k)) : fallback);

export const testMode = () => on("PAYMENT_TEST_MODE", false);
export const contact = () => ({ email: env("CONTACT_EMAIL") || "hello@example.com", whatsapp: env("CONTACT_WHATSAPP") });

const safeUrl = (u: string) => {
  try {
    const x = new URL(u);
    const hosts = (env("PAYMENT_LINK_HOSTS") || "brand.priyankamumma.com").split(",").map((h) => h.trim().toLowerCase());
    return x.protocol === "https:" && !x.username && hosts.includes(x.hostname);
  } catch { return false; }
};

/** Every currency named in PAYMENT_CURRENCIES that has a valid link and amount. */
export function cardLinks(test = testMode()): CardLink[] {
  const out: CardLink[] = [];
  for (const cur of (env("PAYMENT_CURRENCIES") || "CAD,INR").split(",").map((c) => c.trim().toUpperCase()).filter(Boolean)) {
    const p = test ? `PAY_TEST_${cur}` : `PAY_${cur}`;
    const amount = Number(env(`${p}_AMOUNT`));
    const url = env(`${p}_URL`);
    if (!/^[A-Z]{3}$/.test(cur) || !Number.isFinite(amount) || amount <= 0 || !safeUrl(url)) continue;
    const countries = (env(`PAY_${cur}_COUNTRIES`) || (cur === "INR" ? "IN" : cur === "USD" ? "US" : "")).split(",").map((c) => c.trim().toUpperCase()).filter(Boolean);
    out.push({ currency: cur, amount, url, countries, label: env(`PAY_${cur}_LABEL`) || cur });
  }
  return out;
}

export const defaultCurrency = () => env("DEFAULT_CURRENCY").toUpperCase() || "CAD";

export function upi(test = testMode()) {
  const id = env("UPI_ID");
  const amount = Number(env(test ? "UPI_TEST_AMOUNT" : "UPI_AMOUNT"));
  if (!on("UPI_ENABLED", true) || !/^[A-Za-z0-9._-]{2,}@[A-Za-z0-9.-]{2,}$/.test(id) || !(amount > 0)) return null;
  return { id, name: env("UPI_NAME") || "Raising a Joyful Kid", amount };
}

export function pickCurrency(links: CardLink[], country: string | null) {
  if (country === "IN") return "INR"; // India never falls back to the Canadian price
  return (links.find((l) => country && l.countries.includes(country)) ?? links.find((l) => l.currency === defaultCurrency()) ?? links[0])?.currency ?? "";
}

/** Vercel adds x-vercel-ip-country at its edge. In test mode (or local dev) ?country=XX overrides it. */
/** Local development only: Vercel's header doesn't exist on your computer, so ask a free lookup service for the country of your public IP. */
async function devLookup(): Promise<string | null> {
  if (process.env.NODE_ENV === "production") return null;
  try {
    const r = await fetch("https://api.country.is/", { signal: AbortSignal.timeout(2500), cache: "no-store" });
    const c = String((await r.json()).country ?? "").toUpperCase();
    return /^[A-Z]{2}$/.test(c) ? c : null;
  } catch { return null; }
}

export function visitorCountry(req: Request): string | null {
  const allowOverride = testMode() || process.env.NODE_ENV !== "production";
  const asked = allowOverride ? new URL(req.url).searchParams.get("country")?.toUpperCase() : null;
  const raw = asked || (process.env.NODE_ENV !== "production" ? env("DEV_COUNTRY") : "") || req.headers.get("x-vercel-ip-country") || "";
  return /^[A-Z]{2}$/.test(raw) && raw !== "XX" ? raw : null;
}

export async function payOptions(req: Request): Promise<PayOptions> {
  const test = testMode();
  const links = cardLinks(test);
  const country = visitorCountry(req) ?? (await devLookup());
  const u = upi(test);
  const selected = pickCurrency(links, country);
  return { country, testMode: test, selected, links, upi: country === "IN" ? u : null, contact: contact() };
}

/** For the price on the home page and menu bar. */
export function fromPrice(): { amount: number; currency: string } | null {
  const links = cardLinks();
  const l = links.find((x) => x.currency === defaultCurrency()) ?? links[0];
  return l ? { amount: l.amount, currency: l.currency } : null;
}
