export type QuestionType = "visual" | "audio";

export type Category = {
  id: string;
  name: string;
};

export type Word = {
  id: string;
  indonesian_text: string;
  acehnese_text: string;
  audio_url: string;
  image_url: string | null;
  category_id: string;
  tour_order: number | null;
  is_verified: boolean;
};

export type GameQuestion = {
  id: string;
  word_id: string;
  question_type: QuestionType;
  option_word_ids: [string, string, string];
  correct_answer_index: number;
  difficulty_level: number;
};

export type SessionScore = {
  id: string;
  session_uuid: string;
  total_correct: number;
  answered_question_ids: string[];
  timestamp_created: string;
};

function slugify(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const TOUR_WORDS_ORDER = [
  "pintu",
  "rumah",
  "air",
  "nasi",
  "ikan",
  "ayam",
  "kucing",
  "sapi",
  "kambing",
  "bunga",
  "kelapa",
  "bulan",
] as const;

type RawCategory = {
  name: string;
  words: [indonesian: string, acehnese: string][];
};

const RAW_CATEGORIES: RawCategory[] = [
  {
    name: "Hewan",
    words: [
      ["ayam", "manok"],
      ["kucing", "mie"],
      ["sapi", "leumo"],
      ["kambing", "kameng"],
      ["ikan", "eungkôt"],
      ["kerbau", "keubeu"],
      ["ular", "uleue"],
      ["harimau", "rimueng"],
      ["burung", "cicém"],
      ["tikus", "tikoh"],
    ],
  },
  {
    name: "Tumbuhan",
    words: [
      ["bunga", "bungong"],
      ["kelapa", "u"],
      ["pohon", "bak"],
      ["daun", "ôn"],
      ["mangga", "mamplam"],
      ["padi", "padé"],
    ],
  },
  {
    name: "Makanan & Minuman",
    words: [
      ["nasi", "bu"],
      ["garam", "sira"],
      ["gula", "saka"],
      ["kopi", "kupi"],
      ["minyak", "minyeuk"],
    ],
  },
  {
    name: "Alam",
    words: [
      ["air", "ie"],
      ["api", "apui"],
      ["tanah", "tanoh"],
      ["hujan", "ujan"],
      ["laut", "laot"],
      ["gunung", "gunong"],
      ["bulan", "buleuen"],
      ["matahari", "mata uroe"],
      ["sungai", "krueng"],
      ["angin", "angèn"],
    ],
  },
  {
    name: "Rumah & Benda",
    words: [
      ["pintu", "pinto"],
      ["rumah", "rumoh"],
      ["tali", "taloe"],
      ["jarum", "jarom"],
    ],
  },
  {
    name: "Tubuh",
    words: [
      ["mata", "mata"],
      ["kepala", "ulee"],
      ["tangan", "jaroe"],
      ["kaki", "gaki"],
      ["mulut", "babah"],
      ["hidung", "irong"],
      ["rambut", "ok"],
    ],
  },
  {
    name: "Keluarga",
    words: [
      ["ibu", "mak"],
      ["kakak", "kaka"],
      ["adik", "adèk"],
    ],
  },
  {
    name: "Kata Kerja",
    words: [
      ["makan", "pajoh"],
      ["minum", "jep"],
      ["tidur", "eh"],
      ["pergi", "jak"],
      ["datang", "teuka"],
      ["duduk", "dudoek"],
      ["lihat", "kalon"],
      ["dengar", "deungo"],
      ["bicara", "marit"],
      ["ambil", "cok"],
    ],
  },
  {
    name: "Sifat",
    words: [
      ["besar", "raya"],
      ["panas", "paneueng"],
      ["dingin", "siju"],
      ["manis", "mamèh"],
      ["asin", "masèn"],
      ["pahit", "pait"],
      ["baru", "baro"],
      ["takut", "takot"],
      ["banyak", "le"],
      ["jauh", "jioh"],
      ["dekat", "toe"],
    ],
  },
  {
    name: "Waktu",
    words: [
      ["hari", "uroe"],
      ["malam", "malam"],
      ["pagi", "beungoh"],
      ["sekarang", "jinoe"],
      ["tahun", "thôn"],
    ],
  },
];

export const CATEGORIES: Category[] = RAW_CATEGORIES.map((cat) => ({
  id: slugify(cat.name),
  name: cat.name,
}));

export const WORDS: Word[] = RAW_CATEGORIES.flatMap((cat) => {
  const categoryId = slugify(cat.name);
  return cat.words.map(([indonesian, acehnese]) => {
    const tourIdx = TOUR_WORDS_ORDER.indexOf(
      indonesian as (typeof TOUR_WORDS_ORDER)[number],
    );
    const tourOrder = tourIdx === -1 ? null : tourIdx + 1;
    return {
      id: slugify(indonesian),
      indonesian_text: indonesian,
      acehnese_text: acehnese,
      audio_url: `/audio/${slugify(acehnese)}.mp3`,
      image_url:
        tourOrder === null
          ? null
          : `/tour/${String(tourOrder).padStart(2, "0")}.webp`,
      category_id: categoryId,
      tour_order: tourOrder,
      is_verified: false,
    };
  });
});

const WORD_MAP = new Map<string, Word>(WORDS.map((w) => [w.id, w]));
const CATEGORY_MAP = new Map<string, Category>(
  CATEGORIES.map((c) => [c.id, c]),
);

export function getWordById(id: string): Word | undefined {
  return WORD_MAP.get(id);
}

export function getCategoryById(id: string): Category | undefined {
  return CATEGORY_MAP.get(id);
}

export function getTourWords(): Word[] {
  return WORDS.filter((w) => w.tour_order !== null).sort(
    (a, b) => (a.tour_order ?? 0) - (b.tour_order ?? 0),
  );
}

export function filterWords(
  words: Word[],
  options: { category?: string; q?: string },
): Word[] {
  const categoryFilter = options.category?.trim();
  const query = options.q?.trim().toLowerCase();

  return words.filter((word) => {
    if (categoryFilter && word.category_id !== categoryFilter) {
      return false;
    }
    if (query) {
      const inId = word.indonesian_text.toLowerCase().includes(query);
      const inAce = word.acehnese_text.toLowerCase().includes(query);
      if (!inId && !inAce) return false;
    }
    return true;
  });
}

export const GAME_QUESTIONS: GameQuestion[] = TOUR_WORDS_ORDER.map(
  (indonesian, index) => {
    const target = WORDS.find((w) => w.indonesian_text === indonesian);
    if (!target) {
      throw new Error(`Kata tur "${indonesian}" tidak ditemukan.`);
    }

    const sameCategory = WORDS.filter(
      (w) => w.category_id === target.category_id && w.id !== target.id,
    );
    const otherCategory = WORDS.filter(
      (w) => w.category_id !== target.category_id,
    );
    const distractors = [...sameCategory, ...otherCategory].slice(0, 2);

    const correctAnswerIndex = index % 3;
    const options: string[] = [];
    let dIdx = 0;

    for (let slot = 0; slot < 3; slot += 1) {
      if (slot === correctAnswerIndex) {
        options.push(target.id);
      } else {
        options.push(distractors[dIdx].id);
        dIdx += 1;
      }
    }

    return {
      id: `q-${index + 1}`,
      word_id: target.id,
      question_type: "visual",
      option_word_ids: options as [string, string, string],
      correct_answer_index: correctAnswerIndex,
      difficulty_level: 1,
    };
  },
);
