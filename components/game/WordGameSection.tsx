"use client";

import { useEffect, useState } from "react";
import { CheckCircle2, Gamepad2, RotateCcw, Trophy, XCircle } from "lucide-react";
import {
  GAME_QUESTIONS,
  getWordById,
  type SessionScore,
} from "@/lib/data/vocabulary";

const SESSION_STORAGE_KEY = "pintu-aceh-session-score";
const OPTION_LETTERS = ["A", "B", "C"] as const;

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
  const [isCorrect, setIsCorrect] = useState(false);
  const [score, setScore] = useState(0);
  const [answeredIds, setAnsweredIds] = useState<string[]>([]);
  const [finished, setFinished] = useState(false);
  const [sessionUuid, setSessionUuid] = useState<string>("");

  const question = GAME_QUESTIONS[currentIndex];
  const targetWord = question ? getWordById(question.word_id) : undefined;

  useEffect(() => {
    try {
      const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as SessionScore;
        setSessionUuid(parsed.session_uuid || createSessionUuid());
        if (parsed.answered_question_ids?.length) {
          setScore(parsed.total_correct ?? 0);
          setAnsweredIds(parsed.answered_question_ids);
          if (parsed.answered_question_ids.length >= GAME_QUESTIONS.length) {
            setFinished(true);
          } else {
            setCurrentIndex(parsed.answered_question_ids.length);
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
    setIsCorrect(false);
  };

  const handleRestart = () => {
    const newUuid = createSessionUuid();
    setSessionUuid(newUuid);
    setCurrentIndex(0);
    setSelectedOption(null);
    setHasWrongAttempt(false);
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
      className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
    >
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#F3B562]">
            <Gamepad2 className="h-4 w-4" aria-hidden="true" />
            Permainan Anak
          </p>
          <h2
            id="game-heading"
            className="mt-1 text-2xl font-bold tracking-tight text-white sm:text-3xl"
          >
            Tebak Kata Bahasa Aceh
          </h2>
        </div>

        {!finished && (
          <p className="rounded-full border border-white/20 bg-[#0F171E]/80 px-4 py-2 font-mono text-xs font-semibold text-[#F3B562] backdrop-blur-md">
            Soal {currentIndex + 1} / {GAME_QUESTIONS.length} · Skor: {score}
          </p>
        )}
      </div>

      {finished ? (
        <div className="mt-6 rounded-3xl border border-[#F3B562]/40 bg-white/12 p-8 text-center shadow-xl backdrop-blur-xl">
          <Trophy
            className="mx-auto h-14 w-14 text-[#F3B562]"
            aria-hidden="true"
          />
          <h3 className="mt-4 text-3xl font-extrabold text-white">
            Hore! Permainan Selesai!
          </h3>
          <p className="mt-2 text-lg text-slate-100">
            Skor percobaan pertamamu:{" "}
            <span className="font-extrabold text-[#F3B562]">
              {score} / {GAME_QUESTIONS.length}
            </span>
          </p>
          <button
            type="button"
            onClick={handleRestart}
            className="mt-6 inline-flex min-h-14 items-center gap-2 rounded-full bg-[#F3B562] px-8 text-base font-bold text-[#0F171E] shadow-lg transition hover:bg-[#FFE0A6]"
          >
            <RotateCcw className="h-5 w-5" aria-hidden="true" />
            Main lagi
          </button>
        </div>
      ) : question && targetWord ? (
        <div className="mt-6 overflow-hidden rounded-3xl border border-white/20 bg-white/12 shadow-xl backdrop-blur-xl">
          {/* Progress Bar */}
          <div className="h-1.5 w-full bg-white/10">
            <div
              style={{ width: `${progressPct}%` }}
              className="h-full bg-gradient-to-r from-[#B8893E] to-[#F3B562] transition-all duration-300"
            />
          </div>

          <div className="p-6 sm:p-8">
            <div className="text-center">
              <div className="mx-auto flex max-w-sm flex-col items-center justify-center rounded-2xl border border-[#F3B562]/30 bg-gradient-to-br from-[#1C3D58] to-[#0F1E2B] p-7 shadow-inner">
                <span className="font-mono text-xs uppercase tracking-wider text-[#F3B562]">
                  Tebak Kata #{currentIndex + 1}
                </span>
                <p className="mt-2 text-4xl font-extrabold tracking-tight text-white">
                  {targetWord.indonesian_text}
                </p>
              </div>
              <p className="mt-5 text-lg font-medium text-white">
                Apa bahasa Aceh untuk{" "}
                <span className="font-bold text-[#F3B562]">
                  &ldquo;{targetWord.indonesian_text}&rdquo;
                </span>
                ?
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
              {question.option_word_ids.map((optId, idx) => {
                const optWord = getWordById(optId);
                if (!optWord) return null;

                const isSelected = selectedOption === idx;
                const isCorrectOption = idx === question.correct_answer_index;

                let buttonStyle =
                  "border-white/20 bg-white/10 text-white hover:border-[#F3B562]/70 hover:bg-white/20";
                if (isSelected && isCorrect) {
                  buttonStyle =
                    "border-success bg-success/20 text-success font-bold";
                } else if (isSelected && !isCorrect && !isCorrectOption) {
                  buttonStyle = "border-danger bg-danger/20 text-danger";
                }

                return (
                  <button
                    key={optId}
                    type="button"
                    disabled={isCorrect}
                    onClick={() => handleChooseOption(idx)}
                    className={`flex min-h-14 items-center justify-center gap-3 rounded-2xl border-2 px-5 py-3 text-xl font-bold backdrop-blur-md transition ${buttonStyle}`}
                  >
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#0F171E]/60 font-mono text-xs text-[#F3B562]">
                      {OPTION_LETTERS[idx]}
                    </span>
                    <span>{optWord.acehnese_text}</span>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 min-h-14" aria-live="polite">
              {isCorrect ? (
                <div className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-success/50 bg-success/15 px-5 py-3 text-white">
                  <span className="inline-flex items-center gap-2 text-base font-semibold text-success">
                    <CheckCircle2 className="h-6 w-6" aria-hidden="true" />
                    Benar! {targetWord.acehnese_text} berarti{" "}
                    {targetWord.indonesian_text}.
                  </span>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="min-h-11 rounded-full bg-[#F3B562] px-6 text-sm font-bold text-[#0F171E] transition hover:bg-[#FFE0A6]"
                  >
                    {currentIndex + 1 >= GAME_QUESTIONS.length
                      ? "Lihat Skor"
                      : "Soal Berikutnya"}
                  </button>
                </div>
              ) : selectedOption !== null ? (
                <div className="flex items-center gap-2 rounded-2xl border border-danger/50 bg-danger/15 px-5 py-3 text-danger">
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
    </section>
  );
}
