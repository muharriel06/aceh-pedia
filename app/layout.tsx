import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Caveat, DM_Mono, Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const fraunces = Fraunces({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-fraunces",
  display: "swap",
});

const caveat = Caveat({
  subsets: ["latin"],
  weight: ["500", "600", "700"],
  variable: "--font-caveat",
  display: "swap",
});

const dmMono = DM_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? "https://" + process.env.VERCEL_PROJECT_PRODUCTION_URL
      : "http://localhost:3000",
  ),
  title: "ACEH PEDIA — Pintu Aceh, Galeri Sejarah & Belajar Bahasa Aceh",
  description:
    "Jelajahi galeri 3D pahlawan dan sejarah Aceh, mainkan kuis dan tebak kata, dan pelajari kosakata bahasa Indonesia–Aceh.",
  icons: {
    icon: "/door/motif-pinto-aceh.png",
  },
  openGraph: {
    title: "ACEH PEDIA — Pintu Aceh",
    description:
      "Galeri 3D pahlawan dan sejarah Aceh, kuis bertema, tebak kata, dan kamus kosakata Indonesia–Aceh.",
    type: "website",
    locale: "id_ID",
    images: ["/images/hero-landscape.webp"],
  },
  twitter: {
    card: "summary_large_image",
    title: "ACEH PEDIA — Pintu Aceh",
    description:
      "Galeri 3D pahlawan dan sejarah Aceh, kuis bertema, tebak kata, dan kamus kosakata Indonesia–Aceh.",
    images: ["/images/hero-landscape.webp"],
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${fraunces.variable} ${caveat.variable} ${dmMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
