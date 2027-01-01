"use client";

import { useMemo, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import {
  CATEGORIES,
  WORDS,
  filterWords,
  getCategoryById,
} from "@/lib/data/vocabulary";

const PAGE_SIZE = 24;
const CARD_COLORS = [
  "bg-[#F3E0D2]",
  "bg-[#DCEBD2]",
  "bg-[#D8E8DC]",
  "bg-[#EFE3C8]",
  "bg-[#F6E3C5]",
  "bg-[#E9DFD2]",
] as const;

export default function DictionarySection() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("");
  const [page, setPage] = useState(1);
  const sectionRef = useRef<HTMLElement>(null);

  const filteredWords = useMemo(
    () =>
      filterWords(WORDS, {
        category: selectedCategory || undefined,
        q: query || undefined,
      }),
    [query, selectedCategory],
  );

  const totalPages = Math.max(1, Math.ceil(filteredWords.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const pageWords = filteredWords.slice(
    (safePage - 1) * PAGE_SIZE,
    safePage * PAGE_SIZE,
  );
  const rangeStart =
    filteredWords.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1;
  const rangeEnd = Math.min(safePage * PAGE_SIZE, filteredWords.length);

  const goToPage = (next: number) => {
    setPage(Math.min(Math.max(1, next), totalPages));
    sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  // Nomor halaman yang ditampilkan: awal, sekitar halaman aktif, dan akhir.
  const pageNumbers = useMemo(() => {
    const nums = new Set<number>([1, totalPages, safePage - 1, safePage, safePage + 1]);
    return [...nums]
      .filter((n) => n >= 1 && n <= totalPages)
      .sort((a, b) => a - b);
  }, [safePage, totalPages]);

  return (
    <section
      id="kamus"
      ref={sectionRef}
      aria-labelledby="kamus-heading"
      className="relative left-1/2 w-screen -translate-x-1/2 px-4 py-12 sm:px-10 sm:py-16"
    >
      <div className="reveal flex flex-col gap-6 border-t border-[#4A2E1B]/25 pt-10 lg:flex-row lg:items-end lg:justify-between">
        <div>
          <h2
            id="kamus-heading"
            className="font-display text-4xl font-medium tracking-tight text-[#14532D] sm:text-5xl"
          >
            Indeks Kata
            <br />
            Indonesia – Aceh
          </h2>
          <p className="mt-3 text-sm text-[#57493A]" aria-live="polite">
            Menampilkan {rangeStart}–{rangeEnd} dari {filteredWords.length}{" "}
            kosakata dalam {CATEGORIES.length} kategori.
          </p>
        </div>

        <div className="relative w-full lg:w-96">
          <Search
            className="pointer-events-none absolute top-1/2 left-5 h-5 w-5 -translate-y-1/2 text-[#A31621]"
            aria-hidden="true"
          />
          <label htmlFor="kamus-search" className="sr-only">
            Cari kosakata Indonesia atau Aceh
          </label>
          <input
            id="kamus-search"
            type="search"
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Cari kata Indonesia / Aceh..."
            className="min-h-14 w-full rounded-full border border-[#4A2E1B]/30 bg-[#FFFDF7] py-3 pr-5 pl-13 font-display text-lg text-[#1C1917] placeholder:text-[#57493A]/70 focus:border-[#A31621] focus:ring-2 focus:ring-[#A31621]/30 focus:outline-none"
          />
        </div>
      </div>

      {/* Filter kategori sebagai chip */}
      <div
        role="group"
        aria-label="Filter kategori kosakata"
        className="mt-8 flex flex-wrap gap-2.5"
      >
        <button
          type="button"
          onClick={() => {
            setSelectedCategory("");
            setPage(1);
          }}
          aria-pressed={selectedCategory === ""}
          className={`inline-flex min-h-11 items-center rounded-full px-5 text-sm font-bold transition ${
            selectedCategory === ""
              ? "bg-[#A31621] text-[#FAF3E3] shadow-[3px_3px_0_#14532D]"
              : "border border-[#4A2E1B]/30 bg-[#FFFDF7] text-[#57493A] hover:-translate-y-0.5 hover:border-[#14532D] hover:text-[#14532D]"
          }`}
        >
          Semua ({WORDS.length})
        </button>
        {CATEGORIES.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() => {
              setSelectedCategory(category.id);
              setPage(1);
            }}
            aria-pressed={selectedCategory === category.id}
            className={`inline-flex min-h-11 items-center rounded-full px-5 text-sm font-bold transition ${
              selectedCategory === category.id
                ? "bg-[#A31621] text-[#FAF3E3] shadow-[3px_3px_0_#14532D]"
                : "border border-[#4A2E1B]/30 bg-[#FFFDF7] text-[#57493A] hover:-translate-y-0.5 hover:border-[#14532D] hover:text-[#14532D]"
            }`}
          >
            {category.name}
          </button>
        ))}
      </div>

      {/* Kartu kata */}
      {filteredWords.length === 0 ? (
        <div className="mt-10 rounded-[2rem] border border-[#14532D]/20 bg-[#FFFDF7] px-6 py-14 text-center">
          <p className="font-display text-2xl font-medium text-[#14532D]">
            Kata tidak ditemukan
          </p>
          <p className="mt-1 text-sm text-[#57493A]">
            Coba kata kunci lain atau pilih kategori &ldquo;Semua&rdquo;.
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery("");
              setSelectedCategory("");
              setPage(1);
            }}
            className="mt-5 min-h-11 rounded-full bg-[#A31621] px-6 text-sm font-bold text-[#FAF3E3] transition hover:-translate-y-0.5 hover:bg-[#7E1019]"
          >
            Reset Pencarian
          </button>
        </div>
      ) : (
        <>
          <div className="mt-8 stagger grid grid-cols-2 gap-4 md:grid-cols-3 xl:grid-cols-4">
            {pageWords.map((word, index) => {
              const category = getCategoryById(word.category_id);
              return (
                <article
                  key={word.id}
                  className={`group relative overflow-hidden rounded-[1.5rem] p-4 transition sm:rounded-[1.75rem] duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0_rgba(74,46,27,0.3)] sm:p-6 ${CARD_COLORS[index % CARD_COLORS.length]}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-6 -right-6 h-20 w-20 rounded-full bg-white/35 transition duration-300 group-hover:scale-125"
                  />
                  <div className="relative">
                    {selectedCategory === "" && (
                      <span className="inline-flex rounded-full bg-white/60 px-3 py-1 text-[11px] font-bold tracking-wide text-[#A31621] uppercase">
                        {category?.name ?? "Umum"}
                      </span>
                    )}
                    <h3 className="font-display mt-3 text-2xl font-medium break-words text-[#14532D] transition duration-200 group-hover:text-[#A31621] sm:text-4xl">
                      {word.acehnese_text}
                    </h3>
                    <p className="mt-1 text-sm break-words text-[#57493A] italic">
                      {word.indonesian_text}
                    </p>
                    {word.tour_order && (
                      <p
                        aria-hidden="true"
                        className="font-hand mt-2 text-xl text-[#A31621]"
                      >
                        kata tur #{word.tour_order}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <nav
              aria-label="Halaman kamus"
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
              {pageNumbers.map((num, i) => (
                <span key={num} className="inline-flex items-center gap-2">
                  {i > 0 && pageNumbers[i - 1] < num - 1 && (
                    <span aria-hidden="true" className="px-1 text-[#57493A]">
                      …
                    </span>
                  )}
                  <button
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
                </span>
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
              <span className="ml-2 text-sm text-[#57493A]" aria-live="polite">
                Halaman {safePage} dari {totalPages}
              </span>
            </nav>
          )}
        </>
      )}
    </section>
  );
}
