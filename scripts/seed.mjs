import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const { Pool } = pg;
const rootDir = join(dirname(fileURLToPath(import.meta.url)), "..");

function loadEnvFile() {
  let content;
  try {
    content = readFileSync(join(rootDir, ".env"), "utf8");
  } catch {
    return;
  }

  for (const rawLine of content.split(/\r?\n/)) {
    const line = rawLine.trim();
    if (!line || line.startsWith("#")) continue;
    const separator = line.indexOf("=");
    if (separator === -1) continue;
    const key = line.slice(0, separator).trim();
    if (!key || key in process.env) continue;
    let value = line.slice(separator + 1).trim();
    if (
      (value.startsWith('"') && value.endsWith('"')) ||
      (value.startsWith("'") && value.endsWith("'"))
    ) {
      value = value.slice(1, -1);
    }
    process.env[key] = value;
  }
}

const TOUR_WORDS = [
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
];

const CATEGORIES = [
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

function assertSeedData() {
  const indonesianWords = CATEGORIES.flatMap((category) =>
    category.words.map(([indonesian]) => indonesian),
  );

  if (new Set(indonesianWords).size !== indonesianWords.length) {
    throw new Error("Data seed berisi kata Indonesia ganda.");
  }

  if (TOUR_WORDS.length !== 12) {
    throw new Error("Daftar kata tur harus berisi 12 kata.");
  }

  for (const tourWord of TOUR_WORDS) {
    if (!indonesianWords.includes(tourWord)) {
      throw new Error(`Kata tur "${tourWord}" tidak ditemukan di daftar kata.`);
    }
  }
}

async function seed(client) {
  const wordIdByIndonesian = new Map();
  const wordsByCategory = new Map();
  const allWords = [];

  for (const category of CATEGORIES) {
    const { rows } = await client.query(
      `INSERT INTO categories (name) VALUES ($1)
         ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
         RETURNING id`,
      [category.name],
    );
    const categoryId = rows[0].id;
    wordsByCategory.set(categoryId, []);

    for (const [indonesian, acehnese] of category.words) {
      const tourIndex = TOUR_WORDS.indexOf(indonesian);
      const tourOrder = tourIndex === -1 ? null : tourIndex + 1;
      const { rows: wordRows } = await client.query(
        `INSERT INTO words
           (indonesian_text, acehnese_text, audio_url, image_url, category_id, tour_order, is_verified)
         VALUES ($1, $2, NULL, NULL, $3, $4, FALSE)
         ON CONFLICT (indonesian_text) DO UPDATE SET
           acehnese_text = EXCLUDED.acehnese_text,
           audio_url = EXCLUDED.audio_url,
           image_url = EXCLUDED.image_url,
           category_id = EXCLUDED.category_id,
           tour_order = EXCLUDED.tour_order,
           is_verified = EXCLUDED.is_verified
         RETURNING id`,
        [indonesian, acehnese, categoryId, tourOrder],
      );

      const word = { id: wordRows[0].id, categoryId };
      wordIdByIndonesian.set(indonesian, word);
      wordsByCategory.get(categoryId).push(word);
      allWords.push(word);
    }
  }

  for (let index = 0; index < TOUR_WORDS.length; index += 1) {
    const target = wordIdByIndonesian.get(TOUR_WORDS[index]);
    const sameCategory = wordsByCategory
      .get(target.categoryId)
      .filter((word) => word.id !== target.id);
    const otherCategory = allWords.filter(
      (word) => word.categoryId !== target.categoryId,
    );
    const distractors = [...sameCategory, ...otherCategory].slice(0, 2);

    if (distractors.length < 2) {
      throw new Error(`Pengecoh untuk "${TOUR_WORDS[index]}" kurang dari dua.`);
    }

    const correctAnswerIndex = index % 3;
    const optionWordIds = [];
    let distractorIndex = 0;

    for (let slot = 0; slot < 3; slot += 1) {
      if (slot === correctAnswerIndex) {
        optionWordIds.push(target.id);
      } else {
        optionWordIds.push(distractors[distractorIndex].id);
        distractorIndex += 1;
      }
    }

    await client.query(
      `INSERT INTO game_questions
         (word_id, question_type, option_word_ids, correct_answer_index, difficulty_level)
       VALUES ($1, 'visual', $2, $3, 1)
       ON CONFLICT (word_id, question_type) DO UPDATE SET
         option_word_ids = EXCLUDED.option_word_ids,
         correct_answer_index = EXCLUDED.correct_answer_index,
         difficulty_level = EXCLUDED.difficulty_level`,
      [target.id, optionWordIds, correctAnswerIndex],
    );
  }

  return {
    categoryCount: CATEGORIES.length,
    wordCount: allWords.length,
    questionCount: TOUR_WORDS.length,
  };
}

async function main() {
  loadEnvFile();

  const connectionString = process.env.DATABASE_URL;
  if (!connectionString) {
    throw new Error(
      "DATABASE_URL belum diatur. Salin .env.example menjadi .env lalu isi nilainya.",
    );
  }

  assertSeedData();

  const pool = new Pool({ connectionString });
  let client;

  try {
    client = await pool.connect();
    const schemaSql = readFileSync(join(rootDir, "db", "schema.sql"), "utf8");
    await client.query(schemaSql);

    await client.query("BEGIN");
    try {
      const { categoryCount, wordCount, questionCount } = await seed(client);
      await client.query("COMMIT");
      console.log(
        `Seed selesai: ${categoryCount} kategori, ${wordCount} kata, ${questionCount} soal game.`,
      );
    } catch (error) {
      await client.query("ROLLBACK");
      throw error;
    }
  } finally {
    client?.release();
    await pool.end();
  }
}

main().catch((error) => {
  console.error(
    `Seed gagal: ${error instanceof Error ? error.message : String(error)}`,
  );
  process.exitCode = 1;
});
