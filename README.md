# Raising a Joyful Kid: Lite

A one-page website. No database, no admin, no cookies, no tracking. The only server code is one tiny function that reads the visitor's country and your environment variables.
Payments use the Mastermind.com payment links, plus an optional UPI QR for India.
(The advanced version with admin, database and Stripe/Razorpay is the separate `joyful-kid` project.)

## Pages
- `/` one page: hero, topics, about, photos, how the hour works, parent stories, booking, FAQ
- `/booking` the same checkout box on its own page (good for a link in Instagram bios)
- `/privacy`, `/terms`, `/refunds`

## Where to change things
| What | Where |
|---|---|
| Payment links, amounts, UPI ID, test mode, contact email, site address | **Environment variables** (`.env.example` lists every one) |
| Testimonials | `lib/testimonials.ts` (empty = labelled sample cards) |
| Text, topics, FAQ | `lib/content.ts` |
| Photos (url, alt, name, credit) | `lib/images.ts` |
| Legal text | `app/privacy`, `app/terms`, `app/refunds` |

## Go live (Vercel)
1. Push to GitHub and import the project in Vercel (build settings are automatic).
2. Project > Settings > Environment Variables: add everything from `.env.example`.
   Real links go in `PAY_CAD_URL` and `PAY_INR_URL`. Amounts must match what each link charges.
3. Set `PAYMENT_TEST_MODE=false` for Production. Redeploy (changing a variable needs a redeploy).
4. Local: `.env.local` is already included with test settings (it is the same as `.env.example`). Then `npm install` and `npm run dev`.

## Country detection and testing
- Vercel adds the visitor's country (`x-vercel-ip-country`). The tiny function `/api/pay-options` reads it and
  returns that visitor's options. India gets the INR link and UPI; everyone else gets the link for their own
  currency if you set one (`PAYMENT_CURRENCIES`, `PAY_USD_*` and so on), otherwise `DEFAULT_CURRENCY` (CAD).
  India never falls back to the CAD price.
- **Test mode** (`PAYMENT_TEST_MODE=true`): a yellow box shows the detected country and a "Pretend I'm in..." picker,
  and `/booking?country=IN` style overrides work in the API. Both are switched off when test mode is false.
  On your own computer there is no Vercel header, so the country is looked up from your public IP automatically (development only). `DEV_COUNTRY=IN` forces one.
- Visitors can still switch region with the buttons if the guess is wrong.
- The country is read per request and not stored. No cookies, no logs of our own.

## How payment works
- **Card:** the visitor opens your Mastermind payment page in a new tab and pays there. Amount is fixed by the link.
- **Other countries:** see the Canada link unless you add a link for their currency.
- **UPI (India only):** shows a QR (drawn in the browser) and an "Open my UPI app" button. The buyer then emails
  their 12-digit UTR. **Nothing confirms automatically.** You check your bank app and send the booking link by hand.
  Anyone can type a number, so never send a booking link on a UTR alone.
- Because there is no backend, the site cannot tell whether anyone paid. Card payments are visible in Mastermind.
  Use Mastermind's own workflows for emailing the booking link after a card payment.

## Test it
With `PAYMENT_TEST_MODE=true`, use the "Pretend I'm in" picker to check India, Canada and others. Test payments are real money; refund card tests in Mastermind.
