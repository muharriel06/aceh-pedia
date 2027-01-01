export type QuestionType = "visual";

export type Category = {
  id: string;
  name: string;
};

export type Word = {
  id: string;
  indonesian_text: string;
  acehnese_text: string;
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

// 300 kosakata: 71 kata awal + 229 kata terkurasi anak dari dataset
// NusaX-Lexicon (IndoNLP) dan Wiktionary via kaikki.org, keduanya CC BY-SA,
// hasil scraping 2027-01-01. Kata terkurasi ditandai is_verified.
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
      ["gajah", "gajah"],
      ["kuda", "guda"],
      ["bebek", "iték"],
      ["buaya", "buya"],
      ["katak", "cangguk"],
      ["domba", "bubiri"],
      ["merpati", "mirahpati"],
      ["kupu-kupu", "bangbang"],
      ["laba-laba", "rambideuën"],
      ["semut", "sidom"],
      ["lebah", "unoë"],
      ["capung", "dén-dén"],
      ["cicak", "ticak"],
      ["anjing", "asèe"],
      ["kepiting", "bieng"],
      ["udang", "udeueng"],
      ["hiu", "yèe"],
      ["elang", "kleuëng"],
      ["merak", "meurak"],
      ["kancil", "peulandôk"],
      ["beruang", "cagèë"],
      ["kijang", "gluëh"],
      ["cacing tanah", "glang"],
      ["ekor", "iku"],
      ["binatang", "binatang"],
      ["hewan", "meulatang"],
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
      ["pisang", "pisang"],
      ["durian", "driën"],
      ["pepaya", "peuték"],
      ["anggur", "anggô"],
      ["jeruk bali", "giri"],
      ["buah", "boh"],
      ["rumput", "naleuëng"],
      ["akar", "ukheuë"],
      ["kayu", "kayèë"],
      ["tebu", "teubèë"],
      ["pinang", "pineung"],
      ["sirih", "ranup"],
      ["lumut", "siseuëk"],
      ["duri", "duroë"],
      ["tanaman", "bak"],
      ["hutan muda", "tamah"],
      ["aren", "jok"],
      ["layu", "layèë"],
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
      ["beras", "breuëh"],
      ["makanan", "peunajôh"],
      ["daging", "sië"],
      ["pedas", "keueuëng"],
      ["gurih", "luwih"],
      ["hambar", "leubië"],
      ["masam", "masam"],
      ["lapar", "deuëk"],
      ["kosong", "soh"],
      ["penuh", "peunoh"],
      ["menggoreng", "lheuë"],
      ["memanggang", "panggang"],
      ["mencicipi lauk", "seungeu"],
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
      ["awan", "awan"],
      ["pulau", "pulo"],
      ["danau", "dano"],
      ["telaga", "tasék"],
      ["bukit", "glé"],
      ["padang", "padang"],
      ["lumpur", "leuhop"],
      ["embun", "mbôn"],
      ["kabut", "sagôp"],
      ["kabut pagi", "ngabô"],
      ["air terjun", "teuraceue"],
      ["samudra", "samudra"],
      ["pantai teluk", "lhôk"],
      ["batu", "batèe"],
      ["pasir", "anoë"],
      ["timur", "timu"],
      ["selatan", "seulatan"],
      ["kiri", "wië"],
      ["kanan", "uneun"],
      ["basah", "basah"],
      ["kering", "thô"],
      ["badai", "badè"],
      ["anak sungai", "alue"],
      ["tengah", "teungöh"],
    ],
  },
  {
    name: "Rumah & Benda",
    words: [
      ["pintu", "pinto"],
      ["rumah", "rumoh"],
      ["tali", "taloe"],
      ["jarum", "jarom"],
      ["kamar", "kama"],
      ["atap", "bubông"],
      ["dinding", "bintéh"],
      ["lantai", "aleuë"],
      ["halaman depan", "leuen"],
      ["bantal", "bantai"],
      ["sabun", "sabôn"],
      ["baju", "bajèe"],
      ["pakaian", "neungui"],
      ["papan", "papeuën"],
      ["sendok sayur", "aweuek"],
      ["mangkuk", "baté"],
      ["uang", "peng"],
      ["emas", "meuh"],
      ["besi", "beusoe"],
      ["tembaga", "teumaga"],
      ["pasar", "peukan"],
      ["jalan", "ret"],
      ["desa", "gampông"],
      ["kota pelabuhan", "banda"],
      ["kapal", "kapai"],
      ["sepak bola", "sipak bhan"],
      ["buku cerita", "calitra"],
      ["bahasa", "basa"],
      ["nama", "nan"],
      ["tulisan", "teunuléh"],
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
      ["lidah", "lidah"],
      ["bibir", "bibi"],
      ["pipi", "miëng"],
      ["bahu", "bahô"],
      ["leher", "takuë"],
      ["dahi", "dhoë"],
      ["perut", "pruët"],
      ["paha", "pha"],
      ["lengan bawah", "sapai"],
      ["kuku", "gukèë"],
      ["tumit", "geunuë"],
      ["hati", "até"],
      ["anak mata", "aneuk mata"],
      ["puncak kepala", "jeumala"],
      ["badan", "tuboh"],
      ["dada", "dada"],
    ],
  },
  {
    name: "Keluarga",
    words: [
      ["ibu", "mak"],
      ["kakak", "kaka"],
      ["adik", "adèk"],
      ["anak", "aneuk"],
      ["abang", "abang"],
      ["saudara", "cèëdara"],
      ["ibu kandung", "ma"],
      ["anak bungsu", "bungsu"],
      ["laki-laki", "agam"],
      ["perempuan", "inong"],
      ["orang", "ureueng"],
      ["teman", "ngon"],
      ["tamu", "jamèë"],
      ["anak laki-laki", "gam"],
      ["panggilan abang", "bang"],
      ["saya", "lon"],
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
      ["membaca", "baca"],
      ["menulis", "tuléh"],
      ["bernyanyi", "nyanyoë"],
      ["tertawa", "khém"],
      ["menangis", "moë"],
      ["pulang", "wo"],
      ["menanam", "pula"],
      ["menyapu", "sampôh"],
      ["memilih", "piléh"],
      ["meminta", "lakèë"],
      ["bertanya", "tanyong"],
      ["menjawab", "jaweub"],
      ["menunggu", "preh"],
      ["membantu", "bantu"],
      ["memberi", "jok"],
      ["membuka", "buka"],
      ["menutup", "top"],
      ["turun", "tron"],
      ["jatuh", "rhot"],
      ["berdiri sadar", "beudoh"],
      ["mengingat", "ingat"],
      ["melupakan", "tuwo"],
      ["berdoa", "meudoa"],
      ["bersembunyi", "meusom"],
      ["mencari", "mita"],
      ["menemukan", "meuteumee"],
      ["kembali", "woe"],
      ["keluar", "teubiet"],
      ["mengikuti", "seutot"],
      ["bertemu kenal", "turi"],
      ["mencuci", "rhah"],
      ["menjemur", "adèe"],
      ["menyeberang", "jeumeurang"],
      ["terbang", "teureubang"],
      ["memotong", "koh"],
      ["berkata", "peugah"],
      ["berterima kasih", "teurimong gaseh"],
      ["meminta maaf", "lakee meuah"],
      ["menyapa", "sapa"],
      ["mengundang", "maba"],
      ["mengantar pulang", "pulang"],
      ["menarik", "tarek"],
      ["mendorong", "tulak"],
      ["menahan", "theuen"],
      ["melepas", "lheuëh"],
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
      ["hijau", "ijo"],
      ["hitam", "itam"],
      ["putih", "puteh"],
      ["kuning", "kuneng"],
      ["merah", "mirah"],
      ["panjang", "panyang"],
      ["cepat", "bagah"],
      ["pintar", "carong"],
      ["berani", "beuhe"],
      ["baik", "get"],
      ["bagus", "lagak"],
      ["cantik", "ceudah"],
      ["senang", "seunang"],
      ["sedih", "seudeh"],
      ["marah", "beungèh"],
      ["malas", "beuö"],
      ["mengantuk", "teungeut"],
      ["kotor", "kuto"],
      ["kuat", "teuga"],
      ["lembut", "leumoh"],
      ["keras", "kreuh"],
      ["berat", "brat"],
      ["mudah", "mudah"],
      ["sulit", "payah"],
      ["mahal", "meuhai"],
      ["murah", "murah"],
      ["lucu", "lucu"],
      ["hebat", "hayeu"],
      ["aman", "aman"],
      ["damai", "dame"],
      ["sopan", "sopan"],
      ["tenang", "teunang"],
      ["jujur benar", "beutoi"],
      ["salah", "salah"],
      ["siap", "siap"],
      ["selesai", "lheueh"],
      ["habis", "abeh"],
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
      ["besok", "singoh"],
      ["zaman", "jameun"],
      ["waktu", "watèë"],
      ["minggu", "Aleuhat"],
      ["pertama", "phôn"],
      ["awal", "awai"],
      ["sudah", "ka"],
      ["belum tidak", "hana"],
      ["nanti", "eunteuk"],
      ["akhir", "habéh"],
      ["sangat", "that"],
    ],
  },
];

