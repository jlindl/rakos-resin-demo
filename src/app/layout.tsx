import type { Metadata, Viewport } from "next";
import { Archivo, Inter_Tight, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import FeedbackGate from "@/components/FeedbackGate";

const display = Archivo({
  subsets: ["latin"],
  axes: ["wdth"],
  variable: "--font-display",
  display: "swap",
});
const body = Inter_Tight({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});
const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Rakos Resin | Seamless resin floors, Leixlip, Co. Kildare",
  description:
    "PU comfort, metallic epoxy and flake resin floors for homes and commercial spaces. Prepared, poured and finished by Rakos Resin, Leixlip, Co. Kildare.",
  robots: { index: false, follow: false, nocache: true },
  icons: { icon: "/img/rr-mark.png" },
};

export const viewport: Viewport = {
  themeColor: "#F3EFE7",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IE" className={`${display.variable} ${body.variable} ${mono.variable}`}>
      <head>
        <meta name="robots" content="noindex, nofollow" />
      </head>
      <body>
        {children}
        <FeedbackGate />
      </body>
    </html>
  );
}
