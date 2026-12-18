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
      "Panduan paling ringan dari sejarah Web1-Web3, definisi + analogi dunia nyata, sampai praktik gratis.",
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
    slug: "risiko-satu-pusat",
    title: "Risiko Saat Bergantung ke 1 Pusat",
    chapter: "Kenapa Blockchain",
    chapterShort: "Masalah Pusat",
    interactiveBadge: "Uji Pusat",
    summary:
      "Kalau satu admin pusat tutup atau curang, semua pengguna ikut lumpuh. Solusinya: jaringan bersama.",
  },
  {
    id: 6,
    slug: "definisi-blockchain",
    title: "Apa Itu Blockchain? (Definisi)",
    chapter: "Blockchain",
    chapterShort: "Definisi Blockchain",
    interactiveBadge: "Coba Curangi",
    summary:
      "Sistem pencatatan data bersama yang salinannya disimpan dan dicocokkan otomatis oleh ribuan komputer.",
  },
  {
    id: 7,
    slug: "analogi-blockchain",
    title: "Analogi Blockchain: Buku Kas Kelas",
    chapter: "Blockchain",
    chapterShort: "Analogi Blockchain",
    summary:
      "Seperti buku kas yang difotokopi sekelas: 1 orang coret bukunya sendiri langsung ketahuan semua teman.",
  },
  {
    id: 8,
    slug: "kenapa-namanya-blockchain",
    title: 'Kenapa Namanya "Block-Chain"?',
    chapter: "Blockchain",
    chapterShort: "Rantai Blok",
    interactiveBadge: "Ubah Blok",
    summary:
      "Setiap halaman catatan (Blok) mengunci segel kode Blok sebelumnya seperti nomor seri kuitansi berantai.",
  },
  {
    id: 9,
    slug: "blockchain-dan-crypto",
    title: "Bedanya Blockchain dan Crypto",
    chapter: "Blockchain",
    chapterShort: "Jalan & e-Toll",
    interactiveBadge: "Ganti Truk",
    summary:
      "Blockchain adalah jalan tolnya (teknologi pencatatannya), sedangkan Crypto adalah saldo e-Toll untuk lewat.",
  },
  {
    id: 10,
    slug: "definisi-smart-contract",
    title: "Apa Itu Smart Contract? (Definisi)",
    chapter: "Smart Contract",
    chapterShort: "Definisi SC",
    summary:
      "Program aturan berbentuk Jika-Maka yang disimpan permanen di Blockchain dan berjalan otomatis 24 jam.",
  },
  {
    id: 11,
    slug: "analogi-smart-contract",
    title: "Analogi Smart Contract: Mesin Minuman",
    chapter: "Smart Contract",
    chapterShort: "Analogi SC",
    interactiveBadge: "Coba Mesin",
    summary:
      "Persis seperti vending machine: masukkan uang Rp 10.000, minuman langsung keluar otomatis tanpa kasir.",
  },
  {
    id: 12,
    slug: "definisi-dapp",
    title: "Apa Itu Aplikasi Web3 / dApp? (Definisi)",
    chapter: "Aplikasi Web3",
    chapterShort: "Definisi dApp",
    summary:
      "Aplikasi yang tampilan depannya tetap website biasa, tapi mesin belakangnya berjalan di Blockchain.",
  },
  {
    id: 13,
    slug: "analogi-dapp",
    title: "Analogi dApp: Dapur Tertutup vs Open Kitchen",
    chapter: "Aplikasi Web3",
    chapterShort: "Analogi dApp",
    summary:
      "Ruang makannya sama nyamannya, tapi di Web3 dapurnya memakai dinding kaca transparan untuk semua.",
  },
  {
    id: 14,
    slug: "definisi-wallet",
    title: "Apa Itu Web3 Wallet? (Definisi)",
    chapter: "Web3 Wallet",
    chapterShort: "Definisi Wallet",
    summary:
      "Aplikasi pengelola kunci digital (MetaMask / Rabby) untuk masuk dApp dan menyetujui transaksi Blockchain.",
  },
  {
    id: 15,
    slug: "analogi-wallet",
    title: "Analogi Wallet: Dompet Kulit vs Loker Bank",
    chapter: "Web3 Wallet",
    chapterShort: "Analogi Wallet",
    interactiveBadge: "Uji HP Hilang",
    summary:
      "Dompet kulit hilang berarti uang ikut lenyap; di loker bank aset tetap utuh meski HP rusak.",
  },
  {
    id: 16,
    slug: "dua-hal-di-dompetmu",
    title: "Dua Hal di Dalam Dompetmu",
    chapter: "Web3 Wallet",
    chapterShort: "Aturan Aman",
    summary:
      "Alamat Dompet (boleh dibagi seperti nomor rekening) dan 12 Kata Rahasia (kunci brankas rahasia mutlak).",
  },
  {
    id: 17,
    slug: "alur-transaksi",
    title: 'Apa yang Terjadi Saat Klik "Kirim"?',
    chapter: "Praktik Transaksi",
    chapterShort: "Alur Kirim",
    interactiveBadge: "Simulasi Kirim",
    summary:
      "Empat langkah lengkap saat mengirim aset Web3: alamat tujuan, setujui + Gas Fee, catat Blok, terbit resi.",
  },
  {
    id: 18,
    slug: "tiga-istilah-penting",
    title: "Tiga Istilah yang Sering Muncul",
    chapter: "Praktik Transaksi",
    chapterShort: "3 Istilah",
    summary:
      "Padanan sehari-hari untuk Gas Fee (ongkir), Testnet (uang Monopoli gratis), dan Block Explorer (cek resi).",
  },
  {
    id: 19,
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
