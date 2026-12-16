export interface SpeakerNoteBlock {
  duration: string;
  goal: string;
  scriptQuote?: string;
  talkingPoints: string[];
  stageTip?: string;
}

export interface SlideMeta {
  id: number;
  slug: string;
  chapter: string;
  chapterShort: string;
  title: string;
  summary: string;
  interactiveBadge?: string;
  notes: SpeakerNoteBlock;
}

export const SLIDES: SlideMeta[] = [
  {
    id: 1,
    slug: "cover",
    chapter: "Pembukaan",
    chapterShort: "Pembukaan",
    title: "Pondasi Web3 & Blockchain",
    summary: "Pahami apa itu Web3 dan blockchain, kenapa penting buat developer, sampai praktek transaksi pertamamu.",
    notes: {
      duration: "00:00 - 00:03 (3 menit)",
      goal: "Buka sesi dengan peta jelas: Mitos -> What -> Why -> How.",
      talkingPoints: [
        "Hari ini kita kupas Web3 dari nol sampai berhasil kirim transaksi on-chain pertama.",
      ],
    },
  },
  {
    id: 2,
    slug: "trader-vs-builder",
    chapter: "Bongkar Mitos",
    chapterShort: "Mitos",
    title: "Efek Timothy Ronald: Trader vs. Builder",
    summary: "Kontras main saham GoTo dibanding software engineer yang membangun aplikasi Gojek.",
    notes: {
      duration: "00:03 - 00:08 (5 menit)",
      goal: "Luruskan ekspektasi: kita di sini belajar jadi developer Web3, bukan trader koin.",
      talkingPoints: [
        "Tanya ke ruangan soal McLaren dan grafik lilin.",
        "Tegaskan posisi anak Informatika sebagai builder aplikasi.",
      ],
    },
  },
  {
    id: 3,
    slug: "what-is-web3",
    chapter: "01 WHAT",
    chapterShort: "WHAT: Web3",
    title: "Apa Itu Web3? (Web1, Web2, Web3)",
    summary: "Perpindahan kendali dari halaman statis ke server perusahaan, sampai kepemilikan langsung lewat Wallet.",
    notes: {
      duration: "00:08 - 00:14 (6 menit)",
      goal: "Jawab langsung pertanyaan pertama di kepala peserta: Web3 itu sebenarnya apa.",
      talkingPoints: [
        "Web1 cuma baca; Web2 baca-tulis tapi numpang server perusahaan; Web3 baca-tulis-punya sendiri.",
      ],
    },
  },
  {
    id: 4,
    slug: "what-is-blockchain",
    chapter: "01 WHAT",
    chapterShort: "WHAT: Blockchain",
    title: "Apa Itu Blockchain vs. Crypto?",
    summary: "Analogi Jalan Tol: Blockchain sebagai infrastruktur 24/7, Crypto sebagai mobil & tarif tol.",
    interactiveBadge: "Aplikasi Web3",
    notes: {
      duration: "00:14 - 00:21 (7 menit)",
      goal: "Pisahkan infrastruktur blockchain dari koin kripto dan tunjukkan contoh kasus kampus.",
      talkingPoints: [
        "Klik Kas Kelas, Voting BEM, dan Ijazah UNU untuk ganti muatan truk.",
      ],
    },
  },
  {
    id: 5,
    slug: "what-dapp-architecture",
    chapter: "01 WHAT",
    chapterShort: "WHAT: dApp",
    title: "Dari Uang Digital ke Aplikasi Web3 (dApp)",
    summary: "Bitcoin (Kalkulator) -> Ethereum (Smartphone) dan anatomi dApp: Frontend Web + Wallet + Smart Contract.",
    notes: {
      duration: "00:21 - 00:29 (8 menit)",
      goal: "Tunjukkan ke anak IT bagaimana tampilan web biasa terhubung ke Smart Contract lewat Wallet.",
      talkingPoints: [
        "Frontend tetap pakai HTML, React, atau Next.js.",
        "Bedanya ada di Wallet untuk login/tanda tangan dan Smart Contract sebagai backend terbuka.",
      ],
    },
  },
  {
    id: 6,
    slug: "why-web3-and-when",
    chapter: "02 WHY",
    chapterShort: "WHY: Kapan Pakai",
    title: "Kenapa Web3 Lahir & Kapan JANGAN Dipakai",
    summary: "Masalah kepercayaan 1 admin (simulasi normal vs curang) dan Aturan Emas Database Biasa vs. Blockchain.",
    interactiveBadge: "Simulasi Admin",
    notes: {
      duration: "00:29 - 00:37 (8 menit)",
      goal: "Bikin peserta paham alasan Web3 lahir sekaligus kritis memilih kapan cukup pakai MySQL.",
      talkingPoints: [
        "Klik 1 Admin Curang untuk lihat risiko satu titik rusak.",
        "Tekankan Aturan Emas: kalau cukup pakai MySQL/Excel tanpa drama kepercayaan, jangan pakai blockchain.",
      ],
    },
  },
  {
    id: 7,
    slug: "why-legal-ethics",
    chapter: "02 WHY",
    chapterShort: "WHY: Cek Fakta",
    title: "Netral, Legalitas RI & Peluang Anak IT",
    summary: "Kenetralan teknologi, MUI 2021, regulasi OJK vs. BI, serta peluang open-source dan hackathon.",
    notes: {
      duration: "00:37 - 00:43 (6 menit)",
      goal: "Tuntaskan pertanyaan hukum/etika di Indonesia secara tenang dan sorot peluang builder.",
      talkingPoints: [
        "Teknologi netral; OJK legal aset digital, BI hanya Rupiah untuk bayar.",
        "Peluang anak IT ada di rekayasa sistem, open-source, dan hackathon global.",
      ],
    },
  },
  {
    id: 8,
    slug: "how-hashing",
    chapter: "03 HOW",
    chapterShort: "HOW: Hashing",
    title: "Hashing: Sidik Jari Anti-Edit",
    summary: "Live SHA-256 Playground: lihat 1 spasi merombak seluruh 64 karakter sidik jari.",
    interactiveBadge: "Live SHA-256",
    notes: {
      duration: "00:43 - 00:51 (8 menit)",
      goal: "Buktikan mekanisme sidik jari digital secara live dan hubungkan ke Git, HTTPS, SSH.",
      talkingPoints: [
        "Klik +1 Spasi Saja dan Edit Jadi 50jt lalu reset kembali.",
      ],
    },
  },
  {
    id: 9,
    slug: "how-chain-network",
    chapter: "03 HOW",
    chapterShort: "HOW: Rantai & Node",
    title: "Rantai Blok, Node & Gas Fee",
    summary: "Simulasi Edit & Mine Ulang Block #2 + Anders Brownworth + ringkasan Node, PoW/PoS, dan Gas Fee.",
    interactiveBadge: "Simulasi Rantai",
    notes: {
      duration: "00:51 - 01:08 (17 menit)",
      goal: "Tunjukkan efek domino Prev Hash lalu buka simulator Anders Brownworth dan rangkum Node, PoW/PoS, serta Gas Fee.",
      talkingPoints: [
        "Klik 1. Edit Block #2 -> 2. Mine Ulang Block #2: Block #3 tetap merah.",
        "Buka Demo Anders Brownworth (Block -> Blockchain -> Distributed).",
      ],
    },
  },
  {
    id: 10,
    slug: "how-wallet-safety",
    chapter: "03 HOW",
    chapterShort: "HOW: Wallet",
    title: 'Web3 Wallet & Aturan Tanpa "Lupa Password"',
    summary: "Wallet sebagai gantungan kunci, info Testnet/Faucet, dan batas tegas Public Address vs. Seed Phrase.",
    notes: {
      duration: "01:08 - 01:16 (8 menit)",
      goal: "Pastikan peserta paham cara kerja Wallet dan aturan keamanan Seed Phrase sebelum install.",
      talkingPoints: [
        "Public Address = nomor rekening (aman dibagi); Seed Phrase 12 kata = PIN ATM + KTP (rahasia mutlak).",
      ],
    },
  },
  {
    id: 11,
    slug: "how-praktek-testnet",
    chapter: "03 HOW",
    chapterShort: "HOW: Praktek",
    title: "Misi: Kirim 0.001 ETH di Testnet",
    summary: "Empat langkah install MetaMask/Rabby, pindah Sepolia, ambil saldo gratis, dan kirim ke teman.",
    notes: {
      duration: "01:16 - 01:38 (22 menit)",
      goal: "Bimbing semua peserta sampai sukses mengirim transaksi testnet pertama.",
      talkingPoints: [
        "Kalau faucet error, kumpulkan 0x di grup WA UBIC dan mentor kirim 0.005 ETH.",
      ],
    },
  },
  {
    id: 12,
    slug: "how-block-explorer",
    chapter: "03 HOW",
    chapterShort: "HOW: Explorer",
    title: "Bedah Struk di Block Explorer",
    summary: "Klik 5 baris struk transaksi Sepolia untuk mencocokkan teori Hashing, Node, Block, dan Gas Fee.",
    interactiveBadge: "Inspektor Struk",
    notes: {
      duration: "01:38 - 01:50 (12 menit)",
      goal: "Ciptakan momen Aha dengan membedah bukti transaksi peserta di Etherscan.",
      talkingPoints: [
        "Klik baris Transaction Hash sampai Transaction Fee secara berurutan.",
      ],
    },
  },
  {
    id: 13,
    slug: "closing-solidity",
    chapter: "Penutup",
    chapterShort: "Lanjut Solidity",
    title: "Transaksi Pertamamu Resmi On-Chain",
    summary: "Ringkasan What-Why-How, setor Tx Hash ke grup UBIC, dan teaser ngoding KasKelas.sol di Remix IDE.",
    notes: {
      duration: "01:50 - 02:00 (10 menit)",
      goal: "Kunci checkpoint Proof of Build dan sambungkan ke Tahap Solidity.",
      talkingPoints: [
        "Minta peserta kirim URL Tx Hash ke grup WA UBIC.",
        "Intip potongan kode KasKelas.sol di Remix IDE.",
      ],
    },
  },
];
