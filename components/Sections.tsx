import Image from "next/image";
import Photo from "./Photo";
import { PLACES } from "@/lib/images";
import { ArrowDownRight, ArrowRight, Check, ShieldCheck, Sparkle } from "lucide-react";
import { PortraitArt } from "./Art";
import { Mark } from "./Logo";
import { BIO, CREDENTIALS, FAQS, HOUR, SITE, TOPICS } from "@/lib/content";
import { fromPrice } from "@/lib/pay-config";
import { money } from "@/lib/pay-format";

const BookButton = ({ children = "Book my call", className = "btn-main", topic }: { children?: React.ReactNode; className?: string; topic?: string; slug?: string }) => (
  <a href="#book" data-topic={topic} className={className}>{children} <ArrowRight className="size-4" aria-hidden /></a>
);

export function Hero() {
  return (
    <section className="mx-auto grid max-w-7xl gap-4 px-3 pt-7 sm:px-5 xl:grid-cols-[2fr_1fr]">
      <div data-hero className="relative flex min-h-[40rem] flex-col overflow-hidden rounded-[2.5rem] bg-linear-to-b from-lilac via-blush to-peach">
        <Photo image={PLACES.hero} width={1400} priority className="h-72 w-full sm:h-96 lg:absolute lg:inset-0 lg:h-full" />
        {/* Soft wash so the headline stays readable over any photo. */}
        <div aria-hidden className="absolute inset-0 hidden bg-linear-to-r from-lilac via-blush/85 via-45% to-transparent to-75% lg:block" />
        <div className="relative max-w-2xl p-7 sm:p-12">
          <p className="eyebrow">Private parenting calls</p>
          <h1 className="font-display mt-5 text-5xl leading-[1.02] sm:text-7xl">Little hearts.<br />Big feelings.<br /><em className="text-plum">Calmer home.</em></h1>
          <p className="mt-5 max-w-sm text-lg">One hour with {SITE.host} to talk through what&apos;s hard right now and find a gentle way forward.</p>
          <BookButton className="btn-main mt-7">Book my call</BookButton>
        </div>
      </div>
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
        <a data-hero href="#book" className="group flex min-h-64 flex-col justify-between rounded-[2.5rem] bg-sky p-8">
          <h2 className="font-display text-4xl leading-tight">The 1-hour<br />private call</h2>
          <span className="flex items-end justify-between gap-3"><span><span className="font-display block text-5xl">{(() => { const p = fromPrice(); return p ? money(p.amount, p.currency) : "1 hour"; })()}</span><span className="text-sm">one payment · one call</span></span><Arrow /></span>
        </a>
        <a data-hero href="#topics" className="group flex min-h-64 flex-col justify-between rounded-[2.5rem] bg-mint p-8">
          <h2 className="font-display text-4xl leading-tight">What&apos;s on<br />your mind?</h2>
          <span className="flex items-end justify-between gap-3"><span>Meltdowns<br />Screen time<br />Sleep &amp; routines</span><Arrow /></span>
        </a>
      </div>
    </section>
  );
}
const Arrow = () => <span className="grid size-14 shrink-0 place-items-center rounded-full bg-cream transition duration-300 group-hover:-rotate-45"><ArrowDownRight className="size-5" aria-hidden /></span>;

export function Ribbon() {
  const words = ["Patience", "Connection", "Confidence", "Kindness", "Calm mornings", "Happy bedtimes", "Joy"];
  const half = (copy: boolean) => (
    <div aria-hidden={copy} className={`flex ${copy ? "marquee-copy" : ""}`}>
      {[...words, ...words].map((w, i) => <span key={i} className="font-display flex items-center gap-6 pr-6 text-3xl italic sm:text-4xl">{w}<Sparkle className="size-5 fill-plum text-plum" aria-hidden /></span>)}
    </div>
  );
  return <div className="marquee my-14 -rotate-1 bg-butter py-5" style={{ ["--speed" as string]: "55s" }}><div className="marquee-track">{half(false)}{half(true)}</div></div>;
}

