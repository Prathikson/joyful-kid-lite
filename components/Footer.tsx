import Link from "next/link";
import { Mark } from "./Logo";
import { SITE } from "@/lib/content";

export default function Footer() {
  return (
    <footer className="mt-10 rounded-t-[3rem] bg-blush px-4 pb-28 pt-16 text-center md:pb-10">
      <Mark className="mx-auto size-20" />
      <p className="font-display mx-auto mt-5 max-w-4xl text-5xl leading-none sm:text-8xl">raising a <em className="text-plum">joyful</em> kid</p>
      <p className="mt-4 font-bold">with {SITE.host}</p>
      <p className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2 text-sm font-bold">
        <Link href="/#about">About</Link><Link href="/#book">Booking</Link><Link href="/privacy">Privacy</Link><Link href="/terms">Terms</Link><Link href="/refunds">Refunds</Link>
        <a href={`mailto:${SITE.email}`}>Email</a>
        {SITE.instagram && <a href={SITE.instagram}>Instagram</a>}
        {SITE.youtube && <a href={SITE.youtube}>YouTube</a>}
      </p>
      <p className="mt-5 text-sm">© {new Date().getFullYear()} {SITE.name}. Parenting guidance, not medical or psychological advice.</p>
    </footer>
  );
}
