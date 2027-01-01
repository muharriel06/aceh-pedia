import { describe, expect, it } from "vitest";
import { HISTORY_POSTERS } from "./history";
import {
  CATEGORIES,
  GAME_QUESTIONS,
  WORDS,
  filterWords,
  getTourWords,
} from "./vocabulary";

describe("vocabulary static data", () => {
  it("memiliki 10 kategori dan 300 kosakata unik", () => {
    expect(CATEGORIES).toHaveLength(10);
    expect(WORDS).toHaveLength(300);

    const ids = new Set(WORDS.map((w) => w.id));
    expect(ids.size).toBe(300);

    const indonesianTexts = new Set(WORDS.map((w) => w.indonesian_text));
    expect(indonesianTexts.size).toBe(300);
  });

  it("memiliki tepat 12 kata tur berurutan 1 sampai 12", () => {
    const tourWords = getTourWords();
    expect(tourWords).toHaveLength(12);
    expect(tourWords.map((w) => w.tour_order)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
    ]);
    for (const word of tourWords) {
      // Aset gambar tur belum tersedia, jadi URL tidak boleh menunjuk file kosong.
      expect(word.image_url).toBeNull();
    }
  });

  it("memiliki 12 soal game dengan 3 pilihan valid dan unik", () => {
    expect(GAME_QUESTIONS).toHaveLength(12);
    const wordIds = new Set(WORDS.map((w) => w.id));

    for (const q of GAME_QUESTIONS) {
      expect(wordIds.has(q.word_id)).toBe(true);
      expect(q.option_word_ids).toHaveLength(3);
      expect(new Set(q.option_word_ids).size).toBe(3);
      expect(q.option_word_ids[q.correct_answer_index]).toBe(q.word_id);
      for (const optId of q.option_word_ids) {
        expect(wordIds.has(optId)).toBe(true);
      }
    }
  });

  it("filterWords menyaring berdasarkan kategori dan kata kunci", () => {
    const hewan = filterWords(WORDS, { category: "hewan" });
    expect(hewan.length).toBe(36);

    const mie = filterWords(WORDS, { q: "mie" });
    expect(mie.some((w) => w.indonesian_text === "kucing")).toBe(true);

    // Pencarian tanpa diakritik harus menemukan kata berdiakritik.
    const eungkot = filterWords(WORDS, { q: "eungkot" });
    expect(eungkot.some((w) => w.indonesian_text === "ikan")).toBe(true);
    const cicem = filterWords(WORDS, { q: "CICEM" });
    expect(cicem.some((w) => w.indonesian_text === "burung")).toBe(true);
  });

  it("memiliki 12 poster pahlawan dan sejarah Aceh berurutan", () => {
    expect(HISTORY_POSTERS).toHaveLength(12);
    expect(HISTORY_POSTERS.map((p) => p.order)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12,
    ]);
  });
});
