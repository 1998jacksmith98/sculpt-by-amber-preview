import type { Metadata } from "next";
import localFont from "next/font/local";
import { publicSiteUrl } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";
import "./library.css";

const body = localFont({
  src: "../node_modules/@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2",
  weight: "100 1000",
  variable: "--type-body",
  display: "swap",
});

const display = localFont({
  src: [
    {
      path: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2",
      style: "normal",
      weight: "200 800",
    },
    {
      path: "../node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-italic.woff2",
      style: "italic",
      weight: "200 800",
    },
  ],
  variable: "--type-display",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});

const socialImage = {
  url: "/images/social-preview.jpg",
  width: 1200,
  height: 630,
  alt: "Amber Warne stretching in a Pilates studio",
};

const vercelHost = process.env.VERCEL_PROJECT_PRODUCTION_URL ?? process.env.VERCEL_URL;

export const metadata: Metadata = {
  metadataBase: publicSiteUrl ?? new URL(
    vercelHost ? `https://${vercelHost}` : "http://localhost:43627",
  ),
  title: site.title,
  description: site.description,
  alternates: publicSiteUrl ? { canonical: publicSiteUrl.href } : undefined,
  robots: { index: Boolean(publicSiteUrl), follow: Boolean(publicSiteUrl) },
  openGraph: {
    type: "website",
    locale: "en_GB",
    url: publicSiteUrl?.href,
    siteName: site.name,
    title: site.title,
    description: site.description,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: site.title,
    description: site.description,
    images: [socialImage],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-GB" data-scroll-behavior="smooth" className={`${body.variable} ${display.variable} antialiased`}>
      <body>{children}</body>
    </html>
  );
}
