"use client";
import { useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import Lenis from "lenis";

gsap.registerPlugin(useGSAP, ScrollTrigger);

/** Smooth scrolling plus GSAP reveals. Skipped entirely for reduced-motion users. */
export default function Motion({ children }: { children: ReactNode }) {
  const root = useRef<HTMLDivElement>(null);
  useGSAP(() => {
    gsap.matchMedia().add("(prefers-reduced-motion: no-preference)", () => {
      const lenis = new Lenis({ lerp: 0.1, anchors: { offset: -90 } });
      lenis.on("scroll", ScrollTrigger.update);
      const tick = (t: number) => lenis.raf(t * 1000);
      gsap.ticker.add(tick);
      gsap.from("[data-hero]", { y: 40, scale: 0.97, autoAlpha: 0, duration: 1, stagger: 0.12, ease: "power3.out" });
      gsap.utils.toArray<Element>("[data-float]").forEach((el, i) => gsap.to(el, { y: -12, duration: 2.4 + (i % 3) * 0.5, ease: "sine.inOut", yoyo: true, repeat: -1 }));
      gsap.set("[data-reveal]", { y: 40, autoAlpha: 0 });
      ScrollTrigger.batch("[data-reveal]", { start: "top 92%", once: true, onEnter: (els) => gsap.to(els, { y: 0, autoAlpha: 1, duration: 0.8, stagger: 0.1, ease: "power3.out", overwrite: true }) });
      return () => { gsap.ticker.remove(tick); lenis.destroy(); };
    });
  }, { scope: root });
  return <div ref={root}>{children}</div>;
}
