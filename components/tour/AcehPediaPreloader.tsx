"use client";

import { useEffect, useState } from "react";

type AcehPediaPreloaderProps = {
  onReady?: () => void;
};

export default function AcehPediaPreloader({ onReady }: AcehPediaPreloaderProps) {
  const [phase, setPhase] = useState<"loading" | "fading" | "done">("loading");

  useEffect(() => {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const fadeTimer = window.setTimeout(
      () => {
        setPhase("fading");
      },
      reduce ? 200 : 1450,
    );

    const doneTimer = window.setTimeout(
      () => {
        document.body.style.overflow = prevOverflow;
        setPhase("done");
        onReady?.();
      },
      reduce ? 400 : 2050,
    );

    return () => {
      window.clearTimeout(fadeTimer);
      window.clearTimeout(doneTimer);
      document.body.style.overflow = prevOverflow;
    };
  }, [onReady]);

  if (phase === "done") return null;

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label="Memuat ACEH PEDIA"
      className={`fixed inset-0 z-[100] flex flex-col items-center justify-center bg-gradient-to-b from-[#17242D] via-[#1E2E39] to-[#2B1A10] px-6 text-center transition-opacity duration-600 ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div className="flex flex-col items-center">
        <span className="mb-3 rounded-full border border-[#F3B562]/35 bg-[#F3B562]/10 px-4 py-1 font-mono text-[11px] font-medium uppercase tracking-[0.28em] text-[#F3B562]">
          Gerbang Budaya &amp; Bahasa
        </span>

        <h1 className="text-4xl font-extrabold tracking-[0.18em] text-white sm:text-6xl">
          ACEH <span className="text-[#F3B562]">PEDIA</span>
        </h1>

        <p className="mt-3 text-sm text-slate-300/85">
          Menyiapkan Pintu Aceh &amp; Galeri Sejarah...
        </p>

        <div className="mt-7 h-1 w-56 overflow-hidden rounded-full bg-white/15">
          <div className="h-full w-full origin-left animate-[preloaderBar_1.35s_ease-out_forwards] rounded-full bg-gradient-to-r from-[#B8893E] via-[#F3B562] to-[#FFE0A6]" />
        </div>
      </div>
    </div>
  );
}
