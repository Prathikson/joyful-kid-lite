import Link from "next/link";
import Footer from "./Footer";

export default function Legal({ title, sections }: { title: string; sections: [string, string][] }) {
  return (
    <>
      <main className="mx-auto max-w-2xl px-4 py-12">
        <Link href="/" className="font-bold underline">← Home</Link>
        <h1 className="font-display mt-6 text-4xl">{title}</h1>
        {sections.map(([h, p]) => <section key={h} className="mt-8"><h2 className="font-display text-xl">{h}</h2><p className="mt-2 text-muted">{p}</p></section>)}
      </main>
      <Footer />
    </>
  );
}
