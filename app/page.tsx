import type { Metadata } from "next";
import Checkout from "@/components/Checkout";
import Gallery from "@/components/Gallery";
import Shell from "@/components/Shell";
import Testimonials from "@/components/Testimonials";
import { About, Faq, Hero, Hour, Ribbon, Topics } from "@/components/Sections";
import { FAQS, SITE } from "@/lib/content";

export const metadata: Metadata = { alternates: { canonical: "/" } };

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      { "@type": "ProfessionalService", name: SITE.fullName, url: SITE.url, email: SITE.email, description: SITE.description },
      { "@type": "FAQPage", mainEntity: FAQS.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) },
    ],
  };
  return (
    <Shell>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <Hero />
      <Ribbon /><Topics /><About /><Gallery /><Hour /><Testimonials />
      <section id="book" className="mx-auto max-w-5xl px-3 py-16 sm:px-5">
        <div data-reveal className="rounded-[3rem] bg-lilac p-4 sm:p-10">
          <div className="mb-8 text-center"><p className="eyebrow">Book your call</p><h2 className="font-display mt-4 text-4xl sm:text-6xl">Your hour of calm starts here.</h2><p className="mt-3 text-muted">Pay, then choose your time. No account needed.</p></div>
          <Checkout />
        </div>
      </section>
      <Faq />
    </Shell>
  );
}
