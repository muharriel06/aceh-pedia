export type QuizQuestion = {
  id: string;
  prompt: string;
  indonesianHint: string;
  options: [string, string, string];
  correctIndex: number;
};

export type QuizTheme = {
  id: string;
  title: string;
  category: "Pahlawan" | "Sejarah" | "Hewan" | "Alam" | "Kuliner" | "Budaya";
  isNew: boolean;
  posterImage: string;
  questions: QuizQuestion[];
};

export const QUIZ_THEMES: QuizTheme[] = [
  {
    id: "kuis-pahlawan",
    title: "Pahlawan Aceh",
    category: "Pahlawan",
    isNew: true,
    posterImage: "/images/quiz-pahlawan.webp",
    questions: [
      {
        id: "kp-1",
        prompt: "Siapa Srikandi Aceh yang memimpin perlawanan di Lampadang?",
        indonesianHint: "Pahlawan Nasional Wanita Aceh",
        options: ["Cut Nyak Dhien", "Sultan Iskandar Muda", "Teuku Umar"],
        correctIndex: 0,
      },
      {
        id: "kp-2",
        prompt: "Apa nama kopiah adat yang identik dengan Teuku Umar?",
        indonesianHint: "Pakaian Adat Aceh",
        options: ["Kupiah Meukeutop", "Rencong", "Rumoh Aceh"],
        correctIndex: 0,
      },
      {
        id: "kp-3",
        prompt: "Siapa laksamana laut perempuan pemimpin armada Inong Balee?",
        indonesianHint: "Panglima Laut Abad ke-16",
        options: ["Cut Nyak Meutia", "Laksamana Malahayati", "Sultanah Safiatuddin"],
        correctIndex: 1,
      },
      {
        id: "kp-4",
        prompt: "Apa bahasa Aceh untuk 'pahlawan / pejuang'?",
        indonesianHint: "Kosakata Pahlawan",
        options: ["Ureueng meuprang", "Ureueng meukat", "Ureueng jak"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "kuis-hewan",
    title: "Meulatang (Hewan)",
    category: "Hewan",
    isNew: false,
    posterImage: "/images/quiz-hewan.webp",
    questions: [
      {
        id: "kh-1",
        prompt: "Apa bahasa Aceh untuk 'kucing'?",
        indonesianHint: "Hewan Peliharaan",
        options: ["Mie", "Manok", "Leumo"],
        correctIndex: 0,
      },
      {
        id: "kh-2",
        prompt: "Kata 'manok' dalam bahasa Indonesia berarti...",
        indonesianHint: "Hewan Ternak",
        options: ["Kambing", "Ayam", "Ikan"],
        correctIndex: 1,
      },
      {
        id: "kh-3",
        prompt: "Apa bahasa Aceh untuk 'ikan'?",
        indonesianHint: "Hewan Air",
        options: ["Eungkôt", "Cicém", "Uleue"],
        correctIndex: 0,
      },
      {
        id: "kh-4",
        prompt: "Kata 'leumo' berarti...",
        indonesianHint: "Hewan Ternak",
        options: ["Kerbau", "Sapi", "Kambing"],
        correctIndex: 1,
      },
    ],
  },
  {
    id: "kuis-alam",
    title: "Alam Tanah Rencong",
    category: "Alam",
    isNew: true,
    posterImage: "/images/quiz-alam.webp",
    questions: [
      {
        id: "ka-1",
        prompt: "Apa bahasa Aceh untuk 'air'?",
        indonesianHint: "Unsur Alam",
        options: ["Ie", "Apui", "Tanoh"],
        correctIndex: 0,
      },
      {
        id: "ka-2",
        prompt: "Kata 'buleuen' dalam bahasa Indonesia adalah...",
        indonesianHint: "Langit Malam",
        options: ["Matahari", "Bulan", "Angin"],
        correctIndex: 1,
      },
      {
        id: "ka-3",
        prompt: "Apa bahasa Aceh untuk 'gunung'?",
        indonesianHint: "Bentang Alam",
        options: ["Laot", "Krueng", "Gunong"],
        correctIndex: 2,
      },
      {
        id: "ka-4",
        prompt: "Kata 'krueng' berarti...",
        indonesianHint: "Bentang Alam",
        options: ["Sungai", "Hujan", "Laut"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "kuis-kuliner",
    title: "Kupi & Kuliner Aceh",
    category: "Kuliner",
    isNew: false,
    posterImage: "/images/quiz-kuliner.webp",
    questions: [
      {
        id: "kk-1",
        prompt: "Apa bahasa Aceh untuk 'nasi'?",
        indonesianHint: "Makanan Pokok",
        options: ["Bu", "Sira", "Saka"],
        correctIndex: 0,
      },
      {
        id: "kk-2",
        prompt: "Kata 'kupi' dalam bahasa Indonesia berarti...",
        indonesianHint: "Minuman Khas Aceh",
        options: ["Gula", "Kopi", "Minyak"],
        correctIndex: 1,
      },
      {
        id: "kk-3",
        prompt: "Apa bahasa Aceh untuk 'garam'?",
        indonesianHint: "Bumbu Dapur",
        options: ["Sira", "Saka", "Mamèh"],
        correctIndex: 0,
      },
      {
        id: "kk-4",
        prompt: "Rasa 'manis' dalam bahasa Aceh disebut...",
        indonesianHint: "Kata Sifat Rasa",
        options: ["Masèn", "Pait", "Mamèh"],
        correctIndex: 2,
      },
    ],
  },
  {
    id: "kuis-sejarah",
    title: "Sejarah & Masjid",
    category: "Sejarah",
    isNew: true,
    posterImage: "/images/quiz-sejarah.webp",
    questions: [
      {
        id: "ks-1",
        prompt: "Siapa sultan yang membawa Aceh Darussalam ke masa keemasan?",
        indonesianHint: "Abad ke-17",
        options: ["Sultan Iskandar Muda", "Teuku Cik Di Tiro", "Panglima Polem"],
        correctIndex: 0,
      },
      {
        id: "ks-2",
        prompt: "Apa nama gerbang bersejarah peninggalan Taman Putroe Phang?",
        indonesianHint: "Ikon Pintu Aceh",
        options: ["Pinto Khop", "Samudera Pasai", "Inong Balee"],
        correctIndex: 0,
      },
      {
        id: "ks-3",
        prompt: "Apa bahasa Aceh untuk 'masjid'?",
        indonesianHint: "Tempat Ibadah",
        options: ["Meuseujid", "Rumoh", "Gampông"],
        correctIndex: 0,
      },
      {
        id: "ks-4",
        prompt: "Kerajaan maritim awal di pesisir utara Aceh bernama...",
        indonesianHint: "1267 – 1521",
        options: ["Samudera Pasai", "Sriwijaya", "Majapahit"],
        correctIndex: 0,
      },
    ],
  },
  {
    id: "kuis-rumah",
    title: "Rumoh & Budaya",
    category: "Budaya",
    isNew: false,
    posterImage: "/images/quiz-rumah.webp",
    questions: [
      {
        id: "kr-1",
        prompt: "Apa bahasa Aceh untuk 'pintu'?",
        indonesianHint: "Bagian Rumah",
        options: ["Pinto", "Rumoh", "Taloe"],
        correctIndex: 0,
      },
      {
        id: "kr-2",
        prompt: "Kata 'rumoh' dalam bahasa Indonesia berarti...",
        indonesianHint: "Tempat Tinggal",
        options: ["Pintu", "Rumah", "Kampung"],
        correctIndex: 1,
      },
      {
        id: "kr-3",
        prompt: "Apa bahasa Aceh untuk 'kelapa'?",
        indonesianHint: "Tumbuhan Tropis",
        options: ["U", "Bak", "Bungong"],
        correctIndex: 0,
      },
      {
        id: "kr-4",
        prompt: "Kata 'bungong' berarti...",
        indonesianHint: "Tumbuhan",
        options: ["Daun", "Pohon", "Bunga"],
        correctIndex: 2,
      },
    ],
  },
];
