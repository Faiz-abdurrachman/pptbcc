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
    chapter: "Fase 1: Why",
    chapterShort: "Pembukaan",
    title: "Pondasi Blockchain",
    summary: "Bongkar cara kerja mesinnya dari nol, buat dompet testnet, dan verifikasi transaksi pertamamu.",
    notes: {
      duration: "00:00 - 00:03 (3 menit)",
      goal: "Buka Tahap Pondasi dengan target konkret dan suasana santai.",
      talkingPoints: [
        "Hari ini kita merakit sendiri cara kerja blockchain dari nol tanpa hafalan istilah ribet.",
      ],
    },
  },
  {
    id: 2,
    slug: "trader-vs-builder",
    chapter: "Fase 1: Why",
    chapterShort: "Sudut Pandang",
    title: "Efek Timothy Ronald: Trader vs. Builder",
    summary: "Kontras main saham GoTo dibanding software engineer yang membangun aplikasi Gojek.",
    notes: {
      duration: "00:03 - 00:08 (5 menit)",
      goal: "Luruskan ekspektasi kelas ke sisi engineering, bukan trading koin.",
      talkingPoints: [
        "Buang dulu bayangan McLaren dan grafik lilin.",
        "Di sini kita belajar membangun sistem dan aplikasinya.",
      ],
    },
  },
  {
    id: 3,
    slug: "masalah-buku-kas",
    chapter: "Fase 1: Why",
    chapterShort: "Teka-Teki",
    title: "Teka-Teki Buku Kas Tongkrongan",
    summary: "Akar masalah kepercayaan saat 1 admin pegang satu-satunya buku kas, voting BEM, hingga Krisis 2008.",
    interactiveBadge: "Simulasi Curang",
    notes: {
      duration: "00:08 - 00:15 (7 menit)",
      goal: "Bikin peserta merasakan masalah 1 admin tunggal sebelum mendengar istilah blockchain.",
      talkingPoints: [
        "Klik Bendahara Curang untuk lihat betapa pasrahnya 4 teman lain saat cuma 1 orang pegang buku.",
        "Tutup dengan pertanyaan tantangan: gimana nyatet kas bareng tanpa 1 bos?",
      ],
    },
  },
  {
    id: 4,
    slug: "rakit-node",
    chapter: "Fase 2: Rakit Mesin",
    chapterShort: "Rakit 01: Node",
    title: "Semua Orang Pegang Buku yang Sama",
    summary: "Ide pertama: 50 orang pegang buku identik. Satu buku diedit, mayoritas menolak (Node & Desentralisasi).",
    interactiveBadge: "Simulasi 5 Buku",
    notes: {
      duration: "00:15 - 00:22 (7 menit)",
      goal: "Buat peserta menemukan sendiri konsep Node dan Desentralisasi.",
      talkingPoints: [
        "Klik 1 Orang Edit Diam-Diam dan lihat buku Raka langsung ditolak 4 buku lain.",
        "Lempar celah baru: kalau isinya 10.000 baris, capek cek satu-satu!",
      ],
    },
  },
  {
    id: 5,
    slug: "rakit-hashing",
    chapter: "Fase 2: Rakit Mesin",
    chapterShort: "Rakit 02: Hash",
    title: "Cek 10.000 Baris dalam 1 Detik",
    summary: "Live SHA-256 Playground: sidik jari digital 64 karakter yang langsung berubah saat 1 spasi ditambah.",
    interactiveBadge: "Live SHA-256",
    notes: {
      duration: "00:22 - 00:31 (9 menit)",
      goal: "Buktikan sifat satu arah dan Avalanche Effect sebelum menyebut nama Hashing.",
      talkingPoints: [
        "Klik +1 Spasi Saja dan Edit Jadi 50jt lalu reset kembali.",
        "Kaitkan ke kehidupan anak IT: mesin yang sama dipakai Git, HTTPS, dan SSH.",
      ],
    },
  },
  {
    id: 6,
    slug: "rakit-blockchain",
    chapter: "Fase 2: Rakit Mesin",
    chapterShort: "Rakit 03: Chain",
    title: "Lem Halaman Lama Biar Tak Bisa Diedit",
    summary: "Simulasi Edit & Mine Ulang Block #2 (Prev Hash) plus live demo Anders Brownworth.",
    interactiveBadge: "Simulasi Rantai",
    notes: {
      duration: "00:31 - 00:50 (19 menit)",
      goal: "Ajak peserta menemukan konsep Block + Chain (Blockchain) lalu buktikan di Anders Brownworth.",
      talkingPoints: [
        "Klik 1. Edit Block #2 lalu 2. Mine Ulang Block #2: Block #3 tetap merah!",
        "Lanjut buka Simulator Live mulai tab Block -> Blockchain -> Distributed.",
      ],
    },
  },
  {
    id: 7,
    slug: "rakit-konsensus-gas",
    chapter: "Fase 2: Rakit Mesin",
    chapterShort: "Rakit 04: Aturan",
    title: "Siapa Boleh Nulis Halaman Baru?",
    summary: "Konsensus Proof of Work (Bitcoin) vs. Proof of Stake (Ethereum) dan Gas Fee sebagai rem anti-spam.",
    notes: {
      duration: "00:50 - 01:00 (10 menit)",
      goal: "Tuntaskan aturan main pencatatan blok (PoW vs PoS) dan alasan adanya Gas Fee.",
      talkingPoints: [
        "PoW adu listrik/hardware; PoS pakai jaminan Staking dan hukuman Slashing.",
        "Gas Fee = ongkos catat anti-spam supaya jaringan tidak macet oleh infinite loop.",
      ],
    },
  },
  {
    id: 8,
    slug: "sejarah-dan-jalan-tol",
    chapter: "Fase 3: Peta Besar",
    chapterShort: "Sejarah & Tol",
    title: "Sejarah Singkat & Analogi Jalan Tol",
    summary: "Lompatan 2008 Bitcoin (Kalkulator) ke 2015 Ethereum (Smartphone) dan beda Blockchain vs. Crypto.",
    interactiveBadge: "Kasus Kampus",
    notes: {
      duration: "01:00 - 01:08 (8 menit)",
      goal: "Sekarang mesinnya sudah paham, sambungkan ke sejarah Satoshi/Vitalik dan analogi Jalan Tol.",
      talkingPoints: [
        "Bitcoin = kalkulator kirim nilai; Ethereum = smartphone berisi Smart Contract.",
        "Klik 3 muatan truk (Kas Kelas, Voting BEM, Ijazah UNU).",
      ],
    },
  },
  {
    id: 9,
    slug: "kapan-pakai-trilemma",
    chapter: "Fase 3: Peta Besar",
    chapterShort: "Aturan Emas",
    title: "Kapan Pakai, Kapan Jangan",
    summary: "Database Biasa vs. Blockchain, Aturan Emas Engineer, dan alasan teknis lewat Blockchain Trilemma.",
    interactiveBadge: "Trilemma",
    notes: {
      duration: "01:08 - 01:15 (7 menit)",
      goal: "Jawab jujur kenapa tidak semua proyek harus memakai blockchain.",
      talkingPoints: [
        "Klik 3 skenario Trilemma untuk melihat kenapa blockchain lebih lambat dari MySQL.",
        "Tekankan Aturan Emas: cukup pakai MySQL jika tidak ada drama kepercayaan.",
      ],
    },
  },
  {
    id: 10,
    slug: "hukum-etika-legalitas",
    chapter: "Fase 3: Peta Besar",
    chapterShort: "Cek Fakta",
    title: "Cek Fakta: Netral, Etika & Legalitas RI",
    summary: "Kenetralan teknologi, pandangan MUI 2021 (syarat sil'ah & ikhtilaf), serta aturan OJK dan Bank Indonesia.",
    notes: {
      duration: "01:15 - 01:20 (5 menit)",
      goal: "Jawab objektif soal hukum agama dan regulasi negara di Indonesia.",
      talkingPoints: [
        "Teknologinya netral; MUI 2021 melarang judi/riba/mata uang dan memberi syarat sil'ah.",
        "OJK mengawasi sebagai aset digital; BI melarang sebagai alat bayar harian.",
      ],
    },
  },
  {
    id: 11,
    slug: "web3-wallet",
    chapter: "Fase 4: Praktek",
    chapterShort: "Wallet",
    title: "Web3 Wallet: Gantungan Kunci, Bukan GoPay",
    summary: "Tambalan terakhir tanda tangan digital lewat Wallet plus pengenalan Testnet dan Faucet.",
    notes: {
      duration: "01:20 - 01:25 (5 menit)",
      goal: "Luruskan mitos bahwa aset disimpan di aplikasi HP, lalu kenalkan Testnet dan Faucet.",
      talkingPoints: [
        "Wallet cuma simpan kunci dan alat tanda tangan; aset tetap ada di blockchain.",
        "Testnet = jaringan latihan gratis; Faucet = keran ETH mainan.",
      ],
    },
  },
  {
    id: 12,
    slug: "keamanan-wallet",
    chapter: "Fase 4: Praktek",
    chapterShort: "Keamanan",
    title: 'Tidak Ada Tombol "Lupa Password"',
    summary: "Batas tegas Public Address (0x...) vs. Seed Phrase 12 kata rahasia sebelum instalasi.",
    notes: {
      duration: "01:25 - 01:30 (5 menit)",
      goal: "Pastikan peserta hafal aturan keamanan Seed Phrase tepat sebelum install MetaMask.",
      talkingPoints: [
        "Public Address = nomor rekening, aman dibagi ke grup.",
        "Seed Phrase 12 kata = PIN ATM + KTP, haram di-screenshot atau dikirim ke siapa pun.",
      ],
    },
  },
  {
    id: 13,
    slug: "praktek-testnet",
    chapter: "Fase 4: Praktek",
    chapterShort: "Hands-On",
    title: "Misi: Kirim 0.001 ETH di Testnet",
    summary: "Empat langkah install wallet, pindah Sepolia, ambil saldo uji, dan kirim ke teman sebangku.",
    notes: {
      duration: "01:30 - 01:46 (16 menit)",
      goal: "Bimbing peserta sampai sukses mengirim transaksi testnet pertama.",
      talkingPoints: [
        "Plan B: kalau faucet error, kumpulkan 0x di grup WA UBIC dan mentor kirim 0.005 ETH.",
      ],
    },
  },
  {
    id: 14,
    slug: "block-explorer",
    chapter: "Fase 4: Praktek",
    chapterShort: "Momen Aha!",
    title: "Bedah Struk di Block Explorer",
    summary: "Hubungkan tiap baris struk Sepolia kembali ke Node, Hashing, Block, Public Address, dan Gas Fee.",
    interactiveBadge: "Inspektor Struk",
    notes: {
      duration: "01:46 - 01:54 (8 menit)",
      goal: "Tunjukkan semua bagian yang dirakit di Fase 2 bekerja nyata di struk transaksi mereka.",
      talkingPoints: [
        "Klik 5 kolom struk dari Transaction Hash sampai Transaction Fee.",
      ],
    },
  },
  {
    id: 15,
    slug: "penutup-solidity",
    chapter: "What If?",
    chapterShort: "Lanjut Solidity",
    title: "Transaksi Pertamamu Resmi On-Chain",
    summary: "Kumpulkan checkpoint Tx Hash ke grup WA UBIC dan lanjut ngoding KasKelas.sol di Remix IDE.",
    notes: {
      duration: "01:54 - 02:00 (6 menit)",
      goal: "Kunci Proof of Build dan sambungkan antusiasme ke Tahap Solidity.",
      talkingPoints: [
        "Minta peserta kirim URL Tx Hash ke grup WA UBIC.",
        "Tunjukkan potongan kode KasKelas.sol yang cuma butuh variabel dan fungsi dasar.",
      ],
    },
  },
];
