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
      "Panduan paling ringan dengan tampilan web asli, analogi sehari-hari, studi kasus nyata, dan praktik gratis.",
  },
  {
    id: 2,
    slug: "web1-baca-saja",
    title: "Web1: Internet Cuma Bisa Dibaca (Capture CERN 1991)",
    chapter: "Evolusi Internet",
    chapterShort: "Babak 1: Web1",
    summary:
      "Capture asli website pertama di dunia (info.cern.ch) dan ciri khas internet satu arah era 1990-2004.",
  },
  {
    id: 3,
    slug: "web2-sekarang",
    title: "Web2: Internet Sekarang (Capture YouTube)",
    chapter: "Evolusi Internet",
    chapterShort: "Babak 2: Web2",
    interactiveBadge: "Coba Banned",
    summary:
      "Capture asli YouTube + simulasi akun di-banned: kita bisa berkarya, tapi data dikuasai server 1 perusahaan.",
  },
  {
    id: 4,
    slug: "apa-itu-web3",
    title: "Web3: Miliki Identitas Sendiri (Capture ENS)",
    chapter: "Evolusi Internet",
    chapterShort: "Babak 3: Web3",
    interactiveBadge: "Pindah App",
    summary:
      "Capture asli app.ens.domains + simulasi pindah aplikasi membawa 100.000 followers utuh lewat kunci pribadi.",
  },
  {
    id: 5,
    slug: "risiko-satu-pusat",
    title: "Risiko Saat Bergantung ke 1 Pusat",
    chapter: "Kenapa Blockchain",
    chapterShort: "Masalah Pusat",
    interactiveBadge: "Uji Pusat",
    summary:
      "Kalau satu admin pusat bermasalah, semua pengguna ikut lumpuh. Solusinya: jaringan bersama tanpa satu bos.",
  },
  {
    id: 6,
    slug: "studi-kasus-pusat-lumpuh",
    title: "Studi Kasus Nyata: Saat 1 Pusat Lumpuh",
    chapter: "Kenapa Blockchain",
    chapterShort: "Studi Kasus",
    summary:
      "Kejadian nyata PDNS 2 Surabaya & KIP Kuliah (Juni 2024) serta Meta Global Outage 3,5 miliar pengguna (2021).",
  },
  {
    id: 7,
    slug: "definisi-blockchain",
    title: "Apa Itu Blockchain? (Definisi)",
    chapter: "Blockchain",
    chapterShort: "Definisi Blockchain",
    interactiveBadge: "Coba Curangi",
    summary:
      "Sistem pencatatan data bersama yang salinannya disimpan dan dicocokkan otomatis oleh ribuan komputer.",
  },
  {
    id: 8,
    slug: "analogi-studi-kasus-blockchain",
    title: "Analogi & Studi Kasus Blockchain",
    chapter: "Blockchain",
    chapterShort: "Analogi & Kasus",
    summary:
      "Buku kas difotokopi sekelas + bukti nyata UN WFP Building Blocks (PBB), Ijazah MIT, dan Jaringan Bitcoin.",
  },
  {
    id: 9,
    slug: "kenapa-namanya-blockchain",
    title: 'Kenapa Namanya "Block-Chain"?',
    chapter: "Blockchain",
    chapterShort: "Rantai Blok",
    interactiveBadge: "Ubah Blok",
    summary:
      "Setiap halaman catatan (Blok) mengunci segel kode Blok sebelumnya seperti nomor seri kuitansi berantai.",
  },
  {
    id: 10,
    slug: "blockchain-dan-crypto",
    title: "Bedanya Blockchain dan Crypto",
    chapter: "Blockchain",
    chapterShort: "Jalan & e-Toll",
    interactiveBadge: "Ganti Truk",
    summary:
      "Blockchain adalah jalan tolnya (teknologi pencatatannya), sedangkan Crypto adalah saldo e-Toll untuk lewat.",
  },
  {
    id: 11,
    slug: "definisi-smart-contract",
    title: "Apa Itu Smart Contract? (Definisi)",
    chapter: "Smart Contract",
    chapterShort: "Definisi SC",
    summary:
      "Program aturan berbentuk Jika-Maka yang disimpan permanen di Blockchain dan berjalan otomatis 24 jam.",
  },
  {
    id: 12,
    slug: "analogi-studi-kasus-smart-contract",
    title: "Analogi & Studi Kasus Smart Contract",
    chapter: "Smart Contract",
    chapterShort: "Analogi & Kasus",
    interactiveBadge: "Coba Mesin",
    summary:
      "Vending machine otomatis + bukti nyata Uniswap (2018), Asuransi Pesawat Otomatis, dan Voting Terbuka.",
  },
  {
    id: 13,
    slug: "definisi-dapp",
    title: "Apa Itu Aplikasi Web3 / dApp? (Capture Uniswap)",
    chapter: "Aplikasi Web3",
    chapterShort: "Definisi dApp",
    interactiveBadge: "Capture Asli",
    summary:
      "Diagram arsitektur + capture asli app.uniswap.org: tampilan akrab seperti website biasa, mesinnya Blockchain.",
  },
  {
    id: 14,
    slug: "analogi-dapp",
    title: "Analogi dApp: Dapur Tertutup vs Open Kitchen",
    chapter: "Aplikasi Web3",
    chapterShort: "Analogi dApp",
    summary:
      "Ruang makannya sama nyamannya, tapi di Web3 dapurnya memakai dinding kaca transparan untuk semua.",
  },
  {
    id: 15,
    slug: "definisi-wallet",
    title: "Apa Itu Web3 Wallet? (Definisi)",
    chapter: "Web3 Wallet",
    chapterShort: "Definisi Wallet",
    summary:
      "Aplikasi pengelola kunci digital (MetaMask / Rabby) untuk masuk dApp dan menyetujui transaksi Blockchain.",
  },
  {
    id: 16,
    slug: "analogi-wallet",
    title: "Analogi Wallet: Dompet Kulit vs Loker Bank",
    chapter: "Web3 Wallet",
    chapterShort: "Analogi Wallet",
    interactiveBadge: "Uji HP Hilang",
    summary:
      "Dompet kulit hilang berarti uang ikut lenyap; di loker bank aset tetap utuh meski HP rusak.",
  },
  {
    id: 17,
    slug: "dua-hal-di-dompetmu",
    title: "Dua Hal di Dompetmu + Kasus 8.000 BTC",
    chapter: "Web3 Wallet",
    chapterShort: "Aturan & Kasus",
    summary:
      "Alamat Dompet vs 12 Kata Rahasia + kisah nyata James Howells kehilangan akses 8.000 Bitcoin.",
  },
  {
    id: 18,
    slug: "alur-transaksi",
    title: 'Apa yang Terjadi Saat Klik "Kirim"?',
    chapter: "Praktik Transaksi",
    chapterShort: "Alur Kirim",
    interactiveBadge: "Simulasi Kirim",
    summary:
      "Empat langkah lengkap saat mengirim aset Web3: alamat tujuan, setujui + Gas Fee, catat Blok, terbit resi.",
  },
  {
    id: 19,
    slug: "tiga-istilah-penting",
    title: "Tiga Istilah yang Sering Muncul",
    chapter: "Praktik Transaksi",
    chapterShort: "3 Istilah",
    summary:
      "Padanan sehari-hari untuk Gas Fee (ongkir), Testnet (uang Monopoli gratis), dan Block Explorer (cek resi).",
  },
  {
    id: 20,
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
