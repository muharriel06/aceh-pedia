"use client";

import Link from "next/link";
import { useParams } from "next/navigation";
import { useState } from "react";
import { ArrowLeft, CheckCircle2, RotateCcw, Trophy, XCircle } from "lucide-react";
import { QUIZ_THEMES } from "@/lib/data/quizzes";

const PROGRESS_KEY = "aceh-pedia-quiz-progress";
const OPTION_COLORS = [
  "bg-[#1E6B4F] text-[#F7F0DF]",
  "bg-[#A31621] text-[#F7F0DF]",
  "bg-[#E9B44C] text-[#14100C]",
] as const;
type CompletedMap = Record<string, { score: number; total: number }>;

export default function QuizPage() {
  const params = useParams<{ id: string }>();
  const quiz = QUIZ_THEMES.find((q) => q.id === params.id);

  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [wrongAttempt, setWrongAttempt] = useState(false);
  const [wrongOptions, setWrongOptions] = useState<number[]>([]);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);
  const [started, setStarted] = useState(false);

  if (!quiz) {
    return (
      <main className="mx-auto flex min-h-svh max-w-3xl flex-col items-center justify-center px-4 text-center">
        <h1 className="font-display text-4xl text-[#14532D]">
          Kuis tidak ditemukan
        </h1>
        <Link
          href="/#kuis"
          className="mt-6 inline-flex min-h-12 items-center rounded-full bg-[#A31621] px-6 text-sm font-bold text-[#FAF3E3]"
        >
          Kembali ke daftar kuis
        </Link>
      </main>
    );
  }

  const question = quiz.questions[qIndex];
  const total = quiz.questions.length;
  const others = QUIZ_THEMES.filter((q) => q.id !== quiz.id);

  const choose = (idx: number) => {
    if (isCorrect) return;
    setSelectedOpt(idx);
    if (idx === question.correctIndex) {
      setIsCorrect(true);
      if (!wrongAttempt) setScore((s) => s + 1);
    } else {
      setWrongAttempt(true);
      setWrongOptions((prev) => (prev.includes(idx) ? prev : [...prev, idx]));
    }
  };

  const next = () => {
    if (qIndex + 1 >= total) {
      setFinished(true);
      try {
        const raw = window.localStorage.getItem(PROGRESS_KEY);
        const prev: CompletedMap = raw ? (JSON.parse(raw) as CompletedMap) : {};
        const nextMap: CompletedMap = {
          ...prev,
          [quiz.id]: {
            score: Math.max(prev[quiz.id]?.score ?? 0, score),
            total,
          },
        };
        window.localStorage.setItem(PROGRESS_KEY, JSON.stringify(nextMap));
      } catch {
        // abaikan error penyimpanan
      }
      return;
    }
    setQIndex((i) => i + 1);
    setSelectedOpt(null);
    setWrongAttempt(false);
    setWrongOptions([]);
    setIsCorrect(false);
  };

  const restart = () => {
    setQIndex(0);
    setSelectedOpt(null);
    setWrongAttempt(false);
    setWrongOptions([]);
    setIsCorrect(false);
    setScore(0);
    setFinished(false);
  };

  return (
    <main className="relative min-h-svh overflow-x-clip px-4 py-8 sm:px-10">
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/door/motif-pinto-aceh.png"
        alt=""
        aria-hidden="true"
        className="parallax-mid pointer-events-none absolute -right-24 -bottom-24 w-[28rem] max-w-none opacity-[0.07] select-none"
      />

      <div className="relative mx-auto w-full max-w-7xl">
        <Link
          href="/#kuis"
          className="inline-flex min-h-11 items-center gap-2 text-sm font-semibold text-[#14532D] underline decoration-[#B8893E] underline-offset-4 transition hover:text-[#A31621]"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          Kembali ke daftar kuis
        </Link>

        <div className="mt-8 grid items-start gap-10 lg:grid-cols-12">
          <div className="lg:sticky lg:top-10 lg:col-span-4">
            <p className="font-display text-lg text-[#A31621] italic">
              Kuis {quiz.category}
            </p>
            <h1 className="font-display mt-1 text-4xl leading-[1.02] font-medium tracking-tight text-[#14532D] sm:text-6xl">
              {quiz.title}
            </h1>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={quiz.posterImage}
              alt={quiz.title}
              className="mt-6 aspect-[3/4] w-full rounded-t-[6rem] rounded-b-[2rem] border border-[#B8893E]/60 object-cover object-top shadow-[8px_8px_0_rgba(20,83,45,0.18)]"
            />
          </div>

          <div className="lg:col-span-8">
            {!started ? (
              <div className="rounded-[2rem] border border-[#4A2E1B]/30 bg-[#FFFDF7] px-5 py-12 sm:px-6 sm:py-16 text-center">
                <p aria-hidden="true" className="font-hand -rotate-2 text-2xl text-[#A31621]">
                  siap? jak ta meuen!
                </p>
                <h2 className="font-display mt-3 text-4xl font-medium text-[#14532D]">
                  {total} Soal Menunggumu
                </h2>
                <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[#57493A]">
                  Pilih jawaban yang paling tepat. Salah tidak apa-apa,
                  kamu boleh coba lagi.
                </p>
                <button
                  type="button"
                  onClick={() => setStarted(true)}
                  className="mt-8 inline-flex min-h-14 items-center gap-2 rounded-full bg-[#A31621] px-10 text-base font-bold text-[#FAF3E3] shadow-[6px_6px_0_rgba(20,83,45,0.35)] transition hover:-translate-y-0.5 hover:bg-[#7E1019]"
                >
                  Mulai Kuis →
                </button>
              </div>
            ) : finished ? (
              <div className="rounded-[2rem] border border-[#4A2E1B]/25 bg-[#FFFDF7] p-8 text-center sm:p-12">
                <Trophy
                  className="mx-auto h-14 w-14 text-[#B8893E]"
                  aria-hidden="true"
                />
                <h2 className="font-display mt-4 text-4xl font-medium text-[#14532D]">
                  Kuis Selesai!
                </h2>
                <p className="mt-3 text-lg text-[#57493A]">
                  Skor kamu:{" "}
                  <span className="font-extrabold text-[#A31621]">
                    {score} / {total}
                  </span>
                </p>
                <p
                  aria-hidden="true"
                  className="font-hand mt-4 -rotate-2 text-2xl text-[#14532D]"
                >
                  {score === total
                    ? "meutuwah! semua benar"
                    : "coba lagi, pasti bisa"}
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={restart}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#A31621] px-6 text-sm font-bold text-[#FAF3E3] shadow-[4px_4px_0_#14532D] transition hover:-translate-y-0.5"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Main Lagi
                  </button>
                  <Link
                    href="/#kuis"
                    className="inline-flex min-h-12 items-center rounded-full border border-[#14532D] px-6 text-sm font-bold text-[#14532D] transition hover:bg-[#14532D] hover:text-[#FAF3E3]"
                  >
                    Pilih Tema Lain
                  </Link>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center justify-between gap-4 text-sm font-semibold text-[#57493A]">
                  <span>
                    Soal {qIndex + 1} dari {total}
                  </span>
                  <span>Skor {score}</span>
                </div>
                <div
                  className="mt-2 h-2 w-full overflow-hidden rounded-full bg-[#14532D]/15"
                  role="progressbar"
                  aria-valuenow={qIndex + 1}
                  aria-valuemin={1}
                  aria-valuemax={total}
                  aria-label={`Soal ${qIndex + 1} dari ${total}`}
                >
                  <div
                    className="h-full rounded-full bg-[#A31621] transition-all duration-500"
                    style={{ width: `${((qIndex + 1) / total) * 100}%` }}
                  />
                </div>

                <p className="mt-8 text-sm text-[#57493A] italic">
                  {question.indonesianHint}
                </p>
                <h2 className="font-display mt-1 text-3xl leading-snug font-medium text-[#1C1917] sm:text-4xl">
                  {question.prompt}
                </h2>

                <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
                  {question.options.map((option, idx) => {
                    const showCorrect = isCorrect && idx === question.correctIndex;
                    const showWrong = wrongOptions.includes(idx);
                    return (
                      <button
                        key={option}
                        type="button"
                        onClick={() => choose(idx)}
                        disabled={isCorrect || showWrong}
                        aria-label={`Pilihan ${String.fromCharCode(65 + idx)}: ${option}`}
                        className={`relative flex min-h-32 flex-col items-center justify-center gap-2 rounded-[1.75rem] px-4 py-6 text-center transition duration-200 focus-visible:ring-4 focus-visible:ring-[#14532D] focus-visible:outline-none sm:min-h-44 ${idx === 2 ? "col-span-2 lg:col-span-1" : ""} ${
                          showCorrect
                            ? "pop-in bg-[#14532D] text-[#F7F0DF] ring-4 ring-[#E9B44C]"
                            : showWrong
                              ? "shake-x bg-[#E7DCC3] text-[#57493A] opacity-70"
                              : `${OPTION_COLORS[idx]} hover:-translate-y-1 hover:shadow-[6px_6px_0_rgba(74,46,27,0.35)]`
                        }`}
                      >
                        <span className="absolute top-4 left-5 font-mono text-sm font-bold opacity-80">
                          {String.fromCharCode(65 + idx)}
                        </span>
                        {showCorrect ? (
                          <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                        ) : showWrong ? (
                          <XCircle className="h-8 w-8" aria-hidden="true" />
                        ) : null}
                        <span className="font-display text-2xl font-medium break-words sm:text-3xl">
                          {option}
                        </span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-6 min-h-14" aria-live="polite">
                  {isCorrect ? (
                    <div className="flex flex-wrap items-center justify-between gap-3">
                      <span className="inline-flex items-center gap-2 font-semibold text-[#1E6B4F]">
                        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                        Betul! {wrongAttempt ? "Akhirnya ketemu." : "Sekali coba langsung benar."}
                      </span>
                      <button
                        type="button"
                        onClick={next}
                        className="inline-flex min-h-12 items-center rounded-full bg-[#14532D] px-6 text-sm font-bold text-[#FAF3E3] shadow-[4px_4px_0_#A31621] transition hover:-translate-y-0.5"
                      >
                        {qIndex + 1 >= total ? "Lihat Hasil" : "Soal Berikutnya →"}
                      </button>
                    </div>
                  ) : selectedOpt !== null ? (
                    <span className="inline-flex items-center gap-2 font-semibold text-[#A31621]">
                      <XCircle className="h-5 w-5" aria-hidden="true" />
                      Belum tepat, coba pilih jawaban lain!
                    </span>
                  ) : null}
                </div>
              </div>
            )}

            <div className="mt-12 border-t border-[#4A2E1B]/25 pt-6">
              <h2 className="font-display text-2xl font-medium text-[#14532D]">
                Tema lain
              </h2>
              <div className="mt-4 flex flex-wrap gap-3">
                {others.map((other) => (
                  <Link
                    key={other.id}
                    href={`/kuis/${other.id}`}
                    className="inline-flex min-h-12 items-center gap-3 rounded-full border border-[#4A2E1B]/25 bg-[#FFFDF7] py-1.5 pr-5 pl-1.5 text-sm font-semibold text-[#14532D] transition hover:-translate-y-0.5 hover:border-[#A31621] hover:text-[#A31621] hover:shadow-[4px_4px_0_rgba(20,83,45,0.2)]"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={other.posterImage}
                      alt=""
                      aria-hidden="true"
                      className="h-9 w-9 rounded-full object-cover object-top"
                    />
                    {other.title} →
                  </Link>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
