"use client";
import { useState } from "react";
import { Pause, Play, Quote as QuoteIcon, Star } from "lucide-react";

import { STORIES, type Story } from "@/lib/testimonials";

// Shown only until real testimonials are approved. Clearly marked so nobody mistakes them for reviews.
const SAMPLES: Story[] = ["Meltdowns", "Bedtime", "Screen time", "Siblings", "School worries", "Listening", "Mornings", "Confidence"].map((topic, i) => ({
  id: `sample-${i}`, name: "Parent's name", location: "City", rating: 0, sample: true,
  quote: `Sample card: a real parent's words about ${topic.toLowerCase()} will appear here once shared and approved.`,
}));
const TONES = ["bg-blush", "bg-sky", "bg-butter", "bg-mint", "bg-lilac", "bg-peach"];

function Card({ s, i }: { s: Story; i: number }) {
  return (
    <figure className={`mr-4 flex w-80 shrink-0 flex-col rounded-[2rem] p-7 sm:w-96 ${TONES[i % TONES.length]} ${i % 2 ? "rotate-1" : "-rotate-1"}`}>
      <div className="flex items-center justify-between">
        <QuoteIcon className="size-8 fill-white text-white" aria-hidden />
        {s.sample ? <span className="rounded-full bg-white px-3 py-1 text-xs font-bold uppercase">Sample</span> : (
          <span className="flex" aria-label={`${s.rating} out of 5 stars`}>{Array.from({ length: s.rating }, (_, k) => <Star key={k} className="size-4 fill-plum text-plum" aria-hidden />)}</span>
        )}
      </div>
      <blockquote className="font-display mt-4 flex-1 text-xl leading-snug">{s.quote}</blockquote>
      <figcaption className="mt-6 flex items-center gap-3">
        <span aria-hidden className="font-display grid size-12 place-items-center rounded-full bg-white text-xl">{s.sample ? "✿" : s.name.charAt(0).toUpperCase()}</span>
        <span><b className="block">{s.name}</b><span className="text-sm">{s.location}</span></span>
      </figcaption>
    </figure>
  );
}

function Row({ items, reverse, offset }: { items: Story[]; reverse?: boolean; offset: number }) {
  // Repeat short lists so one half is always wider than the screen.
  const filled = Array.from({ length: Math.ceil(6 / items.length) }, () => items).flat();
  const half = (copy: boolean) => (
    <div aria-hidden={copy} className={`flex items-stretch ${copy ? "marquee-copy" : ""}`}>{filled.map((s, i) => <Card key={i} s={s} i={i + offset} />)}</div>
  );
  return <div tabIndex={0} className={`marquee py-3 ${reverse ? "marquee-reverse" : ""}`} style={{ ["--speed" as string]: `${filled.length * 8}s` }}><div className="marquee-track">{half(false)}{half(true)}</div></div>;
}

export default function Testimonials({ stories = STORIES }: { stories?: Story[] }) {
  const [paused, setPaused] = useState(false);
  const list = stories.length ? stories : SAMPLES;
  const split = list.length >= 6;
  return (
    <section id="stories" className="py-20">
      <div className="px-4 text-center">
        <p className="eyebrow bg-lilac!">Parent stories</p>
        <h2 className="font-display mt-4 text-4xl sm:text-6xl">{stories.length ? "Kind words from parents" : "Your stories belong here"}</h2>
        {!stories.length && <p className="mt-3 text-muted">We&apos;re collecting our first stories. These cards are placeholders, not reviews.</p>}
      </div>
      <div className={`mt-10 space-y-2 ${paused ? "paused" : ""}`}>
        <Row items={split ? list.filter((_, i) => i % 2 === 0) : list} offset={0} />
        {split && <Row items={list.filter((_, i) => i % 2 === 1)} reverse offset={3} />}
      </div>
      <div className="mt-6 text-center">
        <button type="button" onClick={() => setPaused(!paused)} className="btn-soft !px-4 !py-2 text-sm">{paused ? <Play className="size-4" aria-hidden /> : <Pause className="size-4" aria-hidden />}{paused ? "Play" : "Pause"}</button>
      </div>
    </section>
  );
}
