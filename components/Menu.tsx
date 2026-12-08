"use client";
import { useRef } from "react";
import gsap from "gsap";
import { ArrowUpRight, X } from "lucide-react";
import Logo from "./Logo";
import { SITE } from "@/lib/content";

const LINKS = [
  { href: "/#topics", label: "Topics", note: "What we can talk about", tone: "bg-peach" },
  { href: "/#about", label: "About", note: "Meet Priyanka", tone: "bg-mint" },
  { href: "/#stories", label: "Parent stories", note: "Words from parents", tone: "bg-sky" },
  { href: "/#faq", label: "Good questions", note: "Before you book", tone: "bg-lilac" },
  { href: "/#book", label: "Booking", note: "Pick a payment option", tone: "bg-butter" },
];

export default function Menu({ tagline, email }: { tagline: string; email: string }) {
  const dialog = useRef<HTMLDialogElement>(null);

  function open() {
    const d = dialog.current!;
    d.showModal();
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    gsap.fromTo(d, { clipPath: "circle(0% at 92% 5%)" }, { clipPath: "circle(150% at 92% 5%)", duration: 0.85, ease: "power3.inOut", clearProps: "clipPath" });
    gsap.fromTo(d.querySelectorAll("[data-item]"), { y: 50, rotate: 2, autoAlpha: 0 }, { y: 0, rotate: 0, autoAlpha: 1, stagger: 0.07, delay: 0.25, duration: 0.6, ease: "back.out(1.5)" });
  }
  const close = () => dialog.current?.close();

  return (
    <header className="sticky top-3 z-40 px-3 sm:px-5">
      <nav aria-label="Main" className="mx-auto flex max-w-7xl items-center justify-between gap-3 rounded-full border border-white bg-white/75 py-2 pl-3 pr-2 shadow-[0_12px_40px_-24px_rgb(61_52_86/0.5)] backdrop-blur-xl">
        <a href="/" aria-label={SITE.fullName}><Logo /></a>
        <div className="hidden items-center gap-1 text-sm font-semibold lg:flex">
          {[LINKS[0], LINKS[1], LINKS[4]].map((l) => <a key={l.href} href={l.href} className="rounded-full px-4 py-2 transition hover:bg-lilac/70">{l.label}</a>)}
        </div>
        <div className="flex items-center gap-2">
          <a href="/#book" className="btn-main !hidden !py-3 text-sm md:!inline-flex">Book a call</a>
          <button type="button" onClick={open} aria-haspopup="dialog" className="group flex cursor-pointer items-center gap-3 rounded-full bg-butter py-3 pl-4 pr-5 text-sm font-bold transition hover:bg-peach">
            <span aria-hidden className="grid grid-cols-2 gap-1 transition duration-500 group-hover:rotate-90">
              {["bg-plum", "bg-ink", "bg-ink", "bg-plum"].map((c, i) => <i key={i} className={`size-1.5 rounded-full ${c}`} />)}
            </span>
            <span className="max-sm:sr-only">Menu</span>
          </button>
        </div>
      </nav>

      <dialog ref={dialog} aria-label="Menu" data-lenis-prevent className="m-0 h-dvh max-h-none w-screen max-w-none overflow-y-auto bg-cream p-4 text-ink sm:p-8">
        <div className="mx-auto flex max-w-7xl items-center justify-between">
          <Logo />
          <button type="button" onClick={close} aria-label="Close menu" className="cursor-pointer rounded-full bg-blush p-4 transition hover:rotate-90"><X className="size-5" /></button>
        </div>
        <div className="mx-auto mt-8 grid max-w-7xl gap-3 md:grid-cols-6">
          {LINKS.map((l, i) => (
            <a data-item key={l.href} href={l.href} onClick={close} className={`group flex min-h-28 flex-col justify-between gap-4 rounded-[2rem] p-6 md:min-h-52 ${l.tone} ${i < 2 ? "md:col-span-3" : "md:col-span-2"}`}>
              <span className="flex items-start justify-between gap-3"><span className="font-display text-3xl md:text-4xl">{l.label}</span>
                <span className="rounded-full bg-white p-3 transition duration-300 group-hover:rotate-45"><ArrowUpRight className="size-5" aria-hidden /></span></span>
              <span className="text-sm text-ink/75">{l.note}</span>
            </a>
          ))}
          <div data-item className="flex flex-wrap items-center justify-between gap-4 rounded-[2rem] bg-ink p-6 text-white md:col-span-6 md:p-8">
            <p className="font-display text-2xl md:text-3xl">{tagline}</p>
            <a href="/#book" onClick={close} className="btn-soft text-ink">Book your call</a>
          </div>
          <p data-item className="text-sm text-muted md:col-span-6">Say hello: <a className="underline" href={`mailto:${email}`}>{email}</a></p>
        </div>
      </dialog>
    </header>
  );
}
