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
    summary: "Peta belajar Mitos -> WHAT -> WHY -> HOW yang diselingi 3 praktek langsung di browser.",
    notes: {
      duration: "00:00 - 00:03 (3 menit)",
      goal: "Buka kelas dengan santai dan tunjukkan bahwa sesi ini bukan cuma teori, ada 3 praktek langsung sambil jalan.",
      talkingPoints: ["Setiap selesai 1 bab, kalian langsung pegang browser/HP untuk membuktikan sendiri konsepnya."],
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
      duration: "00:07 - 00:10 (3 menit)",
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
      duration: "00:10 - 00:13 (3 menit)",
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
      duration: "00:13 - 00:18 (5 menit)",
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
      duration: "00:18 - 00:21 (3 menit)",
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
      duration: "00:21 - 00:25 (4 menit)",
      goal: "Tunjukkan ke anak IT bahwa tampilan Web3 tetap memakai HTML/React/Next.js biasa.",
      talkingPoints: ["Hari ini kita kenalan dengan lapis Wallet; pertemuan berikutnya masuk lapis Solidity."],
    },
  },
  {
    id: 8,
    slug: "praktek-01-intip-web3",
    chapter: "Praktek 01",
    chapterShort: "Praktek 01",
    title: "Intip Aplikasi Web3 Asli di Browser",
    summary: "Praktek 5 menit membuka snapshot.org dan sepolia.etherscan.io langsung tanpa daftar akun.",
    interactiveBadge: "Praktek 01",
    notes: {
      duration: "00:25 - 00:30 (5 menit)",
      goal: "Bikin peserta melihat wujud asli aplikasi Web3 dan buku kas publik sebelum masuk materi WHY.",
      talkingPoints: [
        "Minta peserta buka snapshot.org dan sepolia.etherscan.io di HP atau laptop sekarang.",
        "Centang 3 temuan di layar bersama-sama: tanpa login email, data publik terbuka, tombol Connect Wallet.",
      ],
    },
  },
  {
    id: 9,
    slug: "masalah-kepercayaan",
    chapter: "02 WHY",
    chapterShort: "Masalah 1 Admin",
    title: "Saat 1 Admin Pegang Semua Data",
    summary: "Simulasi Normal vs. Admin Curang pada buku kas tunggal hingga Krisis Bank 2008.",
    interactiveBadge: "Simulasi Admin",
    notes: {
      duration: "00:30 - 00:35 (5 menit)",
      goal: "Bikin peserta merasakan alasan utama kenapa Web3 diciptakan.",
      talkingPoints: ["Klik Admin Curang untuk lihat betapa pasrahnya 4 teman tanpa bukti pembanding."],
    },
  },
  {
    id: 10,
    slug: "database-vs-web3",
    chapter: "02 WHY",
    chapterShort: "Aturan Emas",
    title: "Kapan Pakai, Kapan Jangan",
    summary: "Perbandingan langsung Database Biasa (MySQL) vs. Web3 dan Aturan Emas Engineer.",
    notes: {
      duration: "00:35 - 00:39 (4 menit)",
      goal: "Tanamkan pola pikir kritis agar tidak memaksakan blockchain di semua aplikasi.",
      talkingPoints: ["Kalau cukup pakai MySQL atau Excel, jangan pakai blockchain."],
    },
  },
  {
    id: 11,
    slug: "hukum-etika",
    chapter: "02 WHY",
    chapterShort: "Hukum & Etika",
    title: "Netral, Etika MUI & Hukum RI",
    summary: "Kenetralan teknologi, pandangan MUI 2021 (sil'ah & ikhtilaf), serta aturan OJK dan BI.",
    notes: {
      duration: "00:39 - 00:43 (4 menit)",
      goal: "Jawab objektif soal etika agama dan legalitas negara di Indonesia.",
      talkingPoints: ["Teknologinya netral; OJK legal aset digital, BI hanya Rupiah untuk bayar."],
    },
  },
  {
    id: 12,
    slug: "untung-informatika",
    chapter: "02 WHY",
    chapterShort: "Buat Anak IT",
    title: "Apa Untungnya Belajar Ini?",
    summary: "Tiga bekal permanen: mesin keamanan internet (Git/HTTPS/SSH), disiplin ngoding aman, dan peluang global.",
    notes: {
      duration: "00:43 - 00:46 (3 menit)",
      goal: "Tunjukkan nilai tambah nyata untuk mahasiswa Informatika walau nanti kerja di luar Web3.",
      talkingPoints: ["Ilmu Hash dan kunci privat dipakai setiap hari di Git, HTTPS, dan SSH."],
    },
  },
  {
    id: 13,
    slug: "how-node",
    chapter: "03 HOW",
    chapterShort: "1. Node",
    title: "Node: 50 Buku Kas Identik",
    summary: "Simulasi 5 salinan buku kas: satu buku diedit diam-diam langsung ditolak 4 buku lainnya.",
    interactiveBadge: "Simulasi Node",
    notes: {
      duration: "00:46 - 00:50 (4 menit)",
      goal: "Jelaskan konsep Node dan desentralisasi lewat 1 visual interaktif bersih.",
      talkingPoints: ["Klik 1 Orang Edit Diam-Diam untuk lihat buku Raka ditolak 4 vs 1."],
    },
  },
  {
    id: 14,
    slug: "how-hashing",
    chapter: "03 HOW",
    chapterShort: "2. Hashing",
    title: "Hashing: Sidik Jari Digital",
    summary: "Live SHA-256 Playground: buktikan 1 spasi mengubah seluruh 64 karakter sidik jari.",
    interactiveBadge: "Live SHA-256",
    notes: {
      duration: "00:50 - 00:56 (6 menit)",
      goal: "Tunjukkan efek Avalanche SHA-256 secara real-time di depan kelas.",
      talkingPoints: ["Klik +1 Spasi Saja dan Edit Jadi 50jt lalu reset kembali."],
    },
  },
  {
    id: 15,
    slug: "how-hex-anatomy",
    chapter: "03 HOW",
    chapterShort: "Kode 0x & Hex",
    title: "Kenapa Kodenya Acak & Panjang Banget?",
    summary: "Bedah format Hexadecimal 0x (ringkasan biner 0 & 1), alasan anti-tabrakan tanpa admin pusat, dan analogi IP vs Domain.",
    interactiveBadge: "Biner vs Hex",
    notes: {
      duration: "00:56 - 00:59 (3 menit)",
      goal: "Hilangkan rasa minder pemula saat melihat kode panjang 0x... di hash maupun wallet.",
      talkingPoints: [
        "Klik Lihat Biner Asli (0 & 1) untuk membuktikan kenapa Hexadecimal (0-9 dan a-f) dipakai.",
        "Tekankan bahwa manusia tidak pernah disuruh menghafalnya: cukup Copy, QR, atau nama ENS seperti google.com untuk IP.",
      ],
    },
  },
  {
    id: 16,
    slug: "how-blockchain",
    chapter: "03 HOW",
    chapterShort: "3. Rantai Blok",
    title: "Rantai Blok & Efek Domino",
    summary: "Mining SHA-256 asli di browser: edit Block #2, lihat Block #3 rusak, lalu klik Mine sungguhan.",
    interactiveBadge: "Live PoW Mining",
    notes: {
      duration: "00:59 - 01:05 (6 menit)",
      goal: "Buktikan Prev Hash dan Proof of Work langsung di layar dengan komputasi SHA-256 asli.",
      talkingPoints: [
        "Klik 1. Curangi Block #2 (atau ketik bebas di kotak data Block #2).",
        "Klik 2. Mine Block #2: lihat Nonce berputar mencari SHA-256 asli berawalan 000, lalu tunjukkan Block #3 tetap merah.",
      ],
    },
  },
  {
    id: 17,
    slug: "praktek-02-hacker-sehari",
    chapter: "Praktek 02",
    chapterShort: "Praktek 02",
    title: "Misi: Coba Jadi Hacker Sehari",
    summary: "Praktek 10 menit di andersbrownworth.com: Hash -> Blockchain -> Distributed Peer A/B/C.",
    interactiveBadge: "Praktek 02",
    notes: {
      duration: "01:05 - 01:14 (9 menit)",
      goal: "Biarkan peserta sendiri mencoba mencurangi rantai blok dan merasakan kalah melawan mayoritas Peer.",
      talkingPoints: [
        "Arahkan peserta membuka Tab Hash, Tab Blockchain, lalu Tab Distributed di HP/laptop masing-masing.",
        "Di Tab Distributed, selalu curangi Peer B di Block #4 supaya cukup Mine 2 kali dan tempo tetap cepat.",
      ],
    },
  },
  {
    id: 18,
    slug: "how-consensus",
    chapter: "03 HOW",
    chapterShort: "4. Konsensus",
    title: "Konsensus: PoW vs. PoS",
    summary: "Beda mekanisme keamanan Bitcoin (listrik & hardware) vs. Ethereum (Staking & Slashing).",
    notes: {
      duration: "01:14 - 01:18 (4 menit)",
      goal: "Sambungkan tombol Mine tadi ke konsep PoW, lalu perkenalkan PoS yang dipakai Ethereum sekarang.",
      talkingPoints: ["PoW adu hitung boros listrik; PoS setor jaminan dan 99% lebih hemat energi."],
    },
  },
  {
    id: 19,
    slug: "how-gas-fee",
    chapter: "03 HOW",
    chapterShort: "5. Gas Fee",
    title: "Gas Fee: Tarif Ojol & Rem Anti-Spam",
    summary: "Analogi tarif ojol jam sibuk sebagai upah validator sekaligus rem anti-spam infinite loop.",
    notes: {
      duration: "01:18 - 01:22 (4 menit)",
      goal: "Luruskan bahwa Gas Fee bukan pajak pemilik blockchain, tapi murni ongkos komputasi.",
      talkingPoints: ["Tanpa gas fee, orang iseng bisa menjalankan infinite loop sampai jaringan macet."],
    },
  },
  {
    id: 20,
    slug: "how-wallet",
    chapter: "03 HOW",
    chapterShort: "Web3 Wallet",
    title: "Web3 Wallet: Gantungan Kunci, Bukan GoPay",
    summary: "Aset tetap tersimpan di blockchain; Wallet hanya menyimpan kunci akses dan tanda tangan.",
    notes: {
      duration: "01:22 - 01:25 (3 menit)",
      goal: "Bongkar mitos bahwa koin disimpan di dalam aplikasi HP atau browser.",
      talkingPoints: ["Laptop rusak pun aset tetap aman selama kamu pegang 12 kata kuncinya."],
    },
  },
  {
    id: 21,
    slug: "how-security",
    chapter: "03 HOW",
    chapterShort: "Keamanan",
    title: 'Tidak Ada Tombol "Lupa Password"',
    summary: "Kontras tegas Public Address (0x...) yang aman dibagi vs. Seed Phrase 12 kata rahasia.",
    notes: {
      duration: "01:25 - 01:29 (4 menit)",
      goal: "Pastikan peserta paham aturan keamanan sebelum klik install MetaMask.",
      talkingPoints: ["Seed Phrase haram di-screenshot dan haram dikirim ke siapa pun termasuk mentor."],
    },
  },
  {
    id: 22,
    slug: "how-privasi-celah-wallet",
    chapter: "03 HOW",
    chapterShort: "Privasi & Celah",
    title: "Pakai Wallet Itu Anonim? Tidak!",
    summary: "Beda Pseudonim vs Anonim, celah penyalahgunaan & kebocoran privasi, serta kenapa cuci uang tetap terlacak lewat forensik + KYC.",
    interactiveBadge: "Simulasi Lacak KYC",
    notes: {
      duration: "01:29 - 01:33 (4 menit)",
      goal: "Bongkar mitos bahwa wallet Web3 itu 100% rahasia dan aman dipakai cuci uang.",
      talkingPoints: [
        "Blockchain publik itu Pseudonim (nama samaran): KTP tidak tertulis di layar, tapi seluruh aliran transaksi terbuka 24/7 dan permanen.",
        "Klik Saat Dilacak (KYC): begitu dana dicairkan ke Rupiah lewat exchange legal (wajib KYC KTP) atau dipetakan forensik, identitas aslinya terbongkar.",
        "Tekankan juga sisi privasi: sekali orang tahu 0x utamamu, saldo dan riwayatmu bisa dilihat siapa saja, jadi biasakan pisahkan wallet latihan dan wallet pribadi.",
      ],
    },
  },
  {
    id: 23,
    slug: "how-testnet-faucet",
    chapter: "03 HOW",
    chapterShort: "Testnet & Faucet",
    title: "Testnet & Faucet: 100% Gratis",
    summary: "Pengenalan jaringan latihan Sepolia dan keran ETH mainan gratis sebelum mulai praktek.",
    notes: {
      duration: "01:33 - 01:36 (3 menit)",
      goal: "Tenangkan peserta bahwa seluruh praktek hari ini nol rupiah.",
      talkingPoints: ["Testnet = training ground; Faucet = keran saldo uji gratis."],
    },
  },
  {
    id: 24,
    slug: "how-praktek",
    chapter: "Praktek 03",
    chapterShort: "Praktek 03",
    title: "Misi: Kirim 0.001 ETH di Testnet",
    summary: "Praktek 20 menit: install MetaMask/Rabby, pindah Sepolia, ambil saldo gratis, dan kirim ke teman.",
    interactiveBadge: "Praktek 03",
    notes: {
      duration: "01:36 - 01:51 (15 menit)",
      goal: "Bimbing seluruh peserta sampai berhasil mengirim transaksi testnet pertama.",
      talkingPoints: ["Plan B: kumpulkan alamat 0x di grup WA UBIC untuk dikirim mentor."],
    },
  },
  {
    id: 25,
    slug: "how-explorer",
    chapter: "Praktek 03",
    chapterShort: "Block Explorer",
    title: "Bedah Struk di Block Explorer",
    summary: "Klik 5 baris struk sepolia.etherscan.io untuk melihat semua konsep tadi bekerja nyata.",
    interactiveBadge: "Inspektor Struk",
    notes: {
      duration: "01:51 - 01:56 (5 menit)",
      goal: "Ciptakan momen Aha dengan mencocokkan struk transaksi peserta ke teori tadi.",
      talkingPoints: ["Klik baris Transaction Hash sampai Transaction Fee secara berurutan."],
    },
  },
  {
    id: 26,
    slug: "closing",
    chapter: "Penutup",
    chapterShort: "Lanjut Solidity",
    title: "Transaksi Pertamamu Resmi On-Chain",
    summary: "Setor link Tx Hash ke grup WA UBIC, intip Smart Contract Sepolia asli, dan teaser Remix IDE.",
    notes: {
      duration: "01:56 - 02:00 (4 menit)",
      goal: "Kunci checkpoint Proof of Build dan sambungkan antusiasme ke Tahap Solidity.",
      talkingPoints: [
        "Minta peserta setor URL Tx Hash ke grup WA UBIC.",
        "Klik Intip Kontrak Asli (Sepolia) lalu buka Read Contract supaya peserta lihat kode Solidity hidup di jaringan.",
      ],
    },
  },
];
