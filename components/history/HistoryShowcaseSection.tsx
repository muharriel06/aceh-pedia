"use client";

import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { HISTORY_POSTERS, type HistoryPoster } from "@/lib/data/history";

const PAGE_SIZE = 6;

export default function HistoryShowcaseSection() {
  const [page, setPage] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);
  const [selected, setSelected] = useState<HistoryPoster | null>(null);
  const posterTriggerRef = useRef<HTMLElement | null>(null);

  const closePoster = () => {
    setSelected(null);
    posterTriggerRef.current?.focus();
  };

  const totalPages = Math.ceil(HISTORY_POSTERS.length / PAGE_SIZE);
  const safePage = Math.min(page, totalPages);
  const visiblePosters = HISTORY_POSTERS.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );
  const goToPage = (next: number) => {
    setPage(Math.min(Math.max(1, next), totalPages));
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  useEffect(() => {
    if (!selected) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closePoster();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selected]);

  return (
    <section
      id="sejarah"
      ref={sectionRef}
      aria-labelledby="sejarah-heading"
      className="relative left-1/2 w-screen -translate-x-1/2 px-4 py-12 sm:px-10 sm:py-16"
    >
      <div className="reveal-left flex flex-wrap items-end justify-between gap-4 border-t border-[#4A2E1B]/25 pt-10">
        <div>
          <h2
            id="sejarah-heading"
            className="font-display text-4xl font-medium tracking-tight sm:text-5xl text-[#A31621]"
          >
            Kisah dari
            <br />
            Tanah Rencong
          </h2>
          <p className="mt-3 max-w-md text-sm leading-relaxed text-[#57493A]">
            Dua belas poster pahlawan dan sejarah Aceh. Klik poster untuk
            membaca kisahnya dan kosakata Aceh yang terkait.
          </p>
        </div>

        <p className="text-sm text-[#57493A]" aria-live="polite">
          Poster {(safePage - 1) * PAGE_SIZE + 1}–
          {Math.min(safePage * PAGE_SIZE, HISTORY_POSTERS.length)} dari{" "}
          {HISTORY_POSTERS.length} · Halaman {safePage} dari {totalPages}
        </p>
      </div>

      <div className="stagger mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 sm:gap-5 xl:grid-cols-6">
        {visiblePosters.map((poster) => (
          <button
            key={poster.id}
            type="button"
            onClick={(e) => {
              posterTriggerRef.current = e.currentTarget;
              setSelected(poster);
            }}
            className="group flex flex-col text-left focus-visible:outline-none"
          >
            <div
              style={{
                background: `linear-gradient(160deg, ${poster.accentFrom}, ${poster.accentTo})`,
              }}
              className="relative flex aspect-[4/5] w-full flex-col justify-end overflow-hidden rounded-t-[3.5rem] rounded-b-[1.5rem] border border-[#B8893E]/60 p-4 sm:rounded-t-[5rem] sm:rounded-b-[1.75rem] sm:p-5 transition duration-300 group-hover:-translate-y-1.5 group-hover:border-[#A31621] group-hover:shadow-[8px_8px_0_rgba(20,83,45,0.2)] group-focus-visible:ring-2 group-focus-visible:ring-[#A31621]"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/images/history-${poster.id}.webp`}
                alt={`Ilustrasi ${poster.title}`}
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover transition duration-300 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#14100C]/85 via-transparent to-[#14100C]/25"
              />
              <div className="relative">
                <p className="font-display text-3xl font-medium text-[#E9B44C] sm:text-4xl transition duration-300 group-hover:translate-x-1">
                  {String(poster.order).padStart(2, "0")}
                </p>
                <h3 className="font-display mt-1 text-xl leading-tight font-medium text-[#F7F0DF] sm:text-2xl">
                  {poster.title}
                </h3>
              </div>
            </div>
            <span className="mt-3 font-mono text-[10px] font-semibold tracking-[0.22em] text-[#A31621] uppercase">
              {poster.era}
            </span>
            <span className="font-display mt-0.5 text-lg text-[#14532D] italic">
              {poster.acehWord}
            </span>
          </button>
        ))}
      </div>

      <nav
        aria-label="Halaman poster sejarah"
        className="mt-10 flex flex-wrap items-center justify-center gap-2"
      >
        <button
          type="button"
          onClick={() => goToPage(safePage - 1)}
          disabled={safePage === 1}
          aria-label="Halaman sebelumnya"
          className="inline-flex min-h-11 items-center gap-1 rounded-full border border-[#4A2E1B]/30 bg-[#FFFDF7] px-4 text-sm font-bold text-[#14532D] transition enabled:hover:-translate-y-0.5 enabled:hover:border-[#A31621] enabled:hover:text-[#A31621] disabled:opacity-40"
        >
          <ChevronLeft className="h-4 w-4" aria-hidden="true" />
          Sebelumnya
        </button>
        {Array.from({ length: totalPages }, (_, i) => i + 1).map((num) => (
          <button
            key={num}
            type="button"
            onClick={() => goToPage(num)}
            aria-current={num === safePage ? "page" : undefined}
            aria-label={`Halaman ${num}`}
            className={`inline-flex h-11 w-11 items-center justify-center rounded-full text-sm font-bold transition ${
              num === safePage
                ? "bg-[#A31621] text-[#FAF3E3] shadow-[3px_3px_0_#14532D]"
                : "border border-[#4A2E1B]/30 bg-[#FFFDF7] text-[#14532D] hover:-translate-y-0.5 hover:border-[#A31621] hover:text-[#A31621]"
            }`}
          >
            {num}
          </button>
        ))}
        <button
          type="button"
          onClick={() => goToPage(safePage + 1)}
          disabled={safePage === totalPages}
          aria-label="Halaman berikutnya"
          className="inline-flex min-h-11 items-center gap-1 rounded-full border border-[#4A2E1B]/30 bg-[#FFFDF7] px-4 text-sm font-bold text-[#14532D] transition enabled:hover:-translate-y-0.5 enabled:hover:border-[#A31621] enabled:hover:text-[#A31621] disabled:opacity-40"
        >
          Berikutnya
          <ChevronRight className="h-4 w-4" aria-hidden="true" />
        </button>
      </nav>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="history-modal-title"
          className="backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-[#14100C]/70 p-4 backdrop-blur-md"
          onClick={closePoster}
        >
          <div
            className="modal-in relative w-full max-w-lg rounded-[2rem] border border-[#4A2E1B]/30 bg-[#FAF3E3] p-6 text-[#1C1917] shadow-2xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Tutup detail poster"
              onClick={closePoster}
              className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-[#14532D]/10 text-[#14532D] transition hover:bg-[#14532D]/20"
            >
              <X className="h-5 w-5" />
            </button>

            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={`/images/history-${selected.id}.webp`}
              alt={`Ilustrasi ${selected.title}`}
              className="mb-2 aspect-[16/9] w-full rounded-[1.5rem] object-cover object-top"
            />
            <p className="mb-5 text-[11px] text-[#57493A]/80">
              {selected.id === "sultanah-safiatuddin"
                ? "Gambar: ilustrasi, belum ada foto atau lukisan bebas lisensi untuk tokoh ini."
                : "Foto/lukisan: Wikimedia Commons (domain publik / lisensi bebas)."}
            </p>
            <span className="font-mono text-[11px] font-semibold tracking-[0.22em] text-[#A31621] uppercase">
              {selected.era}
            </span>
            <h3
              id="history-modal-title"
              className="font-display mt-3 text-4xl font-medium text-[#14532D]"
            >
              {selected.title}
            </h3>
            <p className="mt-1 text-base font-medium text-[#57493A]">
              {selected.subtitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-[#1C1917]">
              {selected.summary}
            </p>

            <div className="mt-5 border-y border-[#B8893E]/50 py-4">
              <p className="font-display text-3xl font-medium text-[#14532D]">
                {selected.acehWord}
              </p>
              <p className="text-sm text-[#57493A]">
                Arti: {selected.indonesianWord}
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={closePoster}
                className="min-h-11 rounded-full bg-[#A31621] px-6 text-sm font-bold text-[#FAF3E3] transition hover:-translate-y-0.5 hover:bg-[#7E1019]"
              >
                Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
