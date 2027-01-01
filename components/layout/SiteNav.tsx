"use client";

import Link from "next/link";
import { CircleHelp } from "lucide-react";
import { OPEN_ONBOARDING_EVENT } from "@/components/onboarding/Onboarding";
import { useEffect, useState } from "react";

const NAV_LINKS = [
  { id: "kuis", label: "Kuis" },
  { id: "game", label: "Tebak Kata" },
  { id: "kamus", label: "Kamus" },
  { id: "sejarah", label: "Sejarah" },
  { id: "tur", label: "Galeri 3D" },
] as const;

export default function SiteNav() {
  const [activeId, setActiveId] = useState<string>("kuis");
  const [scrolled, setScrolled] = useState(false);

  // Tandai menu sesuai bab yang sedang terlihat di layar.
  useEffect(() => {
    const sections = NAV_LINKS.map((link) =>
      document.getElementById(link.id),
    ).filter((el): el is HTMLElement => el !== null);
    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) setActiveId(entry.target.id);
        }
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-30 border-b border-[#4A2E1B]/25 bg-[#FAF3E3]/90 backdrop-blur-md transition-shadow duration-300 ${
        scrolled ? "shadow-[0_6px_24px_rgba(74,46,27,0.12)]" : ""
      }`}
    >
      <nav
        aria-label="Navigasi utama"
        className="mx-auto flex w-full max-w-7xl flex-wrap items-center justify-between gap-x-4 gap-y-1 px-4 py-2 sm:px-10"
      >
        <Link
          href="/#landing"
          className="group inline-flex min-h-11 items-center gap-2.5 text-[#A31621]"
          aria-label="ACEH PEDIA, kembali ke awal"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/door/motif-pinto-aceh.png"
            alt=""
            aria-hidden="true"
            className="h-9 w-9 object-contain transition duration-500 group-hover:rotate-180"
          />
          <span className="font-display text-xl leading-none font-semibold tracking-wide">
            ACEH PEDIA
          </span>
        </Link>

        <div className="order-3 flex w-full items-center gap-x-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-x-5 sm:order-none sm:w-auto">
          {NAV_LINKS.map((link) => {
            const isActive = activeId === link.id;
            return (
              <Link
                key={link.id}
                href={`/#${link.id}`}
                aria-current={isActive ? "true" : undefined}
                className={`relative inline-flex min-h-11 shrink-0 items-center text-base font-semibold whitespace-nowrap transition after:absolute after:right-0 after:bottom-1 after:left-0 after:h-0.5 after:origin-left after:bg-[#A31621] after:transition-transform after:duration-300 ${
                  isActive
                    ? "text-[#A31621] after:scale-x-100"
                    : "text-[#1C1917] after:scale-x-0 hover:text-[#14532D] hover:after:scale-x-100"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <button
            type="button"
            onClick={() =>
              window.dispatchEvent(new Event(OPEN_ONBOARDING_EVENT))
            }
            aria-label="Lihat pengenalan ACEH PEDIA lagi"
            className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full text-[#14532D] transition hover:bg-[#14532D]/10 hover:text-[#A31621]"
          >
            <CircleHelp className="h-6 w-6" aria-hidden="true" />
          </button>
          <Link
            href="/kuis/kuis-pahlawan"
            className="ml-2 inline-flex min-h-11 shrink-0 items-center rounded-full border border-[#A31621] px-4 text-base font-semibold whitespace-nowrap text-[#A31621] transition duration-200 hover:-translate-y-0.5 hover:bg-[#A31621] hover:text-[#FAF3E3] hover:shadow-[3px_3px_0_#14532D]"
          >
            Mulai →
          </Link>
        </div>
      </nav>
    </header>
  );
}
