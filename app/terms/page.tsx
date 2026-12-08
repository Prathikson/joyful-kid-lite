import Legal from "@/components/Legal";
import { SITE } from "@/lib/content";
export const metadata = { title: "Terms of Service" };
export default function Page() {
  return <Legal title="Terms of Service" sections={[
    ['Service', "One payment covers one private session of the length shown on the package you choose. It is parenting guidance, not medical, psychological or legal advice, and results differ from family to family."],
    ['Booking', "After we confirm your payment we email you a link to choose a time. Payment does not include further calls or unlimited contact."],
    ['Prices', "Prices are shown in the currency of the region you pick. Your bank may add its own fees."],
    ["Contact", `Questions: ${SITE.email}.`],
  ]} />;
}
