"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, RotateCcw, Trophy, XCircle } from "lucide-react";
import {
  GAME_QUESTIONS,
  getWordById,
  type SessionScore,
} from "@/lib/data/vocabulary";

const SESSION_STORAGE_KEY = "pintu-aceh-session-score";
const OPTION_LETTERS = ["A", "B", "C"] as const;
const OPTION_COLORS = [
  "bg-[#1E6B4F] text-[#F7F0DF]",
  "bg-[#A31621] text-[#F7F0DF]",
  "bg-[#E9B44C] text-[#14100C]",
] as const;

function createSessionUuid(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `sess-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export default function WordGameSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [hasWrongAttempt, setHasWrongAttempt] = useState(false);
  const [wrongOptions, setWrongOptions] = useState<number[]>([]);
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredIds, setAnsweredIds] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  const [started, setStarted] = useState(false);
  const [sessionUuid, setSessionUuid] = useState<string>("");

  const question = GAME_QUESTIONS[currentIndex];
  const targetWord = question ? getWordById(question.word_id) : undefined;

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as Partial<SessionScore>;
        setSessionUuid(
          typeof parsed.session_uuid === "string" && parsed.session_uuid
            ? parsed.session_uuid
            : createSessionUuid(),
        );
        const validIds = new Set(GAME_QUESTIONS.map((q) => q.id));
        const answered = Array.isArray(parsed.answered_question_ids)
          ? parsed.answered_question_ids.filter(
              (id): id is string => typeof id === "string" && validIds.has(id),
            )
          : [];
        if (answered.length) {
          const savedScore =
            typeof parsed.total_correct === "number"
              ? Math.min(Math.max(0, parsed.total_correct), answered.length)
              : 0;
          setStarted(true);
          setScore(savedScore);
          setAnsweredIds(answered);
          if (answered.length >= GAME_QUESTIONS.length) {
            setFinished(true);
          } else {
            setCurrentIndex(answered.length);
          }
        }
        return;
      }
    } catch {
      // Ignore storage errors
    }
    setSessionUuid(createSessionUuid());
  }, []);

  const persistSession = (nextScore: number, nextAnsweredIds: string[]) => {
    const payload: SessionScore = {
      id: sessionUuid || "session",
      session_uuid: sessionUuid || createSessionUuid(),
      total_correct: nextScore,
      answered_question_ids: nextAnsweredIds,
      timestamp_created: new Date().toISOString(),
    };
    try {
      window.sessionStorage.setItem(
        SESSION_STORAGE_KEY,
        JSON.stringify(payload),
      );
    } catch {
      // Ignore storage errors
    }
  };

  const handleChooseOption = (optionIndex: number) => {
    if (!question || isCorrect) return;
    setSelectedOption(optionIndex);

    if (optionIndex === question.correct_answer_index) {
      setIsCorrect(true);
      const nextScore = hasWrongAttempt ? score : score + 1;
      const nextAnswered = answeredIds.includes(question.id)
        ? answeredIds
        : [...answeredIds, question.id];
      setScore(nextScore);
      setAnsweredIds(nextAnswered);
      persistSession(nextScore, nextAnswered);
    } else {
      setHasWrongAttempt(true);
      setWrongOptions((prev) =>
        prev.includes(optionIndex) ? prev : [...prev, optionIndex],
      );
    }
  };

  const handleNext = () => {
    if (currentIndex + 1 >= GAME_QUESTIONS.length) {
      setFinished(true);
      return;
    }
    setCurrentIndex((i) => i + 1);
    setSelectedOption(null);
    setHasWrongAttempt(false);
    setWrongOptions([]);
    setIsCorrect(false);
  };

  const handleRestart = () => {
    const newUuid = createSessionUuid();
    setSessionUuid(newUuid);
    setCurrentIndex(0);
    setSelectedOption(null);
    setHasWrongAttempt(false);
    setWrongOptions([]);
    setIsCorrect(false);
    setScore(0);
    setAnsweredIds([]);
    setFinished(false);
    try {
      window.sessionStorage.removeItem(SESSION_STORAGE_KEY);
    } catch {
      // Ignore storage errors
    }
  };

  const progressPct = ((currentIndex + (isCorrect ? 1 : 0)) / GAME_QUESTIONS.length) * 100;

  return (
    <section
      id="game"
      aria-labelledby="game-heading"
      className="relative left-1/2 w-screen -translate-x-1/2 overflow-hidden px-4 py-12 sm:px-10 sm:py-16"
    >
      {/* Ilustrasi kupi sebagai latar parallax */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/images/kupi-line.webp"
        alt=""
        aria-hidden="true"
        className="parallax-mid pointer-events-none absolute top-0 -right-16 w-[34rem] max-w-none opacity-25 mix-blend-multiply select-none sm:-right-8 lg:right-10"
      />
      <p
        aria-hidden="true"
        className="font-hand pointer-events-none absolute right-6 bottom-4 hidden -rotate-2 text-2xl text-[#14532D]/70 lg:block"
      >
        kupi dulu, baru meuen
      </p>
      <div className="reveal relative flex flex-wrap items-end justify-between gap-4 border-t border-[#4A2E1B]/25 pt-10">
        <div>
          <h2
            id="game-heading"
            className="font-display text-4xl font-medium tracking-tight sm:text-5xl text-[#A31621]"
          >
            Tebak Kata,
            <br />
            Latih Lidahmu.
          </h2>
        </div>
        <div className="max-w-sm">
          <p className="text-sm leading-relaxed text-[#57493A]">
            Satu kata Indonesia, tiga pilihan bahasa Aceh. Salah tidak apa-apa,
            coba lagi sampai benar.
          </p>
          {!finished && (
            <p className="mt-3 font-mono text-xs font-semibold tracking-wider text-[#14532D] uppercase">
              Soal {currentIndex + 1} / {GAME_QUESTIONS.length} · Skor {score}
            </p>
          )}
        </div>
      </div>

      <div className="relative mt-8">

      {!started ? (
        <div className="reveal-zoom overflow-hidden rounded-[2rem] border border-[#4A2E1B]/30 bg-[#FFFDF7] px-5 py-12 text-center sm:px-6 sm:py-20">
          <p aria-hidden="true" className="font-hand -rotate-2 text-2xl text-[#A31621]">
            peu haba? siap meuen?
          </p>
          <h3 className="font-display mt-3 text-4xl font-medium text-[#14532D] sm:text-5xl">
            12 Kata, 3 Pilihan
          </h3>
          <p className="mx-auto mt-3 max-w-md text-base leading-relaxed text-[#57493A]">
            Tebak bahasa Aceh dari kata Indonesia yang muncul. Salah tidak
            apa-apa, coba lagi sampai benar.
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
        <div className="border-y border-[#B8893E]/50 py-10 text-center">
          <Trophy
            className="mx-auto h-14 w-14 text-[#B8893E]"
            aria-hidden="true"
          />
          <h3 className="font-display mt-4 text-4xl font-medium text-[#14532D]">
            Hore! Permainan Selesai!
          </h3>
          <p className="mt-2 text-lg text-[#57493A]">
            Skor percobaan pertamamu:{" "}
            <span className="font-extrabold text-[#A31621]">
              {score} / {GAME_QUESTIONS.length}
            </span>
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="mt-6 inline-flex min-h-14 items-center gap-2 rounded-full bg-[#A31621] px-8 text-base font-bold text-[#FAF3E3] transition hover:-translate-y-0.5 hover:bg-[#7E1019]"
          >
            <RotateCcw className="h-5 w-5" aria-hidden="true" />
            Main lagi
          </button>
        </div>
      ) : question && targetWord ? (
        <div className="reveal-zoom overflow-hidden rounded-[2rem] border border-[#4A2E1B]/30 bg-[#FFFDF7]">
          {/* Progress Bar */}
          <div className="h-1.5 w-full bg-[#14532D]/10">
            <div
              style={{ width: `${progressPct}%` }}
              className="h-full bg-gradient-to-r from-[#B8893E] to-[#E9B44C] transition-all duration-300"
            />
          </div>

          <div className="p-6 sm:p-8">
            <div className="text-center">
              <div className="mx-auto flex max-w-sm flex-col items-center justify-center rounded-t-[3rem] rounded-b-2xl border border-[#B8893E]/50 bg-[#0E3B2E] p-7">
                <p className="font-display text-4xl font-medium tracking-tight sm:text-5xl text-[#F7F0DF]">
                  {targetWord.indonesian_text}
                </p>
              </div>
              <p className="mt-5 text-lg font-medium text-[#1C1917]">
                Apa bahasa Aceh untuk{" "}
                <span className="font-bold text-[#A31621]">
                  &ldquo;{targetWord.indonesian_text}&rdquo;
                </span>
                ?
              </p>
            </div>

            <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-3">
              {question.option_word_ids.map((optId, idx) => {
                const optWord = getWordById(optId);
                if (!optWord) return null;

                const isSelected = selectedOption === idx;
                const isWrongTried = wrongOptions.includes(idx);

                let cardStyle = `${OPTION_COLORS[idx]} hover:-translate-y-1 hover:shadow-[6px_6px_0_rgba(74,46,27,0.35)]`;
                if (isSelected && isCorrect) {
                  cardStyle =
                    "bg-[#14532D] text-[#F7F0DF] ring-4 ring-[#E9B44C] pop-in";
                } else if (isWrongTried) {
                  cardStyle =
                    "bg-[#E7DCC3] text-[#57493A] opacity-70 shake-x";
                }

                return (
                  <button
                    key={optId}
                    type="button"
                    disabled={isCorrect || isWrongTried}
                    onClick={() => handleChooseOption(idx)}
                    aria-label={`Pilihan ${OPTION_LETTERS[idx]}: ${optWord.acehnese_text}`}
                    className={`relative flex min-h-32 flex-col items-center justify-center gap-2 rounded-[1.75rem] px-4 py-6 text-center transition duration-200 focus-visible:ring-4 focus-visible:ring-[#14532D] focus-visible:outline-none sm:min-h-44 ${idx === 2 ? "col-span-2 lg:col-span-1" : ""} ${cardStyle}`}
                  >
                    <span className="absolute top-4 left-5 font-mono text-sm font-bold opacity-80">
                      {OPTION_LETTERS[idx]}
                    </span>
                    {isSelected && isCorrect ? (
                      <CheckCircle2 className="h-8 w-8" aria-hidden="true" />
                    ) : isWrongTried ? (
                      <XCircle className="h-8 w-8" aria-hidden="true" />
                    ) : null}
                    <span className="font-display text-2xl font-medium break-words sm:text-4xl">
                      {optWord.acehnese_text}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 min-h-14" aria-live="polite">
              {isCorrect ? (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-success/50 bg-success/10 px-5 py-3">
                  <span className="inline-flex items-center gap-2 text-base font-semibold text-success">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    Benar! {targetWord.acehnese_text} berarti{" "}
                    {targetWord.indonesian_text}.
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="min-h-11 rounded-full bg-[#A31621] px-6 text-sm font-bold text-[#FAF3E3] transition hover:-translate-y-0.5 hover:bg-[#7E1019]"
                  >
                    {currentIndex + 1 >= GAME_QUESTIONS.length
                      ? "Lihat Skor"
                      : "Soal Berikutnya"}
                  </button>
                </div>
              ) : selectedOption !== null ? (
                <div className="flex items-center gap-2 rounded-2xl border border-danger/50 bg-danger/10 px-5 py-3 text-danger">
                  <XCircle className="h-6 w-6 shrink-0" aria-hidden="true" />
                  <span className="text-sm font-medium">
                    Belum tepat, ayo coba pilih jawaban lain!
                  </span>
                </div>
              ) : null}
            </div>
          </div>
        </div>
      ) : null}
      </div>
    </section>
  );
}
