import type { Metadata, Viewport } from "next";
import { IBM_Plex_Mono, IBM_Plex_Sans } from "next/font/google";
import "./globals.css";

const sans = IBM_Plex_Sans({ subsets: ["latin"], weight: ["400", "500", "600"], variable: "--font-sans", display: "swap" });
const mono = IBM_Plex_Mono({ subsets: ["latin"], weight: ["400", "500"], variable: "--font-mono", display: "swap" });

export const metadata: Metadata = {
  title: "1 ULP",
  description:
    "A web work about rounding error by makobouzu (Makoto Amano). Where this device's maths parts from the exactly rounded ideal is drawn as a seal that tells devices apart; then try to pass as another device while a tracker keeps recognising you.",
  metadataBase: new URL("https://1ulp-jp.vercel.app"),
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#151b21", colorScheme: "dark" };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
      <body>{children}</body>
    </html>
  );
}
