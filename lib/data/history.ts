export type HistoryPoster = {
  id: string;
  order: number;
  title: string;
  subtitle: string;
  era: string;
  category: "Pahlawan Aceh" | "Sejarah Aceh";
  summary: string;
  acehWord: string;
  indonesianWord: string;
  accentFrom: string;
  accentTo: string;
};

export const HISTORY_POSTERS: HistoryPoster[] = [
  {
    id: "cut-nyak-dhien",
    order: 1,
    title: "Cut Nyak Dhien",
    subtitle: "Srikandi Perang Aceh",
    era: "1848 – 1908",
    category: "Pahlawan Aceh",
    summary:
      "Pahlawan Nasional asal Lampadang yang memimpin perjuangan rakyat Aceh melawan Belanda selama puluhan tahun dengan keteguhan hati.",
    acehWord: "Ureueng meuprang",
    indonesianWord: "Pahlawan / Pejuang",
    accentFrom: "#1E4E68",
    accentTo: "#0F2938",
  },
  {
    id: "teuku-umar",
    order: 2,
    title: "Teuku Umar",
    subtitle: "Strategi Gerilya & Kupiah Meukeutop",
    era: "1854 – 1899",
    category: "Pahlawan Aceh",
    summary:
      "Pemimpin perang gerilya Aceh yang terkenal dengan kecerdikan taktiknya dan gugur membela tanah rencong di Meulaboh.",
    acehWord: "Kupiah Meukeutop",
    indonesianWord: "Kopiah Adat Aceh",
    accentFrom: "#2B5876",
    accentTo: "#1B3244",
  },
  {
    id: "laksamana-malahayati",
    order: 3,
    title: "Laksamana Malahayati",
    subtitle: "Panglima Armada Inong Balee",
    era: "Abad ke-16",
    category: "Pahlawan Aceh",
    summary:
      "Laksamana laut perempuan pertama di dunia modern yang memimpin pasukan Inong Balee menjaga perairan Selat Malaka.",
    acehWord: "Laôt",
    indonesianWord: "Laut",
    accentFrom: "#1D6373",
    accentTo: "#10323B",
  },
  {
    id: "sultan-iskandar-muda",
    order: 4,
    title: "Sultan Iskandar Muda",
    subtitle: "Masa Keemasan Aceh Darussalam",
    era: "1607 – 1636",
    category: "Sejarah Aceh",
    summary:
      "Sultan besar yang membawa Kesultanan Aceh Darussalam ke puncak kejayaan maritim, perdagangan, dan ilmu pengetahuan.",
    acehWord: "Sultan",
    indonesianWord: "Raja / Pemimpin Kerajaan",
    accentFrom: "#3D5A73",
    accentTo: "#1B2A38",
  },
  {
    id: "cut-nyak-meutia",
    order: 5,
    title: "Cut Nyak Meutia",
    subtitle: "Pejuang Rimba Pasai",
    era: "1870 – 1910",
    category: "Pahlawan Aceh",
    summary:
      "Pahlawan Nasional dari Aceh Utara yang berjuang mempertahankan tanah Pasai hingga titik darah penghabisan.",
    acehWord: "Uteuen",
    indonesianWord: "Hutan",
    accentFrom: "#275B5E",
    accentTo: "#132E30",
  },
  {
    id: "teuku-cik-di-tiro",
    order: 6,
    title: "Teuku Cik Di Tiro",
    subtitle: "Ulama & Panglima Perang",
    era: "1836 – 1891",
    category: "Pahlawan Aceh",
    summary:
      "Ulama besar yang menyatukan semangat keilmuan dan perjuangan rakyat Aceh dalam mempertahankan kedaulatan.",
    acehWord: "Ilmee",
    indonesianWord: "Ilmu Pengetahuan",
    accentFrom: "#314F6E",
    accentTo: "#172536",
  },
  {
    id: "masjid-raya-baiturrahman",
    order: 7,
    title: "Masjid Raya Baiturrahman",
    subtitle: "Saksi Sejarah & Keteguhan Aceh",
    era: "Didirikan 1612",
    category: "Sejarah Aceh",
    summary:
      "Ikon sejarah dan spiritual masyarakat Aceh di Banda Aceh yang berdiri kokoh melintasi abad dan peristiwa besar.",
    acehWord: "Meuseujid",
    indonesianWord: "Masjid",
    accentFrom: "#2B6078",
    accentTo: "#16303D",
  },
  {
    id: "pinto-khop",
    order: 8,
    title: "Pinto Khop",
    subtitle: "Gerbang Taman Putroe Phang",
    era: "Abad ke-17",
    category: "Sejarah Aceh",
    summary:
      "Gerbang bersejarah peninggalan Sultan Iskandar Muda yang menjadi inspirasi motif ukiran Pintu Aceh hingga kini.",
    acehWord: "Pinto",
    indonesianWord: "Pintu / Gerbang",
    accentFrom: "#4B5D70",
    accentTo: "#212B36",
  },
  {
    id: "panglima-polem",
    order: 9,
    title: "Teuku Panglima Polem",
    subtitle: "Pemimpin Sagi XXII Mukim",
    era: "Abad ke-19",
    category: "Pahlawan Aceh",
    summary:
      "Panglima besar yang memimpin pertahanan wilayah Aceh Besar bersama para ulama dan pejuang rakyat.",
    acehWord: "Gampông",
    indonesianWord: "Kampung / Desa",
    accentFrom: "#3A546B",
    accentTo: "#1D2A36",
  },
  {
    id: "sultanah-safiatuddin",
    order: 10,
    title: "Sultanah Safiatuddin",
    subtitle: "Ratu Pelindung Ilmu & Sastra",
    era: "1641 – 1675",
    category: "Sejarah Aceh",
    summary:
      "Sultanah pertama Aceh Darussalam yang memajukan pendidikan, sastra Melayu-Aceh, dan diplomasi damai.",
    acehWord: "Kitab",
    indonesianWord: "Buku / Karya Tulis",
    accentFrom: "#2F5B75",
    accentTo: "#172D3B",
  },
  {
    id: "samudera-pasai",
    order: 11,
    title: "Kesultanan Samudera Pasai",
    subtitle: "Gerbang Peradaban Nusantara",
    era: "1267 – 1521",
    category: "Sejarah Aceh",
    summary:
      "Kerajaan maritim awal di pesisir utara Aceh yang menjadi pusat perdagangan internasional dan penyebaran literasi.",
    acehWord: "Kapay",
    indonesianWord: "Kapal",
    accentFrom: "#26556B",
    accentTo: "#132934",
  },
  {
    id: "rencong-aceh",
    order: 12,
    title: "Rencong & Semangat Aceh",
    subtitle: "Simbol Keberanian & Kehormatan",
    era: "Warisan Budaya",
    category: "Sejarah Aceh",
    summary:
      "Senjata tradisional khas Aceh yang melambangkan keberanian, kebijaksanaan, dan jati diri masyarakat Tanah Rencong.",
    acehWord: "Rintjong",
    indonesianWord: "Rencong",
    accentFrom: "#3B576E",
    accentTo: "#1C2A36",
  },
];
