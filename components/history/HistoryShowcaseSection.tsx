"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp, X } from "lucide-react";
import { HISTORY_POSTERS, type HistoryPoster } from "@/lib/data/history";

export default function HistoryShowcaseSection() {
  const [showAll, setShowAll] = useState(false);
  const [selected, setSelected] = useState<HistoryPoster | null>(null);

  const visiblePosters = showAll
    ? HISTORY_POSTERS
    : HISTORY_POSTERS.slice(0, 6);

  return (
    <section
      id="sejarah"
      aria-labelledby="sejarah-heading"
      className="mx-auto max-w-6xl px-4 py-8 sm:px-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2
            id="sejarah-heading"
            className="text-2xl font-bold tracking-tight text-white"
          >
            Poster Pahlawan &amp; Sejarah Aceh
          </h2>
          <p className="mt-1 text-sm text-slate-200/80">
            Klik poster untuk membaca kisah pahlawan dan kosakata Aceh terkait.
          </p>
        </div>

        <button
          type="button"
          onClick={() => setShowAll((v) => !v)}
          className="inline-flex min-h-10 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 text-xs font-semibold text-white backdrop-blur-md transition hover:border-[#F3B562]/60 hover:bg-white/20"
        >
          {showAll ? (
            <>
              Tampilkan 6
              <ChevronUp className="h-4 w-4" aria-hidden="true" />
            </>
          ) : (
            <>
              Lihat semua 12
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </>
          )}
        </button>
      </div>

      <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
        {visiblePosters.map((poster) => (
          <button
            key={poster.id}
            type="button"
            onClick={() => setSelected(poster)}
            className="group flex flex-col text-left focus-visible:outline-none"
          >
            <div
              style={{
                background: `linear-gradient(160deg, ${poster.accentFrom}, ${poster.accentTo})`,
              }}
              className="flex aspect-[3/4] w-full flex-col justify-between rounded-2xl border border-white/20 p-4 shadow-lg transition group-hover:-translate-y-1 group-hover:border-[#F3B562]/70 group-focus-visible:ring-2 group-focus-visible:ring-[#F3B562]"
            >
              <span className="self-start rounded-full bg-[#0F171E]/55 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-[#F3B562]">
                {poster.category}
              </span>
              <div>
                <p className="font-mono text-2xl font-bold text-[#F3B562]">
                  {String(poster.order).padStart(2, "0")}
                </p>
                <h3 className="mt-1 text-base font-extrabold leading-snug text-white">
                  {poster.title}
                </h3>
              </div>
            </div>
            <p className="mt-2.5 w-full truncate text-sm font-bold text-white group-hover:text-[#F3B562]">
              {poster.title}
            </p>
            <p className="w-full truncate text-xs text-slate-200/80">
              ★ {poster.era} · {poster.acehWord}
            </p>
          </button>
        ))}
      </div>

      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="history-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0F171E]/80 p-4 backdrop-blur-md"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative w-full max-w-lg rounded-3xl border border-white/20 bg-[#1B2C37]/95 p-6 text-white shadow-2xl backdrop-blur-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              aria-label="Tutup detail poster"
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 flex h-11 w-11 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
            >
              <X className="h-5 w-5" />
            </button>

            <span className="inline-block rounded-full bg-[#F3B562]/15 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#F3B562]">
              {selected.category} · {selected.era}
            </span>
            <h3
              id="history-modal-title"
              className="mt-3 text-3xl font-extrabold text-white"
            >
              {selected.title}
            </h3>
            <p className="mt-1 text-base font-medium text-slate-200">
              {selected.subtitle}
            </p>
            <p className="mt-4 text-sm leading-relaxed text-slate-200/90">
              {selected.summary}
            </p>

            <div className="mt-5 rounded-2xl border border-[#F3B562]/25 bg-[#0F171E]/60 p-4">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-300">
                Kosakata Aceh Terkait
              </p>
              <p className="mt-1 text-xl font-bold text-[#F3B562]">
                {selected.acehWord}
              </p>
              <p className="text-sm text-slate-200">
                Arti: {selected.indonesianWord}
              </p>
            </div>

            <div className="mt-6 flex justify-end">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="min-h-11 rounded-full bg-[#F3B562] px-6 text-sm font-bold text-[#0F171E] transition hover:bg-[#FFE0A6]"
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
