"use client";

import { useEffect, useMemo, useState } from "react";
import Link from "next/link";
import { QUIZ_THEMES } from "@/lib/data/quizzes";
import { HISTORY_POSTERS } from "@/lib/data/history";
import { WORDS } from "@/lib/data/vocabulary";

const PROGRESS_KEY = "aceh-pedia-quiz-progress";

type CompletedMap = Record<string, { score: number; total: number }>;

const CATEGORIES = [
  "Semua",
  "Pahlawan",
  "Sejarah",
  "Hewan",
  "Alam",
  "Kuliner",
  "Budaya",
] as const;

const CARD_STYLE: Record<string, { bg: string; desc: string }> = {
  Pahlawan: {
    bg: "#F3E0D2",
    desc: "Kenali Cut Nyak Dhien, Teuku Umar, dan para pejuang Tanah Rencong.",
  },
  Hewan: {
    bg: "#DCEBD2",
    desc: "Dari gajah Leuser sampai manok dan mie, hafalkan nama hewan dalam bahasa Aceh.",
  },
  Alam: {
    bg: "#D8E8DC",
    desc: "Gunung, laut, dan sungai Aceh, plus kata Aceh untuk menyebutnya.",
  },
  Sejarah: {
    bg: "#EFE3C8",
    desc: "Masjid Raya, Pinto Khop, dan kisah kesultanan yang pernah berjaya.",
  },
  Kuliner: {
    bg: "#F6E3C5",
    desc: "Kupi sanger dan jajanan khas, belajar kata Aceh sambil membayangkan rasanya.",
  },
  Budaya: {
    bg: "#E9DFD2",
    desc: "Rumoh Aceh, rencong, dan adat yang hidup sampai hari ini.",
  },
};

