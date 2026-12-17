import type { SlideMeta } from "./slides";
import { PEMULA_SCRIPTS } from "./pemulaScripts";

type PemulaSlideBase = Omit<SlideMeta, "notes">;

const BASE_SLIDES: PemulaSlideBase[] = [
  {
    id: 1,
    slug: "kenalan-web3",
    title: "Kenalan dengan Web3 & Blockchain",
    chapter: "Mulai",
    chapterShort: "Mulai",
    summary:
      "Panduan paling ringan dari sejarah internet Web1 sampai praktik Web3 pertama untuk pemula dari nol.",
  },
  {
    id: 2,
    slug: "web1-baca-saja",
    title: "Dulu, Internet Cuma Bisa Dibaca (Web1)",
    chapter: "Evolusi Internet",
    chapterShort: "Babak 1: Web1",
    summary:
      "Internet awal (1990-2004) bersifat satu arah seperti koran: pengunjung hanya membaca halaman statis.",
  },
  {
    id: 3,
    slug: "web2-sekarang",
    title: "Internet yang Kita Pakai Sekarang (Web2)",
    chapter: "Evolusi Internet",
    chapterShort: "Babak 2: Web2",
    interactiveBadge: "Coba Banned",
    summary:
      "Kita bisa upload konten dan bangun followers, tapi semuanya dititipkan di server milik satu perusahaan.",
  },
  {
    id: 4,
    slug: "apa-itu-web3",
    title: "Lalu, Apa Itu Web3?",
    chapter: "Evolusi Internet",
    chapterShort: "Babak 3: Web3",
    interactiveBadge: "Pindah App",
    summary:
      "Babak ketiga internet: baca, tulis, sekaligus miliki akun dan followers sendiri lewat kunci pribadi.",
  },
  {
    id: 5,
    slug: "masalah-satu-pusat",
    title: "Masalah Saat Semuanya Lewat Satu Pusat",
    chapter: "Kenapa Blockchain",
    chapterShort: "Masalah Pusat",
    interactiveBadge: "Uji Pusat",
    summary:
      "Kalau satu admin pusat tutup atau curang, semua pengguna kena imbasnya. Solusinya: jaringan bersama.",
  },
  {
    id: 6,
    slug: "apa-itu-blockchain",
    title: "Apa Itu Blockchain?",
    chapter: "Mesin Blockchain",
    chapterShort: "Blockchain",
    interactiveBadge: "Coba Curangi",
    summary:
      "Buku catatan bersama yang difotokopi ke ribuan komputer sekaligus supaya tidak ada satu pun yang bisa berbohong.",
  },
  {
    id: 7,
    slug: "kenapa-namanya-blockchain",
    title: 'Kenapa Namanya "Block-Chain"?',
    chapter: "Mesin Blockchain",
    chapterShort: "Rantai Blok",
    interactiveBadge: "Ubah Blok",
    summary:
      "Setiap halaman catatan (Blok) mengunci segel kode Blok sebelumnya seperti nomor seri kuitansi berantai.",
  },
  {
    id: 8,
    slug: "blockchain-dan-crypto",
    title: "Bedanya Blockchain dan Crypto",
    chapter: "Mesin Blockchain",
    chapterShort: "Jalan & e-Toll",
    interactiveBadge: "Ganti Truk",
    summary:
      "Blockchain adalah jalan tolnya (teknologi pencatatannya), sedangkan Crypto adalah saldo e-Toll untuk lewat.",
  },
  {
    id: 9,
    slug: "smart-contract",
    title: "Apa Itu Smart Contract?",
    chapter: "Aturan & Aplikasi",
    chapterShort: "Smart Contract",
    interactiveBadge: "Coba Mesin",
    summary:
      "Aturan yang ditanam jadi program di Blockchain: syarat cocok, hasil langsung jalan otomatis seperti mesin minuman.",
  },
  {
    id: 10,
    slug: "aplikasi-web3",
    title: "Apa Itu Aplikasi Web3 (dApp)?",
    chapter: "Aturan & Aplikasi",
    chapterShort: "Aplikasi Web3",
    summary:
      "Tampilan depannya tetap website akrab seperti biasa, tapi dapurnya terbuka jalan 24 jam di Blockchain.",
  },
  {
    id: 11,
    slug: "web3-wallet",
    title: "Apa Itu Web3 Wallet?",
    chapter: "Alat Penggunamu",
    chapterShort: "Web3 Wallet",
    summary:
      "Bukan dompet tempat uang disimpan di HP, tapi gantungan kunci pembuka loker asetmu di jaringan Blockchain.",
  },
  {
    id: 12,
    slug: "dua-hal-di-dompetmu",
    title: "Dua Hal di Dalam Dompetmu",
    chapter: "Alat Penggunamu",
    chapterShort: "Aturan Aman",
    summary:
      "Alamat Dompet (boleh dibagi seperti nomor rekening) dan 12 Kata Rahasia (kunci brankas yang rahasia mutlak).",
  },
  {
    id: 13,
    slug: "alur-transaksi",
    title: 'Apa yang Terjadi Saat Klik "Kirim"?',
    chapter: "Praktik Transaksi",
    chapterShort: "Alur Kirim",
    interactiveBadge: "Simulasi Kirim",
    summary:
      "Empat langkah lengkap saat mengirim aset Web3: alamat tujuan, setujui + Gas Fee, catat Blok, terbit resi.",
  },
  {
    id: 14,
    slug: "tiga-istilah-penting",
    title: "Tiga Istilah yang Sering Muncul",
    chapter: "Praktik Transaksi",
    chapterShort: "3 Istilah",
    summary:
      "Padanan sehari-hari untuk Gas Fee (ongkir), Testnet (uang Monopoli gratis), dan Block Explorer (cek resi).",
  },
  {
    id: 15,
    slug: "coba-sendiri",
    title: "Coba Sendiri dalam 5 Menit",
    chapter: "Praktik Transaksi",
    chapterShort: "Coba Gratis",
    summary:
      "Tiga langkah ringan mengirim transaksi pertamamu pakai uang mainan gratis di Testnet Sepolia.",
  },
];

export const PEMULA_SLIDES: SlideMeta[] = BASE_SLIDES.map((slide) => {
  const script = PEMULA_SCRIPTS[slide.id];
  return {
    ...slide,
    notes: {
      duration: script?.duration ?? "2 menit",
      goal: script?.analogy ?? slide.summary,
      scriptQuote: script?.opening,
      talkingPoints: script?.paragraphs ?? [],
      stageTip: script?.interactionCue,
    },
  };
});
