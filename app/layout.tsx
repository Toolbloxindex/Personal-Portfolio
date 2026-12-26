import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { homeDescription, homeTitle, siteAlternateTypes, siteName, siteOrigin, socialImage } from "@/lib/site-metadata";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: homeTitle,
    template: "%s · Tomás Correia",
  },
  description: homeDescription,
  authors: [{ name: siteName, url: siteOrigin }],
  robots: { index: true, follow: true },
  alternates: { types: siteAlternateTypes },
  openGraph: {
    type: "website",
    siteName,
    title: homeTitle,
    description: homeDescription,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: homeTitle,
    description: homeDescription,
    images: [socialImage],
  },
};

export const viewport: Viewport = {
  themeColor: "#131010",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={inter.variable}>
      <style
        href="critical-header-styles"
        precedence="default"
      >{`/* critical: applied before the main stylesheet loads, prevents the mobile header/toggle flash on refresh. Mirrors --bg, --text and --header-h in globals.css. */
        .menu-toggle{display:none;background:transparent;border:0;color:#f2eded}
        @media(max-width:560px){.menu-toggle{display:inline-flex}}
        .site-header{position:fixed;top:0;left:0;right:0;height:80px;background:#131010}
      `}</style>
      <body>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
