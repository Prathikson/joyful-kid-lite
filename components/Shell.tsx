import type { ReactNode } from "react";
import Footer from "./Footer";
import Menu from "./Menu";
import MobileBar from "./MobileBar";
import Motion from "./Motion";
import { fromPrice } from "@/lib/pay-config";
import { money } from "@/lib/pay-format";
import { SITE } from "@/lib/content";

export default function Shell({ children, bar = true }: { children: ReactNode; bar?: boolean }) {
  const p = fromPrice();
  const label = p ? `60 min call · ${money(p.amount, p.currency)}` : "Private parenting calls";
  return (
    <>
      <Menu tagline={label} email={SITE.email} />
      <Motion><main>{children}</main></Motion>
      <Footer />
      {bar && <MobileBar label={label} />}
    </>
  );
}
