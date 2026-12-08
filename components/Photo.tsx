"use client";
import { useEffect, useRef, useState } from "react";
import type { SiteImage } from "@/lib/images";

const sized = (url: string, width: number) => (url.startsWith("https://images.unsplash.com/") ? `${url}?auto=format&fit=crop&q=75&w=${width}` : url);

/** A photo on a pastel backdrop; if it can't load, the backdrop stays instead of a broken image. */
export default function Photo({ image, className = "", width = 800, priority = false }: { image: SiteImage; className?: string; width?: number; priority?: boolean }) {
  const [failed, setFailed] = useState(false);
  const ref = useRef<HTMLImageElement>(null);
  useEffect(() => { if (ref.current?.complete && !ref.current.naturalWidth) setFailed(true); }, []);
  return (
    <span className={`block overflow-hidden bg-linear-to-br from-lilac via-blush to-butter ${className}`}>
      {!failed && (
        // eslint-disable-next-line @next/next/no-img-element
        <img ref={ref} src={sized(image.url, width)} alt={image.alt} title={image.credit} loading={priority ? "eager" : "lazy"} decoding="async" onError={() => setFailed(true)} className="size-full object-cover" />
      )}
    </span>
  );
}
