import DictionarySection from "@/components/dictionary/DictionarySection";
import SiteNav from "@/components/layout/SiteNav";
import QuizHubSection from "@/components/quiz/QuizHubSection";
import PintuAcehStage from "@/components/tour/PintuAcehStage";

export default function HomePage() {
  return (
    <div className="min-h-screen text-[#FAF5EB]">
      <PintuAcehStage />

      <main
        id="landing"
        className="relative z-10 bg-gradient-to-b from-[#214E3C] via-[#16382B] to-[#0C1F17]"
      >
        <SiteNav />

        {/* Hub Kuis Bertema (Layout 100% mengikuti referensi Flix.id) */}
        <QuizHubSection />

        {/* Kamus Kosakata */}
        <DictionarySection />

        {/* Tentang */}
        <section
          id="tentang"
          aria-labelledby="tentang-heading"
          className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
        >
          <div className="rounded-3xl border border-white/15 bg-white/10 p-7 backdrop-blur-md sm:p-9">
            <h2
              id="tentang-heading"
              className="text-2xl font-bold tracking-tight text-white"
            >
              Tentang ACEH PEDIA
            </h2>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-100/85">
              Terinspirasi oleh motif Pintu Aceh (Pinto Khop dan ukiran kayu
              tradisional), ACEH PEDIA menghadirkan pengalaman membuka pintu
              menuju galeri sejarah pahlawan Aceh, kuis bertema, dan kamus
              kosakata dasar bahasa Aceh yang ramah anak.
            </p>
          </div>
        </section>

        {/* Footer */}
        <footer className="border-t border-white/15 bg-[#0C1F17] px-4 py-8 text-center text-xs text-slate-300">
          <p>ACEH PEDIA — Pintu Aceh, Galeri Sejarah &amp; Kuis Bahasa Aceh</p>
        </footer>
      </main>
    </div>
  );
}
