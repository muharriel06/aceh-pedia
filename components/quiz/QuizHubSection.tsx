"use client";

import { useEffect, useMemo, useState } from "react";
import {
  CheckCircle2,
  Coffee,
  Filter,
  Flame,
  Landmark,
  PawPrint,
  Play,
  RotateCcw,
  Shield,
  Sparkles,
  Trees,
  Trophy,
  X,
  XCircle,
} from "lucide-react";
import { QUIZ_THEMES, type QuizTheme } from "@/lib/data/quizzes";

const PROGRESS_KEY = "aceh-pedia-quiz-progress";

type CompletedMap = Record<string, { score: number; total: number }>;

const CATEGORY_PILLS = [
  { id: "Semua", label: "Populer", icon: Flame },
  { id: "Pahlawan", label: "Pahlawan", icon: Shield },
  { id: "Sejarah", label: "Sejarah", icon: Landmark },
  { id: "Hewan", label: "Hewan", icon: PawPrint },
  { id: "Alam", label: "Alam", icon: Trees },
  { id: "Kuliner", label: "Kuliner", icon: Coffee },
  { id: "Baru", label: "Baru", icon: Sparkles },
] as const;

export default function QuizHubSection() {
  const [selectedCategory, setSelectedCategory] = useState<string>("Semua");
  const [statusFilter, setStatusFilter] = useState<"all" | "done" | "new">(
    "all",
  );
  const [completed, setCompleted] = useState<CompletedMap>({});

  // Active quiz player modal state
  const [activeQuiz, setActiveQuiz] = useState<QuizTheme | null>(null);
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [wrongAttempt, setWrongAttempt] = useState(false);
  const [isCorrect, setIsCorrect] = useState(false);
  const [quizScore, setQuizScore] = useState(0);
  const [quizFinished, setQuizFinished] = useState(false);

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(PROGRESS_KEY);
      if (raw) {
        setCompleted(JSON.parse(raw) as CompletedMap);
      }
    } catch {
      // Ignore storage errors
    }
  }, []);

  const filteredQuizzes = useMemo(() => {
    return QUIZ_THEMES.filter((quiz) => {
      if (selectedCategory === "Baru") {
        if (!quiz.isNew) return false;
      } else if (
        selectedCategory !== "Semua" &&
        quiz.category !== selectedCategory
      ) {
        return false;
      }

      const isDone = Boolean(completed[quiz.id]);
      if (statusFilter === "done" && !isDone) return false;
      if (statusFilter === "new" && isDone) return false;
      return true;
    });
  }, [selectedCategory, statusFilter, completed]);

  const startQuiz = (quiz: QuizTheme) => {
    setActiveQuiz(quiz);
    setQIndex(0);
    setSelectedOpt(null);
    setWrongAttempt(false);
    setIsCorrect(false);
    setQuizScore(0);
    setQuizFinished(false);
  };

  const handleChooseOption = (idx: number) => {
    if (!activeQuiz || isCorrect) return;
    const currentQ = activeQuiz.questions[qIndex];
    setSelectedOpt(idx);

    if (idx === currentQ.correctIndex) {
      setIsCorrect(true);
      if (!wrongAttempt) {
        setQuizScore((s) => s + 1);
      }
    } else {
      setWrongAttempt(true);
    }
  };

  const handleNextQuestion = () => {
    if (!activeQuiz) return;
    if (qIndex + 1 >= activeQuiz.questions.length) {
      setQuizFinished(true);
      const nextCompleted: CompletedMap = {
        ...completed,
        [activeQuiz.id]: {
          score: quizScore,
          total: activeQuiz.questions.length,
        },
      };
      setCompleted(nextCompleted);
      try {
        window.sessionStorage.setItem(
          PROGRESS_KEY,
          JSON.stringify(nextCompleted),
        );
      } catch {
        // Ignore storage errors
      }
      return;
    }
    setQIndex((i) => i + 1);
    setSelectedOpt(null);
    setWrongAttempt(false);
    setIsCorrect(false);
  };

  const currentQuestion = activeQuiz?.questions[qIndex];

  return (
    <section
      id="kuis"
      aria-labelledby="kuis-heading"
      className="mx-auto max-w-6xl px-4 pt-6 pb-10 sm:px-6"
    >
      <h1 id="kuis-heading" className="sr-only">
        Kuis Bahasa &amp; Sejarah Aceh
      </h1>

      {/* Row 1: 2 Asymmetric Hero Banners (42% / 58% persis referensi) */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-12">
        {/* Left Banner (col-span-5) */}
        <div className="relative flex min-h-56 flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-[#123126] p-7 shadow-xl lg:col-span-5">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/banner-pahlawan.svg"
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#0C1F17]/95 via-[#123126]/70 to-transparent" />

          <div className="relative z-10 max-w-[65%]">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white">
              Kuis Pahlawan Aceh
            </h2>
          </div>

          <div className="relative z-10 mt-6">
            <button
              type="button"
              onClick={() => startQuiz(QUIZ_THEMES[0])}
              className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-white/10 pr-5 pl-2 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#101613] text-[#F3B562]">
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              </span>
              Mulai Kuis
            </button>
          </div>
        </div>

        {/* Right Banner (col-span-7) */}
        <div className="relative flex min-h-56 flex-col justify-between overflow-hidden rounded-3xl border border-white/15 bg-[#1E4D3B] p-7 shadow-xl lg:col-span-7">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/banner-kosakata.svg"
            alt=""
            className="pointer-events-none absolute inset-0 h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#143326]/95 via-[#1E4D3B]/65 to-transparent" />

          <div className="relative z-10 max-w-[58%]">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-white">
              Menjelajah Kosakata &amp; Sejarah Tanah Rencong
            </h2>
          </div>

          <div className="relative z-10 mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => startQuiz(QUIZ_THEMES[4])}
              className="inline-flex min-h-11 items-center gap-2.5 rounded-full bg-white/10 pr-5 pl-2 text-sm font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
            >
              <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#101613] text-[#F3B562]">
                <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
              </span>
              Mulai Petualangan
            </button>
          </div>
        </div>
      </div>

      {/* Row 2: 7-Column Frosted Glass Category Pills */}
      <div
        role="group"
        aria-label="Kategori tema kuis"
        className="mt-5 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7"
      >
        {CATEGORY_PILLS.map((cat) => {
          const Icon = cat.icon;
          const isActive = selectedCategory === cat.id;
          return (
            <button
              key={cat.id}
              type="button"
              onClick={() => setSelectedCategory(cat.id)}
              aria-pressed={isActive}
              className={`flex h-16 items-center justify-center gap-2.5 rounded-2xl border px-3 text-sm font-semibold backdrop-blur-md transition ${
                isActive
                  ? "border-[#F3B562]/70 bg-white/25 text-white shadow-lg"
                  : "border-white/15 bg-white/10 text-slate-100 hover:bg-white/18"
              }`}
            >
              <Icon
                className={`h-4 w-4 ${isActive ? "text-[#F3B562]" : "text-white"}`}
                aria-hidden="true"
              />
              <span>{cat.label}</span>
            </button>
          );
        })}
      </div>

      {/* Row 3: Section Header + Dark Filter Pill + 6-Column Quiz Poster Cards */}
      <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
        <h3 className="text-2xl font-bold tracking-tight text-white">
          {selectedCategory === "Semua"
            ? "Kuis Pilihan Aceh"
            : `Kuis Tema ${selectedCategory}`}
        </h3>

        <div
          role="group"
          aria-label="Filter status kuis"
          className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-[#101613] p-1 shadow-md"
        >
          <span className="flex h-8 w-8 items-center justify-center text-[#F3B562]">
            <Filter className="h-3.5 w-3.5" aria-hidden="true" />
          </span>
          {(
            [
              ["all", "Semua"],
              ["new", "Baru"],
              ["done", "Selesai"],
            ] as const
          ).map(([val, label]) => (
            <button
              key={val}
              type="button"
              onClick={() => setStatusFilter(val)}
              className={`min-h-8 rounded-full px-3 text-xs font-semibold transition ${
                statusFilter === val
                  ? "bg-[#F3B562] text-[#101613]"
                  : "text-slate-300 hover:text-white"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {filteredQuizzes.length === 0 ? (
        <div className="mt-5 rounded-3xl border border-white/15 bg-white/10 p-8 text-center backdrop-blur-md">
          <p className="text-base font-bold text-white">
            Belum ada kuis di filter ini
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory("Semua");
              setStatusFilter("all");
            }}
            className="mt-3 min-h-10 rounded-full bg-[#F3B562] px-5 text-xs font-bold text-[#101613]"
          >
            Tampilkan Semua Kuis
          </button>
        </div>
      ) : (
        <div className="mt-5 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {filteredQuizzes.map((quiz) => {
            const doneInfo = completed[quiz.id];

            return (
              <button
                key={quiz.id}
                type="button"
                onClick={() => startQuiz(quiz)}
                className="group flex flex-col text-left focus-visible:outline-none"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-2xl border border-white/20 bg-[#143326] shadow-lg transition group-hover:-translate-y-1 group-hover:border-[#F3B562] group-focus-visible:ring-2 group-focus-visible:ring-[#F3B562]">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={quiz.posterImage}
                    alt={quiz.title}
                    className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0C1F17]/90 via-transparent to-transparent" />

                  {/* Status Badge */}
                  <span
                    className={`absolute top-2.5 left-2.5 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider ${
                      doneInfo
                        ? "bg-success text-[#101613]"
                        : quiz.isNew
                          ? "bg-[#F3B562] text-[#101613]"
                          : "bg-[#101613]/75 text-white"
                    }`}
                  >
                    {doneInfo ? "Selesai" : quiz.isNew ? "Baru" : quiz.category}
                  </span>

                  {/* Poster Title Overlay */}
                  <p className="absolute right-3 bottom-3 left-3 text-base font-extrabold leading-tight text-white drop-shadow">
                    {quiz.title}
                  </p>
                </div>

                <p className="mt-2.5 w-full truncate text-sm font-bold text-white group-hover:text-[#F3B562]">
                  {quiz.title}
                </p>
                <p className="w-full truncate text-xs text-slate-200/80">
                  <span className="text-[#F3B562]">★</span>{" "}
                  {doneInfo
                    ? `${doneInfo.score}/${doneInfo.total} · Selesai`
                    : `${quiz.questions.length} Soal · ${quiz.category}`}
                </p>
              </button>
            );
          })}
        </div>
      )}

      {/* Interactive Quiz Modal */}
      {activeQuiz && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="quiz-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0C1F17]/85 p-4 backdrop-blur-md"
          onClick={() => setActiveQuiz(null)}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-3xl border border-white/20 bg-[#143326] text-white shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-white/15 px-6 py-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-[#F3B562]">
                  Kuis {activeQuiz.category}
                </p>
                <h3 id="quiz-modal-title" className="text-xl font-extrabold">
                  {activeQuiz.title}
                </h3>
              </div>
              <button
                type="button"
                aria-label="Tutup kuis"
                onClick={() => setActiveQuiz(null)}
                className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition hover:bg-white/20"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {quizFinished ? (
              <div className="p-8 text-center">
                <Trophy
                  className="mx-auto h-14 w-14 text-[#F3B562]"
                  aria-hidden="true"
                />
                <h4 className="mt-4 text-3xl font-extrabold text-white">
                  Kuis Selesai!
                </h4>
                <p className="mt-2 text-lg text-slate-200">
                  Skor kamu:{" "}
                  <span className="font-extrabold text-[#F3B562]">
                    {quizScore} / {activeQuiz.questions.length}
                  </span>
                </p>
                <div className="mt-6 flex flex-wrap justify-center gap-3">
                  <button
                    type="button"
                    onClick={() => startQuiz(activeQuiz)}
                    className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#F3B562] px-6 text-sm font-bold text-[#101613] transition hover:bg-[#FFE0A6]"
                  >
                    <RotateCcw className="h-4 w-4" aria-hidden="true" />
                    Main Lagi
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveQuiz(null)}
                    className="inline-flex min-h-12 items-center rounded-full border border-white/25 bg-white/10 px-6 text-sm font-semibold text-white transition hover:bg-white/20"
                  >
                    Pilih Tema Lain
                  </button>
                </div>
              </div>
            ) : currentQuestion ? (
              <div className="p-6 sm:p-7">
                <div className="mb-5 flex items-center justify-between text-xs font-semibold text-[#F3B562]">
                  <span>
                    Soal {qIndex + 1} dari {activeQuiz.questions.length}
                  </span>
                  <span>Skor: {quizScore}</span>
                </div>

                <div className="rounded-2xl border border-white/15 bg-[#0C1F17]/70 p-5">
                  <p className="font-mono text-xs text-[#F3B562]">
                    {currentQuestion.indonesianHint}
                  </p>
                  <p className="mt-2 text-xl font-bold leading-snug text-white">
                    {currentQuestion.prompt}
                  </p>
                </div>

                <div className="mt-5 grid grid-cols-1 gap-3">
                  {currentQuestion.options.map((opt, idx) => {
                    const isSel = selectedOpt === idx;
                    const isCorr = idx === currentQuestion.correctIndex;
                    let cls =
                      "border-white/20 bg-white/10 text-white hover:border-[#F3B562] hover:bg-white/20";
                    if (isSel && isCorrect) {
                      cls = "border-success bg-success/20 text-success";
                    } else if (isSel && !isCorrect && !isCorr) {
                      cls = "border-danger bg-danger/20 text-danger";
                    }

                    return (
                      <button
                        key={opt}
                        type="button"
                        disabled={isCorrect}
                        onClick={() => handleChooseOption(idx)}
                        className={`flex min-h-14 items-center justify-between rounded-2xl border-2 px-5 text-left text-base font-bold transition ${cls}`}
                      >
                        <span>{opt}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="mt-5 min-h-12" aria-live="polite">
                  {isCorrect ? (
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-success/50 bg-success/15 px-4 py-3 text-success">
                      <span className="inline-flex items-center gap-2 text-sm font-bold">
                        <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
                        Benar! Hebat!
                      </span>
                      <button
                        type="button"
                        onClick={handleNextQuestion}
                        className="min-h-10 rounded-full bg-[#F3B562] px-5 text-xs font-bold text-[#101613]"
                      >
                        {qIndex + 1 >= activeQuiz.questions.length
                          ? "Lihat Hasil"
                          : "Soal Berikutnya"}
                      </button>
                    </div>
                  ) : selectedOpt !== null ? (
                    <div className="flex items-center gap-2 rounded-2xl border border-danger/50 bg-danger/15 px-4 py-3 text-danger">
                      <XCircle className="h-5 w-5 shrink-0" aria-hidden="true" />
                      <span className="text-sm font-medium">
                        Belum tepat, coba pilih jawaban lain!
                      </span>
                    </div>
                  ) : null}
                </div>
              </div>
            ) : null}
          </div>
        </div>
      )}
    </section>
  );
}
