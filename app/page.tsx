import Link from "next/link";
import DictionarySection from "@/components/dictionary/DictionarySection";
import WordGameSection from "@/components/game/WordGameSection";
import HistoryShowcaseSection from "@/components/history/HistoryShowcaseSection";
import SiteNav from "@/components/layout/SiteNav";
import Onboarding from "@/components/onboarding/Onboarding";
import QuizHubSection from "@/components/quiz/QuizHubSection";
import PintuAcehStage from "@/components/tour/PintuAcehStage";

export default function HomePage() {
  return (
    <div className="min-h-screen text-[#1C1917]">
      <PintuAcehStage />
      <Onboarding />

      <main
        id="landing"
        className="relative z-10 bg-[#FAF3E3]"
      >
        <SiteNav />

        {/* Hub Kuis Bertema (Layout 100% mengikuti referensi Flix.id) */}
        <QuizHubSection />

        {/* Tebak Kata */}
        <WordGameSection />

        {/* Kamus Kosakata */}
        <DictionarySection />

        {/* Poster Pahlawan & Sejarah */}
        <HistoryShowcaseSection />

        {/* Tentang */}
        <section
          id="tentang"
          aria-labelledby="tentang-heading"
          className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden px-4 py-12 sm:px-10 sm:py-16"
        >
          {/* Ilustrasi rencong sebagai latar parallax */}
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/rencong-line.webp"
            alt=""
            aria-hidden="true"
            className="parallax-mid pointer-events-none absolute top-0 -right-20 w-[42rem] max-w-none opacity-20 mix-blend-multiply select-none lg:right-0"
          />
          <div className="reveal relative border-t border-[#4A2E1B]/25 pt-10">
            <h2
              id="tentang-heading"
              className="font-display max-w-3xl text-4xl font-medium tracking-tight text-[#14532D] sm:text-5xl"
            >
              Tentang ACEH PEDIA
            </h2>
            <div className="mt-5 h-px w-16 bg-[#A31621]" aria-hidden="true" />
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#1C1917]">
              Terinspirasi oleh motif Pintu Aceh, Pinto Khop dan ukiran kayu
              tradisional, ACEH PEDIA adalah jurnal perjalanan untuk anak:
              membuka pintu menuju galeri sejarah pahlawan Aceh, kuis
              bertema, tebak kata, dan kamus kosakata dasar bahasa Aceh.
            </p>
            <p
              aria-hidden="true"
              className="font-hand mt-4 -rotate-1 text-3xl text-[#A31621]"
            >
              tanah rencong, dibuat di Aceh untuk anak Aceh
            </p>

            <div className="stagger mt-10 grid grid-cols-2 gap-4 lg:grid-cols-4">
              {[
                { href: "/#kuis", value: "6", label: "Tema kuis", bg: "bg-[#F3E0D2]" },
                { href: "/#game", value: "12", label: "Soal tebak kata", bg: "bg-[#DCEBD2]" },
                { href: "/#kamus", value: "300", label: "Kosakata kamus", bg: "bg-[#EFE3C8]" },
                { href: "/#sejarah", value: "12", label: "Poster sejarah", bg: "bg-[#D8E8DC]" },
              ].map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className={`group relative overflow-hidden rounded-[1.5rem] p-5 transition sm:rounded-[1.75rem] sm:p-6 duration-200 hover:-translate-y-1 hover:shadow-[6px_6px_0_rgba(74,46,27,0.3)] ${item.bg}`}
                >
                  <span
                    aria-hidden="true"
                    className="absolute -top-6 -right-6 h-20 w-20 rounded-full bg-white/35 transition duration-300 group-hover:scale-125"
                  />
                  <span className="font-display relative block text-4xl sm:text-5xl font-medium text-[#14532D] transition group-hover:text-[#A31621]">
                    {item.value}
                  </span>
                  <span className="relative mt-1 block text-sm font-semibold text-[#57493A]">
                    {item.label} →
                  </span>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Footer sampul belakang */}
        <footer className="bg-[#0E3B2E] px-4 py-14 text-[#F7F0DF] sm:px-10">
          <div className="mx-auto grid max-w-7xl gap-10 sm:grid-cols-3">
            <div>
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/door/motif-pinto-aceh.png"
                alt=""
                aria-hidden="true"
                className="spin-slow h-14 w-14 object-contain"
              />
              <p className="font-display mt-3 text-2xl font-semibold tracking-wide">
                ACEH PEDIA
              </p>
              <p className="mt-1 font-mono text-[10px] tracking-[0.3em] text-[#E9B44C] uppercase">
                Jurnal Perjalanan Serambi
              </p>
            </div>
            <nav aria-label="Bab jurnal" className="text-sm">
              <p className="font-mono text-[10px] tracking-[0.28em] text-[#E9B44C] uppercase">
                Bab Jurnal
              </p>
              <ul className="mt-2">
                <li><Link className="inline-flex min-h-11 items-center transition hover:text-[#E9B44C]" href="/#kuis">01 — Kuis Bertema</Link></li>
                <li><Link className="inline-flex min-h-11 items-center transition hover:text-[#E9B44C]" href="/#game">02 — Tebak Kata</Link></li>
                <li><Link className="inline-flex min-h-11 items-center transition hover:text-[#E9B44C]" href="/#kamus">03 — Kamus Kosakata</Link></li>
                <li><Link className="inline-flex min-h-11 items-center transition hover:text-[#E9B44C]" href="/#sejarah">04 — Pahlawan &amp; Sejarah</Link></li>
                <li><Link className="inline-flex min-h-11 items-center transition hover:text-[#E9B44C]" href="/#tur">Galeri 3D Pintu Aceh</Link></li>
              </ul>
            </nav>
            <div>
              <p
                aria-hidden="true"
                className="font-hand text-3xl text-[#E9B44C]"
              >
                peu haba? sampai jumpa lagi
              </p>
              <p className="mt-3 text-sm leading-relaxed text-[#F7F0DF]/80">
                Pintu Aceh, galeri sejarah, dan kuis bahasa Aceh untuk anak.
              </p>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
