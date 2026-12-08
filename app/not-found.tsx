import Link from "next/link";
export default function NotFound() {
  return <main className="grid min-h-screen place-items-center text-center"><div><h1 className="font-display text-4xl">Page not found</h1><Link href="/" className="btn-main mt-6 inline-block">Go home</Link></div></main>;
}
