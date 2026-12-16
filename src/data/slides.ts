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
    title: "Pondasi Blockchain",
    summary: "Bongkar cara kerja mesinnya, buat dompet testnet, dan verifikasi transaksi pertamamu.",
    notes: {
      duration: "00:00 - 00:03 (3 menit)",
      goal: "Buka Tahap Pondasi UBIC x HIMA Informatika dengan target jelas dari awal.",
      talkingPoints: [
        "Pastikan peserta tahu hari ini fokus ke cara kerja mesin blockchain dan praktek transaksi pertama.",
        "Siapkan Chrome atau Brave untuk sesi praktek di akhir.",
      ],
    },
  },
  {
    id: 2,
    slug: "trader-vs-builder",
    chapter: "Pondasi",
    chapterShort: "Sudut Pandang",
    title: "Efek Timothy Ronald: Trader vs. Builder",
    summary: "Kontras main saham GoTo dibanding software engineer yang membangun aplikasi Gojek.",
    notes: {
      duration: "00:03 - 00:08 (5 menit)",
      goal: "Luruskan ekspektasi kelas: 100% engineering, bukan kelas sinyal trading.",
      talkingPoints: [
        "Pancing ruangan dengan pertanyaan McLaren dan grafik lilin.",
        "Tekankan posisi anak Informatika sebagai builder aplikasi.",
      ],
    },
  },
  {
    id: 3,
    slug: "jalan-tol",
    chapter: "Pondasi",
    chapterShort: "Infrastruktur",
    title: "Blockchain vs. Cryptocurrency",
    summary: "Analogi jalan tol 24/7 dan kasus nyata kampus: Kas Kelas, Voting BEM, Ijazah UNU.",
    interactiveBadge: "Kasus Kampus",
    notes: {
      duration: "00:08 - 00:14 (6 menit)",
      goal: "Pisahkan infrastruktur blockchain dari koin kripto lewat contoh kas kelas dan voting BEM.",
      talkingPoints: [
        "Blockchain = jalan tol 24/7 tanpa satu pemilik.",
        "Crypto = kendaraan dan ongkos jaringan penjaga jalan tol.",
        "Klik 3 chip kasus kampus di bawah diagram untuk ganti muatan truk.",
      ],
    },
  },
  {
    id: 4,
    slug: "kapan-pakai",
    chapter: "Pondasi",
    chapterShort: "Aturan Emas",
    title: "Kapan Pakai, Kapan Jangan",
    summary: "Perbandingan langsung Database Biasa vs. Blockchain dan Aturan Emas Engineer.",
    notes: {
      duration: "00:14 - 00:19 (5 menit)",
      goal: "Bangun sikap kritis engineer agar tidak memaksakan blockchain di semua proyek.",
      talkingPoints: [
        "MySQL atau Supabase selalu lebih cepat dan murah untuk aplikasi internal satu instansi.",
        "Pakai blockchain hanya saat bukti permanen lintas pihak benar-benar dibutuhkan.",
      ],
    },
  },
  {
    id: 5,
    slug: "bitcoin-ke-ethereum",
    chapter: "Pondasi",
    chapterShort: "Evolusi",
    title: "Dari Kalkulator ke Smartphone",
    summary: "Lompatan dari kirim nilai Bitcoin (Satoshi) ke Smart Contract Ethereum (Vitalik).",
    notes: {
      duration: "00:19 - 00:24 (5 menit)",
      goal: "Sambungkan buku kas digital Bitcoin ke kemampuan ngoding Smart Contract di Ethereum.",
      talkingPoints: [
        "Bitcoin ibarat kalkulator super aman khusus kirim nilai.",
        "Ethereum meng-upgrade konsep itu jadi smartphone yang bisa dipasang kode Smart Contract.",
      ],
    },
  },
  {
    id: 6,
    slug: "cek-fakta",
    chapter: "Pondasi",
    chapterShort: "Cek Fakta",
    title: "Cek Fakta: Hukum & Batas Nyata",
    summary: "Kenetralan teknologi, pandangan MUI 2021, aturan OJK/BI, dan Blockchain Trilemma.",
    interactiveBadge: "Trilemma",
    notes: {
      duration: "00:24 - 00:31 (7 menit)",
      goal: "Jawab objektif pertanyaan hukum, etika, dan alasan teknis kenapa blockchain tidak sempurna.",
      talkingPoints: [
        "Teknologinya netral; aturan MUI dan BI melarang sebagai alat bayar dan judi/spekulasi.",
        "OJK mengawasi sebagai aset keuangan digital.",
        "Klik 3 pilihan Trilemma untuk tunjukkan kompromi Desentralisasi, Keamanan, dan Kecepatan.",
      ],
    },
  },
  {
    id: 7,
    slug: "live-hashing",
    chapter: "Mesin Blockchain",
    chapterShort: "Kunci 01",
    title: "Hashing: Sidik Jari Digital",
    summary: "Live SHA-256 Playground dengan data Kas Kelas dan pembuktian Avalanche Effect.",
    interactiveBadge: "Live SHA-256",
    notes: {
      duration: "00:31 - 00:40 (9 menit)",
      goal: "Buktikan langsung efek satu spasi pada SHA-256 dan kaitkan dengan Git, HTTPS, serta SSH.",
      talkingPoints: [
        "Klik preset +1 Spasi Saja dan Edit Jadi 50jt lalu reset kembali.",
        "Tekankan mesin hash yang sama menjaga commit Git dan keamanan HTTPS.",
      ],
    },
  },
  {
    id: 8,
    slug: "rantai-blok-demo",
    chapter: "Mesin Blockchain",
    chapterShort: "Kunci 02",
    title: "Rantai Blok & Efek Domino",
    summary: "Simulasi edit dan mine ulang Block #2 plus live demo Anders Brownworth.",
    interactiveBadge: "Simulasi Rantai",
    notes: {
      duration: "00:40 - 00:58 (18 menit)",
      goal: "Tunjukkan Prev Hash mengunci masa lalu, lalu lanjut buka Anders Brownworth mulai tab Block.",
      talkingPoints: [
        "Klik 1. Edit Block #2, lalu klik 2. Mine Ulang Block #2 untuk tunjukkan Block #3 tetap merah.",
        "Buka Simulator Live mulai dari Block -> Blockchain -> Distributed.",
      ],
    },
  },
  {
    id: 9,
    slug: "konsensus-dan-gas",
    chapter: "Mesin Blockchain",
    chapterShort: "Kunci 03",
    title: "Siapa yang Boleh Mencatat Blok?",
    summary: "Peran 50 buku kas Node, beda Proof of Work vs. Proof of Stake, dan Gas Fee anti-spam.",
    notes: {
      duration: "00:58 - 01:08 (10 menit)",
      goal: "Tuntaskan pemahaman Node, PoW, PoS, Slashing, dan Gas Fee dalam satu tarikan napas.",
      talkingPoints: [
        "Node = 50 mahasiswa pegang buku kas identik.",
        "PoW pakai listrik (Bitcoin), PoS pakai aset jaminan Staking dan Slashing (Ethereum).",
        "Gas Fee = ongkos komputasi validator sekaligus rem anti-spam.",
      ],
    },
  },
  {
    id: 10,
    slug: "web3-wallet",
    chapter: "Praktek",
    chapterShort: "Wallet",
    title: "Web3 Wallet: Gantungan Kunci, Bukan GoPay",
    summary: "Cara kerja kunci akses dompet Web3 plus pengenalan Testnet dan Faucet sebelum praktek.",
    notes: {
      duration: "01:08 - 01:14 (6 menit)",
      goal: "Luruskan mitos bahwa aset disimpan di HP/browser, lalu kenalkan Testnet dan Faucet.",
      talkingPoints: [
        "MetaMask atau Rabby hanya memegang kunci akses, aset tetap berada di blockchain.",
        "Testnet = jaringan latihan gratis; Faucet = keran ETH mainan.",
      ],
    },
  },
  {
    id: 11,
    slug: "keamanan-wallet",
    chapter: "Praktek",
    chapterShort: "Keamanan",
    title: 'Tidak Ada Tombol "Lupa Password"',
    summary: "Batas tegas Public Address (0x...) vs. Seed Phrase 12 kata rahasia sebelum instalasi.",
    notes: {
      duration: "01:14 - 01:20 (6 menit)",
      goal: "Pastikan peserta sadar penuh risiko Seed Phrase tepat sebelum install MetaMask.",
      talkingPoints: [
        "Public Address = nomor rekening, aman dibagi ke grup.",
        "Seed Phrase 12 kata = PIN ATM + KTP, haram di-screenshot atau dikirim ke siapa pun.",
      ],
    },
  },
  {
    id: 12,
    slug: "praktek-testnet",
    chapter: "Praktek",
    chapterShort: "Hands-On",
    title: "Misi: Kirim 0.001 ETH di Testnet",
    summary: "Empat langkah install wallet, pindah Sepolia, ambil saldo uji, dan kirim ke teman.",
    notes: {
      duration: "01:20 - 01:42 (22 menit)",
      goal: "Bimbing seluruh peserta berhasil mengirim transaksi testnet pertama.",
      talkingPoints: [
        "Jika faucet antre atau error, minta peserta drop alamat 0x di grup WA UBIC untuk dikirim mentor.",
        "Minta peserta simpan link transaksi untuk dibedah di slide berikutnya.",
      ],
    },
  },
  {
    id: 13,
    slug: "block-explorer",
    chapter: "Praktek",
    chapterShort: "Bukti Nyata",
    title: "Bedah Struk di Block Explorer",
    summary: "Hubungkan tiap baris struk transaksi Sepolia kembali ke Hashing, Node, Block, dan Gas Fee.",
    interactiveBadge: "Inspektor Struk",
    notes: {
      duration: "01:42 - 01:52 (10 menit)",
      goal: "Ciptakan momen Aha dengan mencocokkan struk transaksi peserta ke semua teori mesin tadi.",
      talkingPoints: [
        "Klik 5 baris struk dari Transaction Hash sampai Transaction Fee.",
        "Cocokkan langsung dengan link Etherscan milik salah satu peserta.",
      ],
    },
  },
  {
    id: 14,
    slug: "penutup-solidity",
    chapter: "Penutup",
    chapterShort: "Lanjut Solidity",
    title: "Transaksi Pertamamu Resmi On-Chain",
    summary: "Kumpulkan checkpoint Tx Hash ke grup UBIC dan intip Smart Contract KasKelas.sol di Remix IDE.",
    notes: {
      duration: "01:52 - 02:00 (8 menit)",
      goal: "Kunci checkpoint Proof of Build dan sambungkan antusiasme ke Tahap Solidity.",
      talkingPoints: [
        "Minta peserta setor URL Tx Hash ke grup WA UBIC.",
        "Tunjukkan potongan kode KasKelas.sol bahwa Solidity semirip algoritma dasar di browser Remix IDE.",
      ],
    },
  },
];
