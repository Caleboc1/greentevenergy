import type { Metadata } from "next";
import { Fraunces, Manrope } from "next/font/google";
import SiteFooter from "@/components/site-footer";
import SiteHeader from "@/components/site-header";
import "./globals.css";

const fraunces = Fraunces({
  variable: "--font-fraunces",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  display: "swap",
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default:
      "Greentev Energy — Powering Essential Services. Enabling Productive Economies.",
    template: "%s | Greentev Energy",
  },
  description:
    "Greentev Energy advances clean, reliable and sustainable energy for essential services and productive enterprises — healthcare, agriculture, education, markets and small businesses in Nigeria.",
  keywords: [
    "Greentev Energy",
    "solar energy Nigeria",
    "hybrid inverter systems",
    "clean energy Abuja",
    "energy access",
    "SDG 7",
  ],
  openGraph: {
    type: "website",
    siteName: "Greentev Energy",
    title:
      "Greentev Energy — Powering Essential Services. Enabling Productive Economies.",
    description:
      "Clean energy for the sectors that drive sustainable development. Solar hybrid systems, installation and support for healthcare, agriculture, education, markets and small businesses.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Greentev Energy",
    description:
      "Clean energy for the sectors that drive sustainable development.",
  },
  icons: {
    icon: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${manrope.variable} h-full`}
    >
      <body className="flex min-h-full flex-col bg-paper font-sans text-ink">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-ink focus:px-4 focus:py-3 focus:text-sm focus:font-semibold focus:text-cream"
        >
          Skip to content
        </a>
        <SiteHeader />
        <main id="main" className="flex-1">
          {children}
        </main>
        <SiteFooter />
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}