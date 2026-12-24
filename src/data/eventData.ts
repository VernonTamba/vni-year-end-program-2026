export type ChapterId = "red-carpet" | "peresmian" | "ibadah" | "acara-bebas";

export interface ProgramChapter {
  id: ChapterId;
  roman: string;
  number: string;
  shortTitle: string;
  title: string;
  timeRange: string;
  summary: string;
}

export interface RundownItem {
  id: string;
  chapterId: ChapterId;
  startTime: string;
  endTime: string;
  startIso: string;
  endIso: string;
  title: string;
  participants?: string;
  hymn?: {
    code: string;
    title: string;
    note?: string;
  };
  note?: string;
}

export interface DresscodeSwatch {
  name: string;
  hex: string;
  hint: string;
  lightText: boolean;
}

export const EVENT_META = {
  denomination: "Gereja Masehi Advent Hari Ketujuh",
  churchName: "GMAHK Jemaat Villa Nusa Indah",
  churchShort: "GMAHK Villa Nusa Indah",
  eventLabel: "Acara Tutup Buka Tahun 2026/2027",
  themeTitle: "SMYRNA",
  themeSubtitle: "The Legacy Continues",
  dateDisplay: "Kamis, 31 Desember 2026",
  dateShort: "31 Des 2026",
  openGate: "15:30 WIB",
  timeRange: "15:30 – 19:20 WIB",
  startIso: "2026-12-31T15:30:00+07:00",
  endIso: "2026-12-31T19:20:00+07:00",
  location: "Gedung Gereja GMAHK Villa Nusa Indah",
  mapsUrl: "https://maps.app.goo.gl/h2EnVMsPDBiM35mV8",
  dresscode: "Maroon & Gold",
  contactPhoneDisplay: "0878-0807-3353",
  contactWhatsAppUrl:
    "https://wa.me/6287808073353?text=" +
    encodeURIComponent(
      "Shalom, saya ingin bertanya mengenai Acara Tutup Buka Tahun 2026/2027 (SMYRNA) GMAHK Villa Nusa Indah.",
    ),
  verse: {
    text: "“Setialah sampai mati, dan Aku akan mengaruniakan kepadamu mahkota kehidupan.”",
    reference: "Wahyu 2:10",
  },
  images: {
    hero: {
      src: "/images/hero-congregation.jpg",
      width: 2000,
      height: 1125,
      alt: "Ilustrasi keluarga besar GMAHK Jemaat Villa Nusa Indah berbaris di karpet merah bersama Yesus di depan gedung gereja dan gerbang emas saat senja.",
    },
    poster: {
      src: "/images/poster-smyrna-2026.jpg",
      width: 1125,
      height: 2000,
      alt: "Poster resmi Acara Tutup Buka Tahun 2026/2027 SMYRNA: The Legacy Continues — Kamis, 31 Desember 2026, Open Gate 15:30 WIB di Gedung Gereja GMAHK Villa Nusa Indah.",
    },
    logo: {
      src: "/images/logo-advent.webp",
      width: 1024,
      height: 1024,
      alt: "Logo resmi Gereja Masehi Advent Hari Ketujuh",
    },
  },
} as const;

export const PROGRAM_CHAPTERS: ProgramChapter[] = [
  {
    id: "red-carpet",
    roman: "I",
    number: "01",
    shortTitle: "Red Carpet",
    title: "Acara Red Carpet",
    timeRange: "15:30 – 16:30 WIB",
    summary:
      "Datang lebih awal untuk menyapa saudara seiman dan mengabadikan potret keluarga sebelum ibadah dimulai.",
  },
  {
    id: "peresmian",
    roman: "II",
    number: "02",
    shortTitle: "Peresmian",
    title: "Peresmian Nama & Pelantikan Pelayan Baru",
    timeRange: "16:30 – 17:00 WIB",
    summary:
      "Momen bersejarah peresmian nama SMYRNA, kesaksian bersama, dan pelantikan para pelayan untuk tahun 2027.",
  },
  {
    id: "ibadah",
    roman: "III",
    number: "03",
    shortTitle: "Ibadah",
    title: "Susunan Acara Ibadah",
    timeRange: "17:00 – 18:40 WIB",
    summary:
      "Menaikkan pujian, kilas balik kaleidoskop, merenungkan Firman Tuhan, dan berdoa menyambut tahun 2027.",
  },
  {
    id: "acara-bebas",
    roman: "IV",
    number: "04",
    shortTitle: "Acara Bebas",
    title: "Susunan Acara Bebas",
    timeRange: "18:40 – 19:20 WIB",
    summary:
      "Menutup malam penuh sukacita dengan makan bersama, photobooth, sesi awarding, dan permainan keluarga.",
  },
];

export const RUNDOWN_ITEMS: RundownItem[] = [
  // I. Red Carpet
  {
    id: "open-gate",
    chapterId: "red-carpet",
    startTime: "15:30",
    endTime: "16:00",
    startIso: "2026-12-31T15:30:00+07:00",
    endIso: "2026-12-31T16:00:00+07:00",
    title: "Open Gate",
  },
  {
    id: "red-carpet-ceremony",
    chapterId: "red-carpet",
    startTime: "16:00",
    endTime: "16:30",
    startIso: "2026-12-31T16:00:00+07:00",
    endIso: "2026-12-31T16:30:00+07:00",
    title: "Red Carpet Ceremony",
  },
  // II. Peresmian & Pelantikan
  {
    id: "peresmian-nama",
    chapterId: "peresmian",
    startTime: "16:30",
    endTime: "16:45",
    startIso: "2026-12-31T16:30:00+07:00",
    endIso: "2026-12-31T16:45:00+07:00",
    title: "Peresmian Nama Gereja",
    participants: "Pdt. Hendri Malau & Officers",
    note: "Kesaksian: Bpk. Rendah Bangun",
  },
  {
    id: "pelantikan-pelayan",
    chapterId: "peresmian",
    startTime: "16:45",
    endTime: "17:00",
    startIso: "2026-12-31T16:45:00+07:00",
    endIso: "2026-12-31T17:00:00+07:00",
    title: "Pelantikan Pelayan 2027",
    participants: "Pdt. Hendri Malau & Officers",
    hymn: {
      code: "LSEL No. 320",
      title: "“Rahmat Bapa Bercahaya”",
      note: "1 ayat",
    },
  },
  // III. Ibadah
  {
    id: "selamat-datang",
    chapterId: "ibadah",
    startTime: "17:00",
    endTime: "17:05",
    startIso: "2026-12-31T17:00:00+07:00",
    endIso: "2026-12-31T17:05:00+07:00",
    title: "Ucapan Selamat Datang & Selamat Beribadah",
    participants: "Sdr. Gabriel Tamba",
  },
  {
    id: "nyanyian-pembuka",
    chapterId: "ibadah",
    startTime: "17:05",
    endTime: "17:10",
    startIso: "2026-12-31T17:05:00+07:00",
    endIso: "2026-12-31T17:10:00+07:00",
    title: "Nyanyian Pembuka",
    participants: "Sdr. Gabriel Tamba",
    hymn: {
      code: "LSEL No. 464",
      title: "“Jaminan Berkat Tuhan Janji”",
    },
  },
  {
    id: "doa-pembuka",
    chapterId: "ibadah",
    startTime: "17:10",
    endTime: "17:15",
    startIso: "2026-12-31T17:10:00+07:00",
    endIso: "2026-12-31T17:15:00+07:00",
    title: "Doa Pembuka",
    participants: "Bpk. Sabar Tambunan",
  },
  {
    id: "pembacaan-alkitab",
    chapterId: "ibadah",
    startTime: "17:15",
    endTime: "17:20",
    startIso: "2026-12-31T17:15:00+07:00",
    endIso: "2026-12-31T17:20:00+07:00",
    title: "Pembacaan Alkitab (Responsoria)",
    participants: "Bpk. Bitner Situmorang",
  },
  {
    id: "lagu-pujian",
    chapterId: "ibadah",
    startTime: "17:20",
    endTime: "17:25",
    startIso: "2026-12-31T17:20:00+07:00",
    endIso: "2026-12-31T17:25:00+07:00",
    title: "Lagu Pujian",
    participants: "The Genesis & The BING",
  },
  {
    id: "kaleidoskop",
    chapterId: "ibadah",
    startTime: "17:25",
    endTime: "17:40",
    startIso: "2026-12-31T17:25:00+07:00",
    endIso: "2026-12-31T17:40:00+07:00",
    title: "Kaleidoskop",
  },
  {
    id: "renungan-firman",
    chapterId: "ibadah",
    startTime: "17:40",
    endTime: "18:00",
    startIso: "2026-12-31T17:40:00+07:00",
    endIso: "2026-12-31T18:00:00+07:00",
    title: "Renungan Firman Tuhan",
    participants: "Pdt. Hendri Malau",
  },
  {
    id: "doa-berkat",
    chapterId: "ibadah",
    startTime: "18:00",
    endTime: "18:10",
    startIso: "2026-12-31T18:00:00+07:00",
    endIso: "2026-12-31T18:10:00+07:00",
    title: "Doa Berkat & Penyambutan Tahun Baru",
    participants: "Pdt. Hendri Malau",
  },
  {
    id: "sesi-bersalaman",
    chapterId: "ibadah",
    startTime: "18:10",
    endTime: "18:15",
    startIso: "2026-12-31T18:10:00+07:00",
    endIso: "2026-12-31T18:15:00+07:00",
    title: "Sesi Bersalaman",
    participants: "Sdr. Gabriel Tamba",
  },
  {
    id: "nyanyian-penutup",
    chapterId: "ibadah",
    startTime: "18:15",
    endTime: "18:20",
    startIso: "2026-12-31T18:15:00+07:00",
    endIso: "2026-12-31T18:20:00+07:00",
    title: "Nyanyian Penutup",
    participants: "Sdr. Gabriel Tamba",
    hymn: {
      code: "LSEL No. 150",
      title: "“Seg’ra Datang Hujan Berkat”",
    },
  },
  {
    id: "doa-penutup",
    chapterId: "ibadah",
    startTime: "18:20",
    endTime: "18:25",
    startIso: "2026-12-31T18:20:00+07:00",
    endIso: "2026-12-31T18:25:00+07:00",
    title: "Doa Penutup",
    participants: "Bpk. Gimin Simbolon",
  },
  {
    id: "closing-remarks",
    chapterId: "ibadah",
    startTime: "18:25",
    endTime: "18:30",
    startIso: "2026-12-31T18:25:00+07:00",
    endIso: "2026-12-31T18:30:00+07:00",
    title: "Closing Remarks",
    participants: "Sdr. Gabriel Tamba",
  },
  {
    id: "doa-makan",
    chapterId: "ibadah",
    startTime: "18:30",
    endTime: "18:35",
    startIso: "2026-12-31T18:30:00+07:00",
    endIso: "2026-12-31T18:35:00+07:00",
    title: "Doa Makan",
    participants: "Ibu Pdt. Ruth Malau",
  },
  {
    id: "foto-bersama",
    chapterId: "ibadah",
    startTime: "18:35",
    endTime: "18:40",
    startIso: "2026-12-31T18:35:00+07:00",
    endIso: "2026-12-31T18:40:00+07:00",
    title: "Foto Bersama",
    participants: "Sdr. Gabriel Tamba",
  },
  // IV. Acara Bebas
  {
    id: "makan-photobooth",
    chapterId: "acara-bebas",
    startTime: "18:40",
    endTime: "19:00",
    startIso: "2026-12-31T18:40:00+07:00",
    endIso: "2026-12-31T19:00:00+07:00",
    title: "Makan Bersama & Photobooth",
  },
  {
    id: "awarding-games",
    chapterId: "acara-bebas",
    startTime: "19:00",
    endTime: "19:20",
    startIso: "2026-12-31T19:00:00+07:00",
    endIso: "2026-12-31T19:20:00+07:00",
    title: "Sesi Awarding & Games",
  },
];

export const DRESSCODE_SWATCHES: DresscodeSwatch[] = [
  {
    name: "Deep Maroon",
    hex: "#4A0E19",
    hint: "Merah marun gelap klasik",
    lightText: true,
  },
  {
    name: "Burgundy",
    hex: "#6E1D2B",
    hint: "Marun hangat atau wine",
    lightText: true,
  },
  {
    name: "Antique Gold",
    hex: "#B88F3E",
    hint: "Emas lembut atau aksen batik",
    lightText: false,
  },
  {
    name: "Champagne",
    hex: "#E5CFA0",
    hint: "Krem keemasan terang",
    lightText: false,
  },
];