const VERIFIED_WORD_IDS = new Set([
  "gajah",
  "kuda",
  "bebek",
  "buaya",
  "katak",
  "domba",
  "merpati",
  "kupu-kupu",
  "laba-laba",
  "semut",
  "lebah",
  "capung",
  "cicak",
  "anjing",
  "kepiting",
  "udang",
  "hiu",
  "elang",
  "merak",
  "kancil",
  "beruang",
  "kijang",
  "cacing-tanah",
  "ekor",
  "binatang",
  "hewan",
  "pisang",
  "durian",
  "pepaya",
  "anggur",
  "jeruk-bali",
  "buah",
  "rumput",
  "akar",
  "kayu",
  "tebu",
  "pinang",
  "sirih",
  "lumut",
  "duri",
  "tanaman",
  "hutan-muda",
  "aren",
  "layu",
  "beras",
  "makanan",
  "daging",
  "pedas",
  "gurih",
  "hambar",
  "masam",
  "lapar",
  "kosong",
  "penuh",
  "menggoreng",
  "memanggang",
  "mencicipi-lauk",
  "awan",
  "pulau",
  "danau",
  "telaga",
  "bukit",
  "padang",
  "lumpur",
  "embun",
  "kabut",
  "kabut-pagi",
  "air-terjun",
  "samudra",
  "pantai-teluk",
  "batu",
  "pasir",
  "timur",
  "selatan",
  "kiri",
  "kanan",
  "basah",
  "kering",
  "badai",
  "anak-sungai",
  "tengah",
  "kamar",
  "atap",
  "dinding",
  "lantai",
  "halaman-depan",
  "bantal",
  "sabun",
  "baju",
  "pakaian",
  "papan",
  "sendok-sayur",
  "mangkuk",
  "uang",
  "emas",
  "besi",
  "tembaga",
  "pasar",
  "jalan",
  "desa",
  "kota-pelabuhan",
  "kapal",
  "sepak-bola",
  "buku-cerita",
  "bahasa",
  "nama",
  "tulisan",
  "lidah",
  "bibir",
  "pipi",
  "bahu",
  "leher",
  "dahi",
  "perut",
  "paha",
  "lengan-bawah",
  "kuku",
  "tumit",
  "hati",
  "anak-mata",
  "puncak-kepala",
  "badan",
  "dada",
  "anak",
  "abang",
  "saudara",
  "ibu-kandung",
  "anak-bungsu",
  "laki-laki",
  "perempuan",
  "orang",
  "teman",
  "tamu",
  "anak-laki-laki",
  "panggilan-abang",
  "saya",
  "membaca",
  "menulis",
  "bernyanyi",
  "tertawa",
  "menangis",
  "pulang",
  "menanam",
  "menyapu",
  "memilih",
  "meminta",
  "bertanya",
  "menjawab",
  "menunggu",
  "membantu",
  "memberi",
  "membuka",
  "menutup",
  "turun",
  "jatuh",
  "berdiri-sadar",
  "mengingat",
  "melupakan",
  "berdoa",
  "bersembunyi",
  "mencari",
  "menemukan",
  "kembali",
  "keluar",
  "mengikuti",
  "bertemu-kenal",
  "mencuci",
  "menjemur",
  "menyeberang",
  "terbang",
  "memotong",
  "berkata",
  "berterima-kasih",
  "meminta-maaf",
  "menyapa",
  "mengundang",
  "mengantar-pulang",
  "menarik",
  "mendorong",
  "menahan",
  "melepas",
  "hijau",
  "hitam",
  "putih",
  "kuning",
  "merah",
  "panjang",
  "cepat",
  "pintar",
  "berani",
  "baik",
  "bagus",
  "cantik",
  "senang",
  "sedih",
  "marah",
  "malas",
  "mengantuk",
  "kotor",
  "kuat",
  "lembut",
  "keras",
  "berat",
  "mudah",
  "sulit",
  "mahal",
  "murah",
  "lucu",
  "hebat",
  "aman",
  "damai",
  "sopan",
  "tenang",
  "jujur-benar",
  "salah",
  "siap",
  "selesai",
  "habis",
  "besok",
  "zaman",
  "waktu",
  "minggu",
  "pertama",
  "awal",
  "sudah",
  "belum-tidak",
  "nanti",
  "akhir",
  "sangat",
]);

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
      // Aset gambar tur belum tersedia; jangan menunjuk file yang tidak ada.
      image_url: null,
      category_id: categoryId,
      tour_order: tourOrder,
      is_verified: VERIFIED_WORD_IDS.has(slugify(indonesian)),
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

function normalizeSearch(text: string): string {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function filterWords(
  words: Word[],
  options: { category?: string; q?: string },
): Word[] {
  const categoryFilter = options.category?.trim();
  const query = options.q ? normalizeSearch(options.q) : "";

  return words.filter((word) => {
    if (categoryFilter && word.category_id !== categoryFilter) {
      return false;
    }
    if (query) {
      const inId = normalizeSearch(word.indonesian_text).includes(query);
      const inAce = normalizeSearch(word.acehnese_text).includes(query);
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
