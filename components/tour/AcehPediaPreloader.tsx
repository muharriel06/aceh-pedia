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
      reduce ? 150 : 1150,
    );

    const doneTimer = window.setTimeout(
      () => {
        document.body.style.overflow = prevOverflow;
        setPhase("done");
        onReady?.();
      },
      reduce ? 300 : 1500,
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
      className={`fixed inset-0 z-[100] flex items-center justify-center bg-[radial-gradient(ellipse_at_center,#5A1E16_0%,#3B0D0C_55%,#240707_100%)] transition-opacity duration-350 ${
        phase === "fading" ? "pointer-events-none opacity-0" : "opacity-100"
      }`}
    >
      <div aria-hidden="true" className="absolute inset-0">
        {/* Jejak sabetan: garis cahaya mendatar */}
        <div
          className="slash-trail absolute top-1/2 left-0 h-[3px] w-full rounded-full bg-[linear-gradient(90deg,transparent,#E9B44C_35%,#F7F0DF_55%,transparent)]"
        />
        {/* Rencong menyabet kiri ke kanan */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/rencong-blade-small.webp"
          alt=""
          decoding="async"
          className="rencong-slash absolute top-1/2 left-1/2 h-[46vh] w-auto"
        />
      </div>
    </div>
  );
}
