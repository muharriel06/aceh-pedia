import type { Metadata } from "next";
import type { ReactNode } from "react";
import { DM_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

const dmMono = DM_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-dm-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "ACEH PEDIA — Pintu Aceh, Galeri Sejarah & Belajar Bahasa Aceh",
  description:
    "Jelajahi galeri 3D pahlawan dan sejarah Aceh, mainkan tebak kata anak, dan pelajari kosakata bahasa Indonesia–Aceh.",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      className={`${plusJakartaSans.variable} ${dmMono.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
