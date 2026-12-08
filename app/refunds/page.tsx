import Legal from "@/components/Legal";
import { SITE } from "@/lib/content";
export const metadata = { title: "Refunds and Cancellations" };
export default function Page() {
  return <Legal title="Refunds and Cancellations" sections={[
    ['Requests', "Email us with your payment reference or transaction ID. We will reply with whether your payment is eligible."],
    ['Rescheduling', "Use the reschedule link in your booking email, or reply to it."],
    ["Contact", `Questions: ${SITE.email}.`],
  ]} />;
}
