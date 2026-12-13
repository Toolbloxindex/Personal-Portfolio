import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { siteAlternateTypes, siteName, siteOrigin, socialImage } from "@/lib/site-metadata";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const defaultTitle = "Tomás Correia · Founder & Full-Stack Developer";
const defaultDescription =
  "Tomás Correia is a founder and full-stack developer in Delft, NL. Founded Veblen at sixteen and BookHero at seventeen; now studying Computer Science at TU Delft and leading an autonomous STEM research lab.";

export const metadata: Metadata = {
  metadataBase: new URL(siteOrigin),
  title: {
    default: defaultTitle,
    template: "%s · Tomás Correia",
  },
  description: defaultDescription,
  authors: [{ name: siteName, url: siteOrigin }],
  robots: { index: true, follow: true },
  alternates: { types: siteAlternateTypes },
  openGraph: {
    type: "website",
    siteName,
    title: defaultTitle,
    description: defaultDescription,
    images: [socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: defaultTitle,
    description: defaultDescription,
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
        <script
          defer
          src="https://static.cloudflareinsights.com/beacon.min.js"
          data-cf-beacon='{"token": "c915a94ec17245f7a33af1d19f5208f5"}'
        />
      </body>
    </html>
  );
}
