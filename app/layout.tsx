import type { Metadata, Viewport } from "next";
import { DM_Sans, Bricolage_Grotesque } from "next/font/google";
import { Analytics } from "@vercel/analytics/next";
import { offers } from "../lib/offers";
import SavedOffersProvider from "./components/SavedOffersProvider";
import ThemeProvider from "./components/ThemeProvider";
import SiteHeader from "./components/SiteHeader";
import SiteFooter from "./components/SiteFooter";
import ScrollMotion from "./components/ScrollMotion";
import { siteUrl } from "../lib/site";
import "./globals.css";

const dmSans = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-dm-sans" });
const bricolage = Bricolage_Grotesque({ subsets: ["latin"], display: "swap", variable: "--font-display" });

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "TokenShelf | More AI. Less spend.", template: "%s | TokenShelf" },
  description: "Find verified and community-submitted free AI credits, API tokens, trials, and tools. Compare details, limits, and simple claim steps in one directory.",
  applicationName: "TokenShelf",
  alternates: { canonical: "/" },
  keywords: ["free AI credits", "free AI API", "free API tokens", "AI trials", "free AI tools", "AI offers"],
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "/",
    siteName: "TokenShelf",
    title: "TokenShelf | Free AI credits, tokens, and tools",
    description: "A clear directory of free AI credits, API tokens, trials, and tools.",
  },
  twitter: { card: "summary_large_image", title: "TokenShelf | Free AI credits, tokens, and tools", description: "A clear directory of free AI credits, API tokens, trials, and tools." },
  robots: { index: true, follow: true, googleBot: { index: true, follow: true, "max-image-preview": "large", "max-snippet": -1, "max-video-preview": -1 } },
  verification: { google: process.env.GOOGLE_SITE_VERIFICATION },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f5f6fa" },
    { media: "(prefers-color-scheme: dark)", color: "#0d0f16" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${dmSans.variable} ${bricolage.variable}`} suppressHydrationWarning>
      <body>
        <ThemeProvider>
          <SavedOffersProvider offerIds={offers.map((offer) => offer.id)}>
            <a href="#main" className="skip-link">Skip to content</a>
            <SiteHeader />
            {children}
            <SiteFooter />
            <ScrollMotion />
          </SavedOffersProvider>
        </ThemeProvider>
        <Analytics />
      </body>
    </html>
  );
}
