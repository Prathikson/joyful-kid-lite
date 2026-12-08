import Legal from "@/components/Legal";
import { SITE } from "@/lib/content";
export const metadata = { title: "Privacy Policy" };
export default function Page() {
  return <Legal title="Privacy Policy" sections={[
    ['This website', "This website does not use cookies, analytics or advertising trackers, and it has no database or accounts. To show the right price and payment options, our host (Vercel) tells our site which country your connection is in. We use it for that moment only and do not store it."],
    ['Paying by card', "You pay on a secure payment page run by Mastermind.com. They collect your name, email and payment details under their own privacy policy. We receive a payment notice from them with your name, email and amount."],
    ['Paying by UPI', "The UPI QR code is drawn inside your browser. When you email or message us your UTR number and name, we use them only to find your payment and arrange your call. UPI payments are processed by your UPI app and bank."],
    ['Photos and fonts', "Some photos load from Unsplash, so Unsplash can see your IP address when they load. Fonts are served from this website."],
    ['Your choices', "You can ask us to access, correct or delete the information we hold about you."],
    ["Contact", `Questions: ${SITE.email}.`],
  ]} />;
}
