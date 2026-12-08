import Photo from "./Photo";
import { PLACES } from "@/lib/images";

export default function Gallery() {
  const half = (copy: boolean) => (
    <div aria-hidden={copy} className={`flex items-center ${copy ? "marquee-copy" : ""}`}>
      {PLACES.gallery.map((img, i) => (
        <Photo key={img.name} image={img} width={600} priority className={`mr-4 shrink-0 border-8 border-white shadow-lg ${i % 3 === 0 ? "h-72 w-56 -rotate-2 rounded-t-full rounded-b-3xl" : i % 3 === 1 ? "h-56 w-72 rotate-2 rounded-[2rem]" : "size-60 -rotate-1 rounded-full"}`} />
      ))}
    </div>
  );
  return (
    <section aria-label="Joyful moments" className="py-10">
      <h2 data-reveal className="font-display mb-6 px-4 text-center text-4xl sm:text-5xl">Little moments of <em className="text-plum">joy</em></h2>
      <div className="marquee py-4" style={{ ["--speed" as string]: "60s" }}><div className="marquee-track">{half(false)}{half(true)}</div></div>
    </section>
  );
}
