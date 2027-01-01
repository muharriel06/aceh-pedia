"use client";

import { useCallback, useEffect, useState } from "react";
import { ArrowRight, X } from "lucide-react";

const STORAGE_KEY = "aceh-pedia-onboarding-seen";
export const OPEN_ONBOARDING_EVENT = "aceh-pedia:open-onboarding";

const STEPS = [
  {
    image: "/images/hero-landscape.webp",
    alt: "Ilustrasi senja pegunungan Leuser dengan Rumoh Aceh menyala emas",
    title: "Peu haba! Selamat datang",
    body: "ACEH PEDIA adalah jurnal perjalanan untuk anak. Buka pintunya, kenali Acehnya: pahlawan, bahasa, dan budayanya.",
    note: "jak ta meuen, ayo bermain",
  },
  {
    image: "/images/quiz-pahlawan.webp",
    alt: "Ilustrasi pahlawan perempuan Aceh berbusana hijau emas",
    title: "Pilih tema kuis kesukaanmu",
    body: "Ada enam tema: Pahlawan, Hewan, Alam, Sejarah, Kuliner, dan Budaya. Ketuk kartunya, jawab soalnya, kumpulkan skor terbaikmu.",
    note: "salah tidak apa-apa, coba lagi",
  },
  {
    image: "/images/quiz-kuliner.webp",
    alt: "Kupi sanger dan jajanan khas Aceh",
    title: "Tebak kata dan kamus 300 kata",
    body: "Latih lidahmu menebak bahasa Aceh dari kartu warna, lalu cari arti kata apa pun di kamus Indonesia – Aceh.",
    note: "kupi dulu, baru meuen",
  },
  {
    image: "/images/quiz-sejarah.webp",
    alt: "Masjid Raya Baiturrahman saat matahari terbenam",
    title: "Jelajahi galeri 3D Pintu Aceh",
    body: "Scroll di dalam galeri untuk berjalan melewati poster pahlawan dan sejarah, lalu ketuk posternya untuk membaca kisahnya.",
    note: "selamat menjelajah",
  },
] as const;

export default function Onboarding() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);

  const close = useCallback(() => {
    setOpen(false);
    try {
      window.localStorage.setItem(STORAGE_KEY, "1");
    } catch {
      // abaikan error penyimpanan
    }
  }, []);

  useEffect(() => {
    let seen = false;
    try {
      seen = window.localStorage.getItem(STORAGE_KEY) === "1";
    } catch {
      seen = false;
    }
    // Tunggu loading screen rencong selesai sebelum menyapa.
    const timer = seen
      ? undefined
      : window.setTimeout(() => setOpen(true), 2600);

    const reopen = () => {
      setStep(0);
      setOpen(true);
    };
    window.addEventListener(OPEN_ONBOARDING_EVENT, reopen);
    return () => {
      if (timer) window.clearTimeout(timer);
      window.removeEventListener(OPEN_ONBOARDING_EVENT, reopen);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
      if (e.key === "ArrowRight") {
        setStep((s) => {
          if (s >= STEPS.length - 1) {
            close();
            return s;
          }
          return s + 1;
        });
      }
      if (e.key === "ArrowLeft") setStep((s) => Math.max(0, s - 1));
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, close]);

  if (!open) return null;

  const current = STEPS[step];
  const isLast = step === STEPS.length - 1;

  return (
    <div
      role="dialog"
      aria-label="Pengenalan ACEH PEDIA"
      aria-labelledby="onboarding-title"
      className="modal-in fixed right-4 bottom-4 left-4 z-[60] max-w-sm sm:right-6 sm:bottom-6 sm:left-auto sm:w-[calc(100vw-2rem)]"
    >
      <div className="relative overflow-hidden rounded-[1.75rem] border border-[#4A2E1B]/20 bg-[#FAF3E3] shadow-[8px_8px_0_rgba(20,83,45,0.25)]">
        <button
          type="button"
          onClick={close}
          aria-label="Lewati pengenalan"
          className="absolute top-3 right-3 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#14100C]/35 text-[#FAF3E3] transition hover:bg-[#14100C]/55"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>

        <div key={step} className="modal-in">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={current.image}
            alt={current.alt}
            className="aspect-[16/7] w-full object-cover object-[72%_center]"
          />
          <div className="px-5 pt-4">
            <h2
              id="onboarding-title"
              className="font-display text-2xl font-medium tracking-tight text-[#14532D]"
            >
              {current.title}
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#57493A]">
              {current.body}
            </p>
            <p
              aria-hidden="true"
              className="font-hand mt-2 -rotate-1 text-xl text-[#A31621]"
            >
              {current.note}
            </p>
          </div>
        </div>

        <div className="flex items-center justify-between gap-3 px-5 py-4">
          <div className="flex items-center gap-2" aria-hidden="true">
            {STEPS.map((s, i) => (
              <span
                key={s.title}
                className={`h-2.5 rounded-full transition-all duration-300 ${
                  i === step ? "w-8 bg-[#A31621]" : "w-2.5 bg-[#14532D]/25"
                }`}
              />
            ))}
          </div>
          <div className="flex items-center gap-2">
            {!isLast && (
              <button
                type="button"
                onClick={close}
                className="inline-flex min-h-11 items-center rounded-full px-3 text-sm font-bold text-[#57493A] transition hover:text-[#A31621]"
              >
                Lewati
              </button>
            )}
            <button
              type="button"
              onClick={() => (isLast ? close() : setStep(step + 1))}
              className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#A31621] px-5 text-sm font-bold text-[#FAF3E3] shadow-[3px_3px_0_#14532D] transition hover:-translate-y-0.5 hover:bg-[#7E1019]"
            >
              {isLast ? "Mulai Bermain" : "Lanjut"}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
        <span className="sr-only" aria-live="polite">
          Langkah {step + 1} dari {STEPS.length}: {current.title}
        </span>
      </div>
    </div>
  );
}
