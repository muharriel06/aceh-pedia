"use client";

import { useMemo, useState, type ReactNode } from "react";
import {
  Activity,
  Clock,
  Flame,
  Home,
  Leaf,
  PawPrint,
  Search,
  Sparkles,
  Trees,
  Users,
  Utensils,
} from "lucide-react";
import {
  CATEGORIES,
  WORDS,
  filterWords,
  getCategoryById,
} from "@/lib/data/vocabulary";

const CATEGORY_ICONS: Record<string, ReactNode> = {
  hewan: <PawPrint className="h-4 w-4" aria-hidden="true" />,
  tumbuhan: <Trees className="h-4 w-4" aria-hidden="true" />,
  "makanan-minuman": <Utensils className="h-4 w-4" aria-hidden="true" />,
  alam: <Leaf className="h-4 w-4" aria-hidden="true" />,
  "rumah-benda": <Home className="h-4 w-4" aria-hidden="true" />,
  tubuh: <Activity className="h-4 w-4" aria-hidden="true" />,
  keluarga: <Users className="h-4 w-4" aria-hidden="true" />,
  "kata-kerja": <Flame className="h-4 w-4" aria-hidden="true" />,
  sifat: <Sparkles className="h-4 w-4" aria-hidden="true" />,
  waktu: <Clock className="h-4 w-4" aria-hidden="true" />,
};

export default function DictionarySection() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");

  const filteredWords = useMemo(
    () =>
      filterWords(WORDS, {
        category: selectedCategory || undefined,
        q: query || undefined,
      }),
    [query, selectedCategory],
  );

  return (
    <section
      id="kamus"
      aria-labelledby="kamus-heading"
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
    >
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <h2
            id="kamus-heading"
            className="text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Kamus Kosakata Indonesia – Aceh
          </h2>
          <p className="mt-1 text-sm text-slate-200/85">
            Menampilkan {filteredWords.length} dari {WORDS.length} kosakata
            dalam 10 kategori.
          </p>
        </div>

        <div className="relative w-full sm:w-72">
          <Search
            className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-slate-200/70"
            aria-hidden="true"
          />
          <label htmlFor="kamus-search" className="sr-only">
            Cari kosakata Indonesia atau Aceh
          </label>
          <input
            id="kamus-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari kata Indonesia / Aceh..."
            className="min-h-11 w-full rounded-full border border-white/25 bg-[#0F171E]/75 py-2 pr-4 pl-10 text-sm text-white placeholder:text-slate-300/60 focus:border-[#F3B562] focus:outline-none"
          />
        </div>
      </div>

      {/* Category Pills */}
      <div
        role="group"
        aria-label="Filter kategori kosakata"
        className="mt-6 flex flex-wrap gap-2.5"
      >
        <button
          type="button"
          onClick={() => setSelectedCategory("")}
          aria-pressed={selectedCategory === ""}
          className={`inline-flex min-h-11 items-center gap-2 rounded-2xl border px-4 text-sm font-semibold backdrop-blur-md transition ${
            selectedCategory === ""
              ? "border-[#F3B562] bg-[#F3B562]/20 text-[#F3B562] shadow-lg"
              : "border-white/15 bg-white/10 text-slate-100 hover:bg-white/20"
          }`}
        >
          <Sparkles className="h-4 w-4" aria-hidden="true" />
          Semua ({WORDS.length})
        </button>

        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => setSelectedCategory(category.id)}
            aria-pressed={selectedCategory === category.id}
            className={`inline-flex min-h-11 items-center gap-2 rounded-2xl border px-4 text-sm font-semibold backdrop-blur-md transition ${
              selectedCategory === category.id
                ? "border-[#F3B562] bg-[#F3B562]/20 text-[#F3B562] shadow-lg"
                : "border-white/15 bg-white/10 text-slate-100 hover:bg-white/20"
            }`}
          >
            {CATEGORY_ICONS[category.id] ?? null}
            {category.name}
          </button>
        ))}
      </div>

      {/* Vocabulary Cards */}
      {filteredWords.length === 0 ? (
        <div className="mt-8 rounded-3xl border border-white/20 bg-white/10 p-8 text-center backdrop-blur-md">
          <p className="text-lg font-bold text-white">Kata tidak ditemukan</p>
          <p className="mt-1 text-sm text-slate-200/80">
            Coba kata kunci lain atau pilih kategori &ldquo;Semua&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("");
            }}
            className="mt-4 min-h-11 rounded-full bg-[#F3B562] px-6 text-sm font-bold text-[#0F171E] transition hover:bg-[#FFE0A6]"
          >
            Reset Pencarian
          </button>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-2 gap-3.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filteredWords.map((word) => {
            const category = getCategoryById(word.category_id);

            return (
              <article
                key={word.id}
                className="flex flex-col justify-between rounded-2xl border border-white/15 bg-white/10 p-4 backdrop-blur-md transition hover:-translate-y-0.5 hover:border-[#F3B562]/60 hover:bg-white/15"
              >
                <div>
                  <span className="inline-block rounded-full bg-[#0F171E]/60 px-2.5 py-0.5 text-[11px] font-medium text-slate-200">
                    {category?.name ?? "Umum"}
                  </span>
                  <h3 className="mt-3 truncate text-xl font-bold text-white">
                    {word.acehnese_text}
                  </h3>
                  <p className="mt-0.5 truncate text-sm text-slate-200/85">
                    {word.indonesian_text}
                  </p>
                </div>
                {word.tour_order && (
                  <p className="mt-3 font-mono text-[11px] text-[#F3B562]">
                    ★ Tur #{word.tour_order}
                  </p>
                )}
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}
