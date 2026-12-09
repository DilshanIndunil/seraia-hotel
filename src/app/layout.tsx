import type { Metadata } from "next";
import React from "react";
import { Albert_Sans, Cormorant_Garamond } from "next/font/google";
import "./globals.css";
import { BRAND } from "@/data/brand";
import { SiteProvider } from "@/components/SiteContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import {
  BackToTop,
  GlobalMotionEngine,
  ScrollProgressBar,
  SmoothScrollEngine,
} from "@/components/MotionPrimitives";

const albertSans = Albert_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
  variable: "--font-albert-sans",
});

const cormorantGaramond = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500"],
  style: ["normal", "italic"],
  display: "swap",
  variable: "--font-cormorant",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://seraia-hotel.vercel.app"),
  title: {
    default: `${BRAND.name} — Boutique Coastal Manor Hotel, Galle, Sri Lanka`,
    template: `%s · ${BRAND.name}`,
  },
  description:
    "Twenty-two limewashed rooms, suites and villas in a restored 1824 Dutch-period coastal manor in Thalpe, twelve minutes from Galle Fort. From $230 a night with breakfast.",
  openGraph: {
    type: "website",
    siteName: BRAND.name,
    title: `${BRAND.name} — White-washed Rooms above the Sea`,
    description:
      "A restored 1824 coastal manor in Thalpe, Galle. Twenty-two rooms, a 20-metre pool among frangipani trees, Veranda restaurant and a limestone bathhouse.",
    images: [
      {
        url: "/images/hero-home.jpg",
        width: 1600,
        height: 900,
        alt: "Seraia boutique hotel sunlit coral-lime coastal salon in Galle, Sri Lanka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${BRAND.name} — Boutique Hotel in Galle, Sri Lanka`,
    description:
      "Twenty-two rooms in a restored 1824 coastal manor house, twelve minutes from Galle Fort.",
    images: ["/images/hero-home.jpg"],
  },
};

const themeInitScript = `
(function() {
  try {
    var saved = localStorage.getItem('seraia-theme');
    var dark = saved === 'dark' || (!saved && window.matchMedia('(prefers-color-scheme: dark)').matches);
    var root = document.documentElement;
    root.setAttribute('data-theme', dark ? 'dark' : 'light');
    if (dark) { root.classList.add('dark'); }
    else { root.classList.remove('dark'); }
    var isHome = window.location.pathname === '/';
    var y = window.scrollY || 0;
    root.setAttribute('data-nav', y <= 8 ? (isHome ? 'hero' : 'top') : 'solid');
    root.setAttribute('data-nav-hidden', 'false');
  } catch (e) {}
})();
`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${albertSans.variable} ${cormorantGaramond.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://api.fontshare.com" crossOrigin="anonymous" />
        <link
          href="https://api.fontshare.com/v2/css?f[]=sentient@400,401,500,501&display=swap"
          rel="stylesheet"
        />
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body>
        <SiteProvider>
          <a href="#main-content" className="skip-link">
            Skip to content
          </a>
          <SmoothScrollEngine />
          <GlobalMotionEngine />
          <ScrollProgressBar />
          <Navbar />
          <main id="main-content">{children}</main>
          <Footer />
          <BackToTop />
        </SiteProvider>
      </body>
    </html>
  );
}
