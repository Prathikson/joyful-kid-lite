// All editable marketing copy lives here. Replace the drafts with Priyanka's own words.
export const SITE = {
  name: "Raising a Joyful Kid",
  host: "Priyanka Mumma",
  fullName: "Raising a Joyful Kid with Priyanka Mumma",
  description:
    "Book a private 1-hour parenting call with Priyanka Mumma. Talk through meltdowns, screen time, sleep, siblings or school worries and leave with a gentle plan.",
  url: process.env.SITE_URL || "http://localhost:3000",
  email: process.env.CONTACT_EMAIL || "hello@example.com", // server pages only; the checkout gets its own copy from /api/pay-options
  instagram: "",
  youtube: "",
  /** Priyanka's own photo in /public (e.g. "/priyanka.jpg"). Other photos: lib/images.ts */
  portrait: "",
};

export const BIO = [
  "Hi, I'm Priyanka. I created Raising a Joyful Kid for parents who love their children fiercely and still have days that feel loud, rushed and confusing.",
  "On our call you can say it exactly as it is. We look at what is really happening, and shape small steps that fit your family, without guilt and without perfection.",
];

/** Short factual credentials. Shown only when filled in. */
export const CREDENTIALS: string[] = [];

export const TOPICS = [
  { emoji: "🌋", title: "Big meltdowns", text: "Tantrums, anger and tears that seem to come from nowhere.", tone: "bg-peach" },
  { emoji: "👂", title: "Not listening", text: "Repeating yourself, power struggles and daily pushback.", tone: "bg-sky" },
  { emoji: "📱", title: "Screen time", text: "Limits that hold without a fight every evening.", tone: "bg-lilac" },
  { emoji: "🌙", title: "Sleep & routines", text: "Calmer bedtimes and less rushed mornings.", tone: "bg-butter" },
  { emoji: "🧸", title: "Sibling squabbles", text: "Fairness, sharing and helping each child feel seen.", tone: "bg-blush" },
  { emoji: "🎒", title: "School & confidence", text: "Worries, shyness, focus and friendships.", tone: "bg-mint" },
];

export const HOUR = [
  { time: "0–15 min", title: "We listen", text: "Tell your story. What happens, when, and what you have already tried." },
  { time: "15–35 min", title: "We understand", text: "Look underneath the behaviour at needs, triggers and patterns." },
  { time: "35–55 min", title: "We plan", text: "Choose a few realistic things to try, with words you can actually use." },
  { time: "55–60 min", title: "We wrap up", text: "Recap your next steps and any last questions." },
];

export const FAQS = [
  { q: "What do I get when I book?", a: "One private 60-minute online call with Priyanka. After you pay, we email you a link to choose your time." },
  { q: "Do I need an account?", a: "No. Pick how you want to pay, pay, and send us the confirmation. We email you a booking link once we see the payment." },
  { q: "Why does my price show in my own currency?", a: "We guess your region from your browser settings. You can switch region yourself before paying, and you always see the amount first." },
  { q: "Does one payment cover more than one call?", a: "Each payment covers one 1-hour call." },
  { q: "Should my child join?", a: "The call is designed for parents and caregivers. You don't need your child with you." },
  { q: "Is this therapy or medical advice?", a: "No. It is parenting guidance. For concerns about your child's health or development, please speak with a qualified professional." },
];

/** The one thing for sale. Prices and links are in lib/payments.ts. */
export const PRODUCT = {
  name: "1-Hour Private Parenting Call",
  minutes: 60,
  features: [
    "60 minutes, one-on-one, online",
    "Focused entirely on your child and your family",
    "You choose the time once payment is confirmed",
    "A gentle, practical plan to take away",
  ],
};
