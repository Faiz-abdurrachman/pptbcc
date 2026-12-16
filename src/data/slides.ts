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
    summary: "Peta belajar Mitos -> WHAT -> WHY -> HOW untuk tahap pondasi UBIC x HIMA Informatika.",
    notes: {
      duration: "00:00 - 00:03 (3 menit)",
      goal: "Buka kelas dengan santai dan tunjukkan peta singkat sesi hari ini.",
      talkingPoints: ["Hari ini kita belajar pelan-pelan, satu ide per layar, sampai kirim transaksi sendiri."],
    },
  },
  {
    id: 2,
    slug: "trader-vs-builder",
    chapter: "Mitos",
    chapterShort: "Mitos",
    title: "Efek Timothy Ronald: Trader vs. Builder",
    summary: "Kontras main saham GoTo dibanding software engineer yang membangun aplikasi Gojek.",
    notes: {
      duration: "00:03 - 00:07 (4 menit)",
      goal: "Luruskan ekspektasi kelas: fokus membangun sistem, bukan trading koin.",
      talkingPoints: ["Kita di sini jadi engineer Gojek-nya, bukan main grafik saham GoTo."],
    },
  },
  {
    id: 3,
    slug: "web1-web2",
    chapter: "01 WHAT",
    chapterShort: "Web1 & Web2",
    title: "Web1 & Web2: Internet Hari Ini",
    summary: "Dari koran digital statis (Read-Only) ke era platform terpusat IG, TikTok, dan Shopee.",
    notes: {
      duration: "00:07 - 00:11 (4 menit)",
      goal: "Tunjukkan bagaimana internet yang kita pakai setiap hari menyimpan semua data di server perusahaan.",
      talkingPoints: ["Web1 cuma baca; Web2 bisa tulis tapi akun menumpang di server perusahaan."],
    },
  },
  {
    id: 4,
    slug: "web3-own",
    chapter: "01 WHAT",
    chapterShort: "Web3",
    title: "Web3: Baca, Tulis, dan Punya Sendiri",
    summary: "Konsep Read-Write-Own dengan login Connect Wallet langsung ke jaringan terbuka.",
    notes: {
      duration: "00:11 - 00:15 (4 menit)",
      goal: "Bikin peserta langsung nangkep inti Web3 dalam 1 visual bersih.",
      talkingPoints: ["Satu dompet untuk banyak aplikasi, tanpa akun dikuasai satu perusahaan."],
    },
  },
  {
    id: 5,
    slug: "blockchain-jalan-tol",
    chapter: "01 WHAT",
    chapterShort: "Jalan Tol",
    title: "Bedanya Blockchain dan Crypto",
    summary: "Analogi jalan tol: Blockchain adalah jalannya (24/7), Crypto adalah saldo e-Toll untuk bayar lewat.",
    interactiveBadge: "Analogi Jalan Tol",
    notes: {
      duration: "00:15 - 00:20 (5 menit)",
      goal: "Pisahkan infrastruktur blockchain dari aset kripto tanpa ambigu lewat analogi jalan tol dan kartu e-Toll.",
      talkingPoints: [
        "Blockchain = jalan tolnya (terbuka 24/7). Crypto = saldo e-Toll buat bayar akses masuk gerbang.",
        "Yang lewat di atas jalannya tidak cuma Kirim Uang, klik Kas Kelas, Voting BEM, dan Ijazah UNU.",
      ],
    },
  },
  {
    id: 6,
    slug: "bitcoin-ethereum",
    chapter: "01 WHAT",
    chapterShort: "Bitcoin -> ETH",
    title: "Dari Kalkulator ke Smartphone",
    summary: "Evolusi Bitcoin 2008 (Satoshi) menjadi Ethereum 2015 (Vitalik) dengan Smart Contract.",
    notes: {
      duration: "00:20 - 00:24 (4 menit)",
      goal: "Jembatani konsep kirim nilai ke kemampuan menjalankan kode otomatis.",
      talkingPoints: ["Bitcoin = kalkulator; Ethereum = smartphone berisi Smart Contract."],
    },
  },
  {
    id: 7,
    slug: "anatomi-dapp",
    chapter: "01 WHAT",
    chapterShort: "Anatomi dApp",
    title: "Anatomi Aplikasi Web3 (dApp)",
    summary: "Tiga lapis aplikasi Web3: Frontend Web (React/Next.js) -> Web3 Wallet -> Smart Contract.",
    notes: {
      duration: "00:24 - 00:29 (5 menit)",
      goal: "Tunjukkan ke anak IT bahwa tampilan Web3 tetap memakai HTML/React/Next.js biasa.",
      talkingPoints: ["Hari ini kita praktek lapis Wallet; pertemuan berikutnya masuk lapis Solidity."],
    },
  },
  {
    id: 8,
    slug: "masalah-kepercayaan",
    chapter: "02 WHY",
    chapterShort: "Masalah 1 Admin",
    title: "Saat 1 Admin Pegang Semua Data",
    summary: "Simulasi Normal vs. Admin Curang pada buku kas tunggal hingga Krisis Bank 2008.",
    interactiveBadge: "Simulasi Admin",
    notes: {
      duration: "00:29 - 00:34 (5 menit)",
      goal: "Bikin peserta merasakan alasan utama kenapa Web3 diciptakan.",
      talkingPoints: ["Klik Admin Curang untuk lihat betapa pasrahnya 4 teman tanpa bukti pembanding."],
    },
  },
  {
    id: 9,
    slug: "database-vs-web3",
    chapter: "02 WHY",
    chapterShort: "Aturan Emas",
    title: "Kapan Pakai, Kapan Jangan",
    summary: "Perbandingan langsung Database Biasa (MySQL) vs. Web3 dan Aturan Emas Engineer.",
    notes: {
      duration: "00:34 - 00:39 (5 menit)",
      goal: "Tanamkan pola pikir kritis agar tidak memaksakan blockchain di semua aplikasi.",
      talkingPoints: ["Kalau cukup pakai MySQL atau Excel, jangan pakai blockchain."],
    },
  },
  {
    id: 10,
    slug: "hukum-etika",
    chapter: "02 WHY",
    chapterShort: "Hukum & Etika",
    title: "Netral, Etika MUI & Hukum RI",
    summary: "Kenetralan teknologi, pandangan MUI 2021 (sil'ah & ikhtilaf), serta aturan OJK dan BI.",
    notes: {
      duration: "00:39 - 00:44 (5 menit)",
      goal: "Jawab objektif soal etika agama dan legalitas negara di Indonesia.",
      talkingPoints: ["Teknologinya netral; OJK legal aset digital, BI hanya Rupiah untuk bayar."],
    },
  },
  {
    id: 11,
    slug: "untung-informatika",
    chapter: "02 WHY",
    chapterShort: "Buat Anak IT",
    title: "Apa Untungnya Belajar Ini?",
    summary: "Tiga bekal permanen: mesin keamanan internet (Git/HTTPS/SSH), disiplin ngoding aman, dan peluang global.",
    notes: {
      duration: "00:44 - 00:48 (4 menit)",
      goal: "Tunjukkan nilai tambah nyata untuk mahasiswa Informatika walau nanti kerja di luar Web3.",
      talkingPoints: ["Ilmu Hash dan kunci privat dipakai setiap hari di Git, HTTPS, dan SSH."],
    },
  },
  {
    id: 12,
    slug: "how-node",
    chapter: "03 HOW",
    chapterShort: "1. Node",
    title: "Node: 50 Buku Kas Identik",
    summary: "Simulasi 5 salinan buku kas: satu buku diedit diam-diam langsung ditolak 4 buku lainnya.",
    interactiveBadge: "Simulasi Node",
    notes: {
      duration: "00:48 - 00:53 (5 menit)",
      goal: "Jelaskan konsep Node dan desentralisasi lewat 1 visual interaktif bersih.",
      talkingPoints: ["Klik 1 Orang Edit Diam-Diam untuk lihat buku Raka ditolak 4 vs 1."],
    },
  },
  {
    id: 13,
    slug: "how-hashing",
    chapter: "03 HOW",
    chapterShort: "2. Hashing",
    title: "Hashing: Sidik Jari Digital",
    summary: "Live SHA-256 Playground: buktikan 1 spasi mengubah seluruh 64 karakter sidik jari.",
    interactiveBadge: "Live SHA-256",
    notes: {
      duration: "00:53 - 01:00 (7 menit)",
      goal: "Tunjukkan efek Avalanche SHA-256 secara real-time di depan kelas.",
      talkingPoints: ["Klik +1 Spasi Saja dan Edit Jadi 50jt lalu reset kembali."],
    },
  },
  {
    id: 14,
    slug: "how-blockchain",
    chapter: "03 HOW",
    chapterShort: "3. Rantai Blok",
    title: "Rantai Blok & Efek Domino",
    summary: "Simulasi Edit & Mine Ulang Block #2 (Prev Hash) plus jembatan live Anders Brownworth.",
    interactiveBadge: "Simulasi Rantai",
    notes: {
      duration: "01:00 - 01:14 (14 menit)",
      goal: "Buktikan Prev Hash mengunci masa lalu, lalu lanjut live demo di Anders Brownworth.",
      talkingPoints: ["Klik 1. Edit Block #2 -> 2. Mine Ulang Block #2: Block #3 tetap merah."],
    },
  },
  {
    id: 15,
    slug: "how-consensus",
    chapter: "03 HOW",
    chapterShort: "4. Konsensus",
    title: "Konsensus: PoW vs. PoS",
    summary: "Beda mekanisme keamanan Bitcoin (listrik & hardware) vs. Ethereum (Staking & Slashing).",
    notes: {
      duration: "01:14 - 01:19 (5 menit)",
      goal: "Jelaskan cara adil memilih pencatat blok tanpa satu bos.",
      talkingPoints: ["PoW adu hitung boros listrik; PoS setor jaminan dan 99% lebih hemat energi."],
    },
  },
  {
    id: 16,
    slug: "how-gas-fee",
    chapter: "03 HOW",
    chapterShort: "5. Gas Fee",
    title: "Gas Fee: Tarif Ojol & Rem Anti-Spam",
    summary: "Analogi tarif ojol jam sibuk sebagai upah validator sekaligus rem anti-spam infinite loop.",
    notes: {
      duration: "01:19 - 01:23 (4 menit)",
      goal: "Luruskan bahwa Gas Fee bukan pajak pemilik blockchain, tapi murni ongkos komputasi.",
      talkingPoints: ["Tanpa gas fee, orang iseng bisa menjalankan infinite loop sampai jaringan macet."],
    },
  },
  {
    id: 17,
    slug: "how-wallet",
    chapter: "03 HOW",
    chapterShort: "Web3 Wallet",
    title: "Web3 Wallet: Gantungan Kunci, Bukan GoPay",
    summary: "Aset tetap tersimpan di blockchain; Wallet hanya menyimpan kunci akses dan tanda tangan.",
    notes: {
      duration: "01:23 - 01:27 (4 menit)",
      goal: "Bongkar mitos bahwa koin disimpan di dalam aplikasi HP atau browser.",
      talkingPoints: ["Laptop rusak pun aset tetap aman selama kamu pegang 12 kata kuncinya."],
    },
  },
  {
    id: 18,
    slug: "how-security",
    chapter: "03 HOW",
    chapterShort: "Keamanan",
    title: 'Tidak Ada Tombol "Lupa Password"',
    summary: "Kontras tegas Public Address (0x...) yang aman dibagi vs. Seed Phrase 12 kata rahasia.",
    notes: {
      duration: "01:27 - 01:31 (4 menit)",
      goal: "Pastikan peserta paham aturan keamanan sebelum klik install MetaMask.",
      talkingPoints: ["Seed Phrase haram di-screenshot dan haram dikirim ke siapa pun termasuk mentor."],
    },
  },
  {
    id: 19,
    slug: "how-testnet-faucet",
    chapter: "03 HOW",
    chapterShort: "Testnet & Faucet",
    title: "Testnet & Faucet: 100% Gratis",
    summary: "Pengenalan jaringan latihan Sepolia dan keran ETH mainan gratis sebelum mulai praktek.",
    notes: {
      duration: "01:31 - 01:34 (3 menit)",
      goal: "Tenangkan peserta bahwa seluruh praktek hari ini nol rupiah.",
      talkingPoints: ["Testnet = training ground; Faucet = keran saldo uji gratis."],
    },
  },
  {
    id: 20,
    slug: "how-praktek",
    chapter: "03 HOW",
    chapterShort: "Praktek",
    title: "Misi: Kirim 0.001 ETH di Testnet",
    summary: "Empat langkah install MetaMask/Rabby, pindah Sepolia, ambil saldo gratis, dan kirim ke teman.",
    notes: {
      duration: "01:34 - 01:49 (15 menit)",
      goal: "Bimbing seluruh peserta sampai berhasil mengirim transaksi testnet pertama.",
      talkingPoints: ["Plan B: kumpulkan alamat 0x di grup WA UBIC untuk dikirim mentor."],
    },
  },
  {
    id: 21,
    slug: "how-explorer",
    chapter: "03 HOW",
    chapterShort: "Block Explorer",
    title: "Bedah Struk di Block Explorer",
    summary: "Klik 5 baris struk sepolia.etherscan.io untuk melihat semua konsep tadi bekerja nyata.",
    interactiveBadge: "Inspektor Struk",
    notes: {
      duration: "01:49 - 01:55 (6 menit)",
      goal: "Ciptakan momen Aha dengan mencocokkan struk transaksi peserta ke teori tadi.",
      talkingPoints: ["Klik baris Transaction Hash sampai Transaction Fee secara berurutan."],
    },
  },
  {
    id: 22,
    slug: "closing",
    chapter: "Penutup",
    chapterShort: "Lanjut Solidity",
    title: "Transaksi Pertamamu Resmi On-Chain",
    summary: "Setor link Tx Hash ke grup WA UBIC dan intip kode Smart Contract KasKelas.sol di Remix IDE.",
    notes: {
      duration: "01:55 - 02:00 (5 menit)",
      goal: "Kunci checkpoint Proof of Build dan sambungkan antusiasme ke Tahap Solidity.",
      talkingPoints: ["Minta peserta setor URL Tx Hash dan tunjukkan potongan kode KasKelas.sol."],
    },
  },
];
