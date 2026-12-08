import type { Metadata } from "next";
import Checkout from "@/components/Checkout";
import Shell from "@/components/Shell";

export const metadata: Metadata = { title: "Booking", description: "Pay for your private parenting call with Priyanka Mumma.", alternates: { canonical: "/booking" } };

export default function Page() {
  return (
    <Shell bar={false}>
      <section className="mx-auto max-w-3xl px-3 py-12 sm:px-5">
        <div className="mb-8 text-center"><p className="eyebrow">Booking</p><h1 className="font-display mt-4 text-5xl sm:text-6xl">Book your private time</h1></div>
        <Checkout />
      </section>
    </Shell>
  );
}