export function Topics() {
  return (
    <section id="topics" className="mx-auto max-w-7xl px-3 py-14 sm:px-5">
      <div data-reveal className="text-center"><p className="eyebrow bg-blush!">Bring us the real stuff</p><h2 className="font-display mt-4 text-4xl sm:text-6xl">What can we talk about?</h2><p className="mt-3 text-muted">Tap a card to jump to booking.</p></div>
      <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {TOPICS.map((t, i) => (
          <div data-reveal key={t.title} className="flex">
            <article className={`flex w-full flex-col rounded-[2.5rem] p-8 transition duration-500 hover:-translate-y-2 hover:rotate-1 ${t.tone}`}>
              <span className="relative block">
                <Photo image={PLACES.topics[i % PLACES.topics.length]} width={600} className="h-44 w-full rounded-[1.75rem]" />
                <span aria-hidden className="absolute -bottom-6 right-4 grid size-14 place-items-center rounded-full bg-white text-2xl shadow">{t.emoji}</span>
              </span>
              <h3 className="font-display mt-9 text-3xl">{t.title}</h3><p className="mt-2 flex-1 text-ink/80">{t.text}</p>
              <BookButton topic={t.title} className="mt-6 inline-flex cursor-pointer items-center gap-2 self-start font-bold underline decoration-2 underline-offset-4">Talk about this</BookButton>
            </article>
          </div>
        ))}
      </div>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-20 md:grid-cols-[4fr_5fr]">
      <div data-reveal className="relative mx-auto w-full max-w-sm">
        <div className="relative aspect-[5/6] overflow-hidden rounded-t-full rounded-b-[2.5rem]">
          {SITE.portrait ? <Image src={SITE.portrait} alt={SITE.host} fill sizes="400px" className="object-cover" /> : <PortraitArt />}
        </div>
        <Mark className="absolute -bottom-6 -right-4 size-24 drop-shadow-lg" />
      </div>
      <div>
        <p data-reveal className="eyebrow bg-mint!">Meet your guide</p>
        <h2 data-reveal className="font-display mt-4 text-4xl sm:text-6xl">Hello, I&apos;m <em className="text-plum">Priyanka.</em></h2>
        {BIO.map((p) => <p data-reveal key={p} className="mt-5 text-lg text-muted">{p}</p>)}
        {CREDENTIALS.length > 0 && <ul className="mt-5 flex flex-wrap gap-2">{CREDENTIALS.map((c) => <li key={c} className="rounded-full bg-butter px-4 py-2 text-sm font-bold">{c}</li>)}</ul>}
        <div data-reveal className="mt-8"><BookButton>Talk with me</BookButton></div>
      </div>
    </section>
  );
}

export function Hour() {
  const tones = ["bg-peach", "bg-butter", "bg-mint", "bg-sky"];
  return (
    <section id="hour" className="mx-auto max-w-5xl px-4 py-20">
      <div className="text-center"><p className="eyebrow bg-sky!">Inside your hour</p><h2 className="font-display mt-4 text-4xl sm:text-6xl">60 minutes, gently structured</h2></div>
      {/* Cards stack on top of each other as you scroll. */}
      <ol className="mt-12 space-y-6">
        {HOUR.map((s, i) => (
          <li key={s.title} className={`sticky grid gap-3 rounded-[2.5rem] border-4 border-cream p-8 shadow-[0_-14px_40px_-28px_rgb(61_52_86/0.5)] sm:grid-cols-[10rem_1fr] sm:p-12 ${tones[i]}`} style={{ top: `${6.5 + i * 1.25}rem` }}>
            <span className="h-fit w-fit rounded-full bg-white/80 px-4 py-2 text-sm font-bold">{s.time}</span>
            <div><h3 className="font-display text-3xl sm:text-5xl">{s.title}</h3><p className="mt-3 max-w-md text-lg">{s.text}</p></div>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Faq() {
  return (
    <section id="faq" className="mx-auto grid max-w-6xl gap-10 px-4 py-20 lg:grid-cols-[2fr_3fr]">
      <div data-reveal><p className="eyebrow bg-butter!">Before you book</p><h2 className="font-display mt-4 text-4xl sm:text-6xl">Good questions</h2><p className="mt-4 text-muted">Something else? <a className="underline" href={`mailto:${SITE.email}`}>Write to us</a>.</p></div>
      <div className="space-y-3">
        {FAQS.map((f) => (
          <details data-reveal key={f.q} className="card group p-6"><summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-bold">{f.q}<span aria-hidden className="grid size-9 shrink-0 place-items-center rounded-full bg-blush text-xl transition group-open:rotate-45">+</span></summary><p className="mt-3 text-muted">{f.a}</p></details>
        ))}
      </div>
    </section>
  );
}
