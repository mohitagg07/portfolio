import type { Metadata } from "next";
import localFont from "next/font/local";
import "./globals.css";
import "./styles/intro.css";
import "./styles/record.css";
import "./styles/work.css";
import "./styles/personal.css";
import "./styles/contact.css";

const fraunces = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-normal.woff2", weight: "100 900" },
    { path: "../node_modules/@fontsource-variable/fraunces/files/fraunces-latin-wght-italic.woff2", weight: "100 900", style: "italic" },
  ],
  variable: "--font-display",
  adjustFontFallback: "Times New Roman",
});

const plex = localFont({
  src: "../node_modules/@fontsource-variable/ibm-plex-sans/files/ibm-plex-sans-latin-wght-normal.woff2",
  weight: "100 700",
  variable: "--font-body",
});

const origin = process.env.NEXT_PUBLIC_SITE_URL ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : "https://portfolio-mohit-eight.vercel.app");
const title = "Mohit Aggarwal — Software Engineer, AI & Automation";
const description = "Software engineer based in Jammu, India. Explore my Python automation work, VYRN fitness coach, MindCare and LegalMind AI.";

export const metadata: Metadata = {
  metadataBase: new URL(origin),
  title,
  description,
  alternates: { canonical: "/" },
  authors: [{ name: "Mohit Aggarwal" }],
  openGraph: { type: "website", title, description, siteName: "Mohit Aggarwal", url: "/" },
  twitter: { card: "summary_large_image", title, description },
};

export const viewport = { themeColor: "#102f27" };

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${fraunces.variable} ${plex.variable}`}>
      <body>{children}</body>
    </html>
  );
}