export default function QuizHubSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [completed, setCompleted] = useState<CompletedMap>({});

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(PROGRESS_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
          const clean: CompletedMap = {};
          for (const [id, value] of Object.entries(parsed)) {
            if (
              value &&
              typeof value === "object" &&
              typeof (value as { score?: unknown }).score === "number" &&
              typeof (value as { total?: unknown }).total === "number"
            ) {
              clean[id] = value as { score: number; total: number };
            }
          }
          setCompleted(clean);
        }
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const filteredQuizzes = useMemo(() => {
    if (selectedCategory === "Semua") return QUIZ_THEMES;
    return QUIZ_THEMES.filter((quiz) => quiz.category === selectedCategory);
  }, [selectedCategory]);

  const heroQuiz =
    QUIZ_THEMES.find((quiz) => quiz.id === "kuis-pahlawan") ?? QUIZ_THEMES[0];
  const adventureQuiz =
    QUIZ_THEMES.find((quiz) => quiz.id === "kuis-sejarah") ?? QUIZ_THEMES[0];

  return (
    <section
      id="kuis"
      aria-labelledby="kuis-heading"
      className="mx-auto max-w-7xl px-4 pt-6 pb-16 sm:px-10"
    >
      <h1 id="kuis-heading" className="sr-only">
        Kuis Bahasa &amp; Sejarah Aceh
      </h1>

      <div className="relative left-1/2 flex min-h-[calc(100svh-4.5rem)] w-screen -translate-x-1/2 flex-col overflow-hidden">
        {/* Lapisan belakang: lanskap Leuser + Rumoh Aceh menyala senja */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-landscape.webp"
          alt=""
          aria-hidden="true"
          className="hero-kenburns parallax-bg pointer-events-none absolute inset-0 h-[112%] w-full object-cover object-[72%_center] select-none lg:object-center"
        />
        {/* Awan melayang pelan */}
        <div aria-hidden="true" className="hero-cloud pointer-events-none absolute top-[12%] left-[8%] h-10 w-64 rounded-full bg-white/35 blur-xl" />
        <div aria-hidden="true" className="hero-cloud-slow pointer-events-none absolute top-[22%] right-[14%] h-8 w-48 rounded-full bg-white/25 blur-xl" />
        {/* Burung melintas */}
        <svg aria-hidden="true" viewBox="0 0 60 20" className="hero-birds pointer-events-none absolute top-[16%] left-0 w-16 text-[#0E3B2E]/60" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <path d="M2 12 Q8 6 14 12 Q20 6 26 12" />
          <path d="M34 6 Q39 1 44 6 Q49 1 54 6" />
        </svg>
        {/* Kunang-kunang di atas siluet */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[18%] h-24">
          <span className="hero-firefly absolute left-[18%] top-6 h-1.5 w-1.5 rounded-full bg-[#E9B44C]" />
          <span className="hero-firefly absolute left-[42%] top-12 h-1 w-1 rounded-full bg-[#E9B44C]" style={{ animationDelay: "0.9s" }} />
          <span className="hero-firefly absolute left-[66%] top-4 h-1.5 w-1.5 rounded-full bg-[#E9B44C]" style={{ animationDelay: "1.7s" }} />
          <span className="hero-firefly absolute left-[84%] top-14 h-1 w-1 rounded-full bg-[#E9B44C]" style={{ animationDelay: "0.4s" }} />
        </div>
        {/* Lapisan depan: siluet bukit dan kelapa, bergerak paling cepat */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/images/hero-foreground.webp"
          alt=""
          aria-hidden="true"
          className="parallax-front pointer-events-none absolute -bottom-6 left-0 w-full select-none"
        />

        {/* Titik jelajah: hover untuk keterangan singkat */}
        {[
          {
            label: "Rumoh Aceh",
            desc: "Rumah panggung tradisional Aceh, berdiri di atas tiang kayu dengan ukiran warna-warni.",
            className: "right-[16%] bottom-[38%]",
            tipClassName: "right-0",
          },
          {
            label: "Pegunungan Leuser",
            desc: "Hutan hujan tropis tempat gajah, orangutan, dan harimau Sumatera hidup.",
            className: "left-[12%] bottom-[46%]",
            tipClassName: "left-0",
          },
          {
            label: "Sungai & Jembatan",
            desc: "Sungai-sungai Aceh mengalir dari pegunungan ke laut, menghubungkan kampung-kampung.",
            className: "left-[38%] bottom-[30%]",
            tipClassName: "left-1/2 -translate-x-1/2",
          },
          {
            label: "Senja Serambi",
            desc: "Aceh dijuluki Serambi Mekkah, pintu masuk Islam ke Nusantara.",
            className: "right-[34%] top-[24%]",
            tipClassName: "left-1/2 -translate-x-1/2",
          },
        ].map((spot) => (
          <div
            key={spot.label}
            className={"group absolute z-10 hidden sm:block " + spot.className}
          >
            <button
              type="button"
              aria-label={spot.label + ": " + spot.desc}
              className="relative flex h-24 w-24 -translate-x-1/2 translate-y-1/2 cursor-pointer items-center justify-center rounded-full focus-visible:outline-none"
            >
              <span
                aria-hidden="true"
                className="absolute h-14 w-14 scale-75 rounded-full border border-[#FAF3E3]/90 opacity-0 shadow-[0_0_0_1px_rgba(14,59,46,0.25)] transition duration-300 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
              />
              <span
                aria-hidden="true"
                className="absolute h-20 w-20 scale-75 rounded-full border border-[#E9B44C]/60 opacity-0 transition duration-500 group-hover:scale-100 group-hover:opacity-100 group-focus-visible:scale-100 group-focus-visible:opacity-100"
              />
            </button>
            <div
              role="tooltip"
              className={"pointer-events-none absolute bottom-full mb-2 w-56 translate-y-1 rounded-2xl bg-[#0E3B2E]/92 p-4 opacity-0 shadow-xl backdrop-blur-sm transition duration-200 group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:translate-y-0 group-focus-within:opacity-100 " + spot.tipClassName}
            >
              <p className="font-display text-lg font-medium text-[#E9B44C]">
                {spot.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-[#FAF3E3]">
                {spot.desc}
              </p>
            </div>
          </div>
        ))}

        <div className="hero-content relative mx-auto flex w-full max-w-3xl flex-col items-center px-4 pt-14 text-center sm:pt-20">
          <h2 className="font-display text-[2.65rem] leading-[1.02] font-medium tracking-tight text-[#0E3B2E] sm:text-6xl lg:text-7xl">
            <span className="block overflow-hidden pb-1">
              <span className="hero-line block">Buka Pintunya,</span>
            </span>
            <span className="block overflow-hidden pb-2">
              <span className="hero-line block" style={{ animationDelay: "0.14s" }}>Kenali Acehnya.</span>
            </span>
          </h2>
          <p style={{ animationDelay: "0.3s" }} className="hero-rise mt-5 max-w-xl text-base leading-relaxed text-[#4A2E1B]">
            Kuis pahlawan, tebak kata, kamus kosakata, dan poster sejarah
            Aceh, dikumpulkan dalam satu jurnal perjalanan untuk anak.
          </p>
          <div style={{ animationDelay: "0.45s" }} className="hero-rise mt-7 flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            <Link
              href={`/kuis/${heroQuiz.id}`}
              className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#A31621] px-7 text-sm font-bold text-[#FAF3E3] shadow-lg transition duration-200 hover:-translate-y-0.5 hover:bg-[#7E1019]"
            >
              Mulai Kuis Pahlawan →
            </Link>
            <Link
              href={`/kuis/${adventureQuiz.id}`}
              className="inline-flex min-h-12 items-center text-sm font-semibold text-[#14532D] underline decoration-[#B8893E] underline-offset-4 transition hover:text-[#A31621]"
            >
              atau mulai dari sejarah →
            </Link>
          </div>
          <p
            aria-hidden="true"
            style={{ animationDelay: "0.6s" }} className="hero-rise font-hand mt-6 -rotate-2 text-2xl text-[#A31621]"
          >
            peu haba, Aceh? jak ta meuen!
          </p>
        </div>

        <div className="relative mt-auto px-4 pb-6 sm:px-10">
          <p
            aria-hidden="true"
            className="scroll-cue font-hand mb-4 text-center text-xl text-[#FAF3E3]"
          >
            scroll ke bawah, jurnalnya baru mulai ↓
          </p>
          <dl className="stagger mx-auto grid w-full max-w-7xl grid-cols-2 border-y border-[#FAF3E3]/30 lg:grid-cols-4">
            {[
              { value: QUIZ_THEMES.length, label: "Tema kuis" },
              { value: WORDS.length, label: "Kosakata kamus" },
              { value: HISTORY_POSTERS.length, label: "Poster sejarah" },
              { value: 1, label: "Galeri 3D Pintu Aceh" },
            ].map((stat, index) => (
              <div
                key={stat.label}
                className={`border-[#FAF3E3]/30 px-4 py-4 text-center ${index % 2 === 1 ? "border-l" : ""} ${index > 0 ? "lg:border-l" : ""} ${index >= 2 ? "border-t lg:border-t-0" : ""}`}
              >
                <dd className="font-display text-4xl font-semibold text-[#E9B44C]">
                  {stat.value}
                </dd>
                <dt className="mt-1 font-mono text-[10px] tracking-[0.2em] text-[#FAF3E3]/85 uppercase">
                  {stat.label}
                </dt>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div
        role="group"
        aria-label="Kategori tema kuis"
        className="mt-8 flex flex-wrap gap-x-5 gap-y-1 border-b border-[#14532D]/20"
      >
        {CATEGORIES.map((category) => {
          const isActive = selectedCategory === category;
          return (
            <button
              key={category}
              type="button"
              onClick={() => setSelectedCategory(category)}
              aria-pressed={isActive}
              className={`-mb-px min-h-11 border-b-2 px-1 text-sm font-semibold transition ${
                isActive
                  ? "border-[#A31621] text-[#14532D]"
                  : "border-transparent text-[#57493A] hover:text-[#14532D]"
              }`}
            >
              {category}
            </button>
          );
        })}
      </div>

      <div className="reveal relative left-1/2 mt-14 flex w-screen -translate-x-1/2 flex-wrap items-end justify-between gap-4 border-t border-[#4A2E1B]/25 px-4 pt-8 sm:px-10">
        <div>
          <h3 className="font-display text-4xl font-medium tracking-tight text-[#14532D] sm:text-5xl">
            {selectedCategory === "Semua"
              ? "Pilih Tema Kuis"
              : `Kuis Tema ${selectedCategory}`}
          </h3>
        </div>
        <p className="max-w-xs text-sm leading-relaxed text-[#57493A]">
          {filteredQuizzes.length} tema perjalanan. Empat soal tiap tema,
          skor terbaikmu tersimpan di perangkat ini.
        </p>
      </div>

      {filteredQuizzes.length === 0 ? (
        <div className="mt-5 border-y border-[#14532D]/20 py-10 text-center">
          <p className="text-base font-bold text-[#1C1917]">
            Belum ada kuis di filter ini
          </p>
          <button
            type="button"
            onClick={() => setSelectedCategory("Semua")}
            className="mt-3 min-h-11 rounded-xl bg-[#E9B44C] px-5 text-xs font-bold text-[#14100C]"
          >
            Tampilkan Semua Kuis
          </button>
        </div>
      ) : (
        <div className="stagger relative left-1/2 mt-8 flex w-screen -translate-x-1/2 flex-col gap-4 px-4 sm:px-10 lg:h-[26rem] lg:flex-row">
          {filteredQuizzes.map((quiz) => {
            const doneInfo = completed[quiz.id];
            const style = CARD_STYLE[quiz.category] ?? CARD_STYLE.Budaya;

            return (
              <Link
                key={quiz.id}
                href={`/kuis/${quiz.id}`}
                style={{ backgroundColor: style.bg }}
                className="group relative min-h-64 overflow-hidden rounded-[2rem] text-left transition-[flex] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:ring-2 focus-visible:ring-[#A31621] focus-visible:outline-none lg:min-h-0 lg:flex-1 lg:hover:flex-[2.6] lg:focus-visible:flex-[2.6]"
              >
                {/* Foto di sisi kanan, mengintip saat kartu menyempit */}
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={quiz.posterImage}
                  alt=""
                  aria-hidden="true"
                  className="absolute top-0 right-0 h-full w-[34%] rounded-l-[2rem] object-cover transition duration-700 group-hover:scale-105"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-10 -left-10 h-36 w-36 rounded-full bg-white/25"
                />
                <span
                  aria-hidden="true"
                  className="absolute bottom-16 left-24 h-16 w-16 rounded-full bg-white/20"
                />

                <span className="relative flex h-full max-w-[64%] flex-col p-5 sm:p-6">
                  {doneInfo && (
                    <span
                      className={`mb-3 w-fit -rotate-3 border-2 px-2 py-0.5 font-mono text-[10px] font-bold tracking-[0.18em] uppercase ${
                        doneInfo
                          ? "border-[#1E6B4F] bg-[#FAF3E3]/90 text-[#1E6B4F]"
                          : "border-[#A31621] bg-[#FAF3E3]/90 text-[#A31621]"
                      }`}
                    >
                      Selesai
                    </span>
                  )}
                  <span className="font-display text-2xl leading-tight font-medium text-[#1C1917]">
                    {quiz.title}
                  </span>
                  <span className="mt-3 text-sm leading-relaxed text-[#57493A] transition duration-500 lg:opacity-0 lg:group-hover:opacity-100 lg:group-focus-visible:opacity-100">
                    {style.desc}
                  </span>
                  <span className="mt-auto flex items-center justify-between gap-3 pt-6">
                    <span className="text-sm font-semibold text-[#1C1917]">
                      {doneInfo
                        ? `Skor ${doneInfo.score} dari ${doneInfo.total}`
                        : "Mulai kuis"}
                    </span>
                    <span
                      aria-hidden="true"
                      className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white text-[#14532D] transition duration-500 group-hover:rotate-45 group-hover:bg-[#14532D] group-hover:text-[#FAF3E3]"
                    >
                      ↗
                    </span>
                  </span>
                  <span className="mt-2 text-[11px] tracking-wide text-[#57493A] uppercase">
                    {quiz.questions.length} soal · boleh coba lagi
                  </span>
                </span>
              </Link>
            );
          })}
        </div>
      )}

    </section>
  );
}
