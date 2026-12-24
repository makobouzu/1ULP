import type { Metadata, Viewport } from "next";
import { Archivo, IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
const display = Archivo({ subsets: ["latin"], weight: ["800"], variable: "--font-display", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

const description =
  "Your device's rounding error, drawn as a seal. A web work by makobouzu (Makoto Amano): the tiny way your device is wrong tells it apart. Turn four dials and try to escape identification.";

export const metadata: Metadata = {
  metadataBase: new URL("https://1ulp-jp.vercel.app"),
  title: "1 ULP",
  description,
  applicationName: "1 ULP",
  authors: [{ name: "makobouzu (Makoto Amano)", url: "https://www.mako-bouzu.com" }],
  creator: "makobouzu (Makoto Amano)",
  keywords: ["1 ULP", "rounding error", "browser fingerprinting", "media art", "makobouzu", "丸め誤差", "フィンガープリンティング"],
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://1ulp-jp.vercel.app",
    siteName: "1 ULP",
    title: "1 ULP",
    description,
    images: [{ url: "/og.png", width: 1200, height: 630, alt: "1 ULP: a fingerprint-like seal drawn from a device's rounding error" }],
    locale: "en_US",
    alternateLocale: ["ja_JP"],
  },
  twitter: { card: "summary_large_image", title: "1 ULP", description, images: ["/og.png"] },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#121820", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" translate="no" className={`notranslate ${sans.variable} ${mono.variable} ${display.variable}`}>
      {/* the work has its own English / Japanese switch; a browser translator rewrites text behind React and breaks the page */}
      <head>
        <meta name="google" content="notranslate" />
      </head>
      <body>{children}</body>
    </html>
  );
}
