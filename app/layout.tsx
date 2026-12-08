import type { Metadata, Viewport } from "next";
import "@fontsource-variable/fraunces/wght.css";
import "@fontsource-variable/fraunces/wght-italic.css";
import "@fontsource-variable/figtree";
import "./globals.css";
import { SITE } from "@/lib/content";

export const metadata: Metadata = {
  metadataBase: new URL(SITE.url),
  title: { default: `${SITE.fullName} | 1-on-1 Parenting Call`, template: `%s | ${SITE.name}` },
  description: SITE.description,
  keywords: ["parenting consultant", "parenting coach", "1 on 1 parenting call", "positive parenting", "Priyanka Mumma"],
  openGraph: { type: "website", siteName: SITE.name, title: SITE.fullName, description: SITE.description, url: "/" },
  twitter: { card: "summary_large_image", title: SITE.fullName, description: SITE.description },
};
export const viewport: Viewport = { themeColor: "#fdf8f0" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return <html lang="en"><body>{children}</body></html>;
}
