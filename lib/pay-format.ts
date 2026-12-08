// Safe to import anywhere (browser or server). No secrets in here.
export interface CardLink { currency: string; amount: number; url: string; label: string; countries: string[] }
export interface PayOptions {
  country: string | null;      // where we think the visitor is (2 letters)
  testMode: boolean;
  selected: string;            // currency chosen for this visitor
  links: CardLink[];           // only links that are set up and safe
  upi: { id: string; name: string; amount: number } | null;
  contact: { email: string; whatsapp: string };
}

export const money = (amount: number, currency: string) =>
  new Intl.NumberFormat(currency === "INR" ? "en-IN" : "en-US", { style: "currency", currency, maximumFractionDigits: 2, minimumFractionDigits: Number.isInteger(amount) ? 0 : 2 }).format(amount);

/** Countries offered in the test-mode picker. */
export const TEST_COUNTRIES: [string, string][] = [["IN", "India"], ["CA", "Canada"], ["US", "United States"], ["GB", "United Kingdom"], ["AU", "Australia"], ["AE", "UAE"], ["SG", "Singapore"], ["DE", "Germany"]];
