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
    chapter: "Pembukaan · Study Jam Day 1",
    chapterShort: "Pembukaan",
    title: "Study Jam Blockchain — Day 1",
    summary: "Bongkar Mitos Crypto, Pondasi Web3, dan Mesin di Balik Blockchain.",
    notes: {
      duration: "00:00 – 00:03 (3 menit)",
      goal: "Bangun energi kelas dan pastikan seluruh mahasiswa semester 1 merasa aman belajar dari nol.",
      scriptQuote:
        "Selamat datang di Study Jam Blockchain Day 1. Target kita 2 jam ke depan: 0% asumsi pengalaman sebelumnya, 100% pondasi rekayasa, sampai kalian kirim transaksi on-chain pertama sendiri.",
      talkingPoints: [
        "Target peserta: Mahasiswa Semester 1 Informatika (pemula, 0% pengalaman Web3).",
        "Durasi total sesi 120 menit dibagi menjadi 3 babak: Pondasi & Mitos (45m), Under the Hood & Live Demo (40m), Hands-On Wallet & Block Explorer (30m), serta Penutup (5m).",
        "Pastikan peserta sudah menyiapkan browser (Chrome/Brave) untuk sesi praktek di Babak 3.",
      ],
      stageTip:
        "Tekan tombol F untuk mode layar penuh proyektor, G untuk melihat peta seluruh slide, dan N untuk buka-tutup catatan mentor ini.",
    },
  },
  {
    id: 2,
    slug: "efek-timothy-ronald",
    chapter: "Babak 1A · Ice Breaking & Peta Ekosistem",
    chapterShort: "Babak 1A · Pondasi",
    title: "Efek Timothy Ronald: Trader vs. Builder",
    summary: "Membedakan sudut pandang spekulan pasar dari mahasiswa Informatika sebagai engineer.",
    notes: {
      duration: "00:03 – 00:07 (4 menit)",
      goal: "Meluruskan ekspektasi peserta agar fokus pada sisi rekayasa perangkat lunak, bukan sinyal trading.",
      scriptQuote:
        "Jujur aja, siapa di sini yang pas denger kata 'Blockchain' langsung kebayang Timothy Ronald, mobil McLaren, atau grafik lilin merah-hijau?",
      talkingPoints: [
        "Sisi Pasar (Influencer & Trader): Bermain di dinamika harga aset dan ekonomi pasar. Sah sebagai satu sudut pandang, tetapi bukan fokus kelas Study Jam kita.",
        "Sisi Rekayasa (Mahasiswa Informatika): Analogi paling pas adalah perbedaan antara orang yang main saham GoTo dibanding software engineer yang membangun aplikasi Gojek-nya.",
        "Di kelas ini, kita belajar menjadi builder/engineer yang membangun infrastruktur, sistem, dan aplikasinya.",
      ],
      stageTip:
        "Ajak peserta angkat tangan saat melontarkan pertanyaan pembuka agar suasana kelas langsung cair.",
    },
  },
  {
    id: 3,
    slug: "blockchain-vs-crypto",
    chapter: "Babak 1A · Ice Breaking & Peta Ekosistem",
    chapterShort: "Babak 1A · Pondasi",
    title: "Blockchain vs. Cryptocurrency",
    summary: "Analogi Jalan Tol: Infrastruktur database terdesentralisasi vs. kendaraan dan tarif tol.",
    interactiveBadge: "Diagram Interaktif",
    notes: {
      duration: "00:07 – 00:10 (3 menit)",
      goal: "Memisahkan konsep teknologi blockchain dari instrumen kripto menggunakan analogi konkret.",
      scriptQuote:
        "Crypto butuh blockchain untuk hidup, tetapi blockchain sama sekali tidak terbatas pada jual-beli koin.",
      talkingPoints: [
        "Blockchain adalah jalan tolnya: infrastruktur database terdesentralisasi yang berjalan 24/7.",
        "Cryptocurrency (Bitcoin, ETH, dll.) adalah mobil dan uang tolnya (gas fee) yang memberi insentif ke komputer penjaga jaringan agar jalan tol terus beroperasi.",
        "Klik contoh kasus penggunaan di bawah diagram (Ijazah Anti-Palsu, Voting BEM, Pelacakan Donasi) untuk menunjukkan aplikasi nyata di luar koin.",
      ],
      stageTip:
        "Gunakan chip use-case di bagian bawah slide untuk memicu diskusi singkat kasus kampus.",
    },
  },
  {
    id: 4,
    slug: "evolusi-web",
    chapter: "Babak 1B · Web3 & Sejarah Kunci",
    chapterShort: "Babak 1B · Web3",
    title: "Evolusi Web: Web1, Web2, Web3",
    summary: "Pergeseran paradigma dari Read-Only menuju Read-Write hingga Read-Write-Own.",
    interactiveBadge: "Step Rail",
    notes: {
      duration: "00:10 – 00:17 (7 menit)",
      goal: "Menunjukkan posisi blockchain secara tepat dalam peta rekayasa web modern.",
      scriptQuote:
        "Di Web2, akun dan data kalian sebenarnya hanya 'numpang' di server perusahaan. Di Web3, kepemilikan aset dan identitas dikembalikan langsung ke dompet kriptografi pengguna.",
      talkingPoints: [
        "Web1 (Read-Only): Era 90-an. Halaman statis seperti koran digital; pengguna hanya membaca tanpa interaksi dua arah.",
        "Web2 (Read-Write): Era Instagram, TikTok, dan Shopee. Pengguna bisa berkarya dan bertransaksi, tetapi seluruh data dan akun dikuasai server terpusat. Jika di-banned sepihak atau server tutup, aset digital hilang.",
        "Web3 (Read-Write-Own): Frontend web biasa yang backend/state pentingnya terhubung ke blockchain. Login cukup pakai dompet kriptografi (Connect Wallet) tanpa daftar ulang email/password.",
      ],
      stageTip:
        "Klik tiap tahap pada step rail (Web1 → Web2 → Web3) agar peserta melihat kontras arsitektur kepemilikan datanya.",
    },
  },
  {
    id: 5,
    slug: "dua-tokoh-kunci",
    chapter: "Babak 1B · Web3 & Sejarah Kunci",
    chapterShort: "Babak 1B · Sejarah",
    title: "Dua Tokoh Kunci: Satoshi & Vitalik",
    summary: "Jembatan evolusi dari sistem uang digital (Kalkulator) menuju Smart Contract (Smartphone).",
    notes: {
      duration: "00:17 – 00:25 (8 menit)",
      goal: "Menjembatani pemahaman dari sekadar kirim saldo Bitcoin menuju pemrograman Smart Contract di Ethereum.",
      scriptQuote:
        "Bitcoin itu seperti kalkulator super aman yang jago satu hal: kirim-terima nilai. Ethereum meng-upgrade-nya menjadi smartphone yang bisa kita isi program lewat Smart Contract.",
      talkingPoints: [
        "Satoshi Nakamoto (2008 – Bitcoin): Sosok anonim pencipta blockchain pertama untuk uang digital peer-to-peer tanpa perantara bank.",
        "Vitalik Buterin (2015 – Ethereum): Programmer yang memperluas gagasan blockchain agar bisa mengeksekusi kode program otomatis (Smart Contract).",
        "Tekankan jembatan ke Day 2: minggu depan peserta akan langsung menulis Smart Contract di ekosistem Ethereum/EVM.",
      ],
    },
  },
  {
    id: 6,
    slug: "pilar-1-database-vs-blockchain",
    chapter: "Babak 1C · 4 Pilar Pondasi Kritis",
    chapterShort: "Babak 1C · Pilar 1",
    title: "Pilar 1: Database Biasa vs. Blockchain",
    summary: "Kapan harus memakai blockchain, dan kapan wajib tetap memakai database tradisional.",
    interactiveBadge: "Switch Interaktif",
    notes: {
      duration: "00:25 – 00:30 (5 menit)",
      goal: "Menanamkan sikap kritis engineer: tidak memaksakan blockchain pada semua masalah.",
      scriptQuote:
        "Aturan emas engineer: kalau masalahnya cukup selesai pakai MySQL, Supabase, atau spreadsheet, jangan pakai blockchain.",
      talkingPoints: [
        "Blockchain hadir untuk menyelesaikan trust problem dan single point of failure saat banyak pihak tidak saling percaya harus berbagi satu sumber kebenaran data.",
        "Kecepatan & Biaya: Database biasa sangat cepat (milidetik) dan murah; blockchain lebih lambat dan memerlukan gas fee.",
        "Kontrol Data: Database mendukung CRUD penuh oleh admin; blockchain bersifat append-only dan permanen.",
        "Gunakan blockchain hanya jika transparansi publik, bukti kepemilikan, dan sifat anti-manipulasi adalah syarat mutlak (ijazah, pemilu, donasi, rantai pasok).",
      ],
      stageTip:
        "Klik ketiga tab pada sakelar kaca (Kecepatan & Biaya, Kontrol Data, Kapan Dipakai) sambil menjelaskan contoh nyata.",
    },
  },
  {
    id: 7,
    slug: "pilar-2-urgensi-informatika",
    chapter: "Babak 1C · 4 Pilar Pondasi Kritis",
    chapterShort: "Babak 1C · Pilar 2",
    title: "Pilar 2: Urgensi bagi Anak Informatika",
    summary: "Empat modal rekayasa yang diperoleh mahasiswa semester 1 dengan memahami arsitektur Web3.",
    notes: {
      duration: "00:30 – 00:35 (5 menit)",
      goal: "Menjawab pertanyaan klasik mahasiswa: 'Kalau nanti kerja bukan di Web3, apa manfaat belajar ini?'",
      scriptQuote:
        "Kriptografi dan sistem terdistribusi bukan monopoli blockchain—mesin yang sama menjalankan Git, HTTPS, dan SSH yang kalian pakai tiap hari sebagai anak IT.",
      talkingPoints: [
        "01 Kriptografi Terapan & Sistem Terdistribusi: Memahami hashing, public-private key, dan konsensus secara langsung membuat konsep Git, HTTPS, dan SSH terasa konkret.",
        "02 Mentalitas Security-First: Smart Contract yang sudah di-deploy tidak bisa seenaknya di-patch dan sering memegang aset bernilai, melatih disiplin kode bersih sejak semester 1.",
        "03 Digital Ownership: Menguasai arsitektur di mana pengguna memegang kendali penuh atas identitas dan datanya.",
        "04 Peluang Global Sejak Awal Kuliah: Akses open-source, grant riset, bug bounty, dan hackathon kampus hingga internasional sangat ramah bagi mahasiswa pemula.",
      ],
    },
  },
  {
    id: 8,
    slug: "pilar-3-hukum-etika-legalitas",
    chapter: "Babak 1C · 4 Pilar Pondasi Kritis",
    chapterShort: "Babak 1C · Pilar 3",
    title: "Pilar 3: Perspektif Hukum, Etika & Legalitas RI",
    summary: "Memisahkan kenetralan teknologi dari pandangan ulama (MUI 2021) serta regulasi OJK dan Bank Indonesia.",
    notes: {
      duration: "00:35 – 00:40 (5 menit)",
      goal: "Menyampaikan pandangan agama dan hukum negara secara objektif, tenang, dan berimbang.",
      scriptQuote:
        "Teknologi itu seperti pisau atau internet—netral. Hukumnya bergantung pada bagaimana ia dirancang dan digunakan.",
      talkingPoints: [
        "Teknologi (Blockchain): Netral. Mekanisme pencatatan transparan yang mencegah manipulasi data tidak mengandung unsur haram.",
        "Ijtima Ulama MUI 2021: Melarang penggunaan kripto sebagai mata uang pembayaran, spekulasi murni/judi (maisir), transaksi futures berbunga (riba), dan aset tanpa utilitas jelas (gharar). Membolehkan komoditas digital yang memenuhi syarat sil'ah (utilitas nyata, manfaat jelas, kepemilikan sah, dapat diserahterimakan). Sampaikan adanya ikhtilaf ulama agar peserta menghormati sikap kehati-hatian masing-masing.",
        "Legalitas Indonesia: Legal sebagai aset keuangan digital/komoditas di bawah pengawasan OJK (melanjutkan Bappebti), namun DILARANG sebagai alat bayar transaksi sehari-hari (hanya Rupiah yang sah menurut Bank Indonesia).",
        "Tegaskan: Study Jam kita 100% murni software engineering, bukan kelas trading.",
      ],
    },
  },
  {
    id: 9,
    slug: "pilar-4-kelemahan-trilemma",
    chapter: "Babak 1C · 4 Pilar Pondasi Kritis",
    chapterShort: "Babak 1C · Pilar 4",
    title: "Pilar 4: Kelemahan Nyata & Trilemma",
    summary: "Mengakui trade-off Blockchain Trilemma dan risiko permanen tanpa tombol lupa password.",
    interactiveBadge: "Trilemma Interaktif",
    notes: {
      duration: "00:40 – 00:45 (5 menit)",
      goal: "Menjaga objektivitas ilmiah: engineer yang baik wajib memahami kelemahan teknologi yang ia pelajari.",
      scriptQuote:
        "Di blockchain tidak ada customer service dan tidak ada tombol 'Lupa Password'. Kebebasan penuh selalu datang bersama tanggung jawab penuh.",
      talkingPoints: [
        "Blockchain Trilemma: Sulit memaksimalkan Desentralisasi, Keamanan, dan Skalabilitas (kecepatan) secara bersamaan—hampir selalu ada trade-off.",
        "Inilah alasan arsitektural mengapa blockchain Layer 1 kalah cepat dibanding database terpusat.",
        "Klik sudut atau sisi segitiga Trilemma untuk menunjukkan kompromi sistem (misal Bitcoin/Ethereum L1 vs database tradisional).",
        "Tidak Ada Tombol Lupa Password: Salah alamat tujuan atau kehilangan Seed Phrase berarti aset hilang permanen tanpa bisa dibatalkan.",
      ],
    },
  },
  {
    id: 10,
    slug: "under-the-hood-5-konsep",
    chapter: "Babak 2A · Under the Hood (Teori & Analogi)",
    chapterShort: "Babak 2A · Mesin",
    title: "Peta 5 Konsep Inti Mesin Blockchain",
    summary: "Analogi kehidupan kampus untuk Hashing, Node, PoW, PoS, dan Gas Fee berdampingan dengan fakta teknis.",
    interactiveBadge: "5 Tab Analogi",
    notes: {
      duration: "00:45 – 01:00 (15 menit)",
      goal: "Membongkar 5 komponen inti mesin blockchain agar terasa intuitif tanpa tersesat di matematika tingkat lanjut.",
      scriptQuote:
        "Di Day 1 kita pahami arsitektur dan cara kerjanya dulu secara visual—matematika ECDSA, Merkle Trie, dan Rollup kita simpan untuk batch lanjutan.",
      talkingPoints: [
        "Hashing = Blender jus buah satu arah + sidik jari digital. Beda satu titik, sidik jari berubah total.",
        "Node = 50 mahasiswa di kelas memegang buku kas identik. Satu buku dicurangi, 49 buku lain langsung menolak.",
        "Proof of Work = Lomba hitung cepat soal rumit tanpa jalan pintas. Hak mencatat blok dimenangkan lewat bukti kerja komputasi.",
        "Proof of Stake = Setor KTM dan uang jaminan untuk jadi panitia kas. Jujur dapat honor; curang langsung disita (slashing).",
        "Gas Fee = Tarif ojol jam 5 sore saat hujan deras. Upah validator sekaligus rem pencegah spam infinite loop.",
      ],
      stageTip:
        "Jelajahi kelima pill konsep dari kiri ke kanan; baca kalimat pegangan mentor di bagian bawah setiap tab.",
    },
  },
  {
    id: 11,
    slug: "live-hashing-playground",
    chapter: "Babak 2A · Under the Hood (Live Lab)",
    chapterShort: "Babak 2A · Live SHA-256",
    title: "Live Playground: SHA-256 & Avalanche Effect",
    summary: "Eksperimen kriptografi real-time langsung di browser menggunakan Web Crypto API.",
    interactiveBadge: "Live SHA-256",
    notes: {
      duration: "01:00 – 01:05 (5 menit)",
      goal: "Memperlihatkan sifat deterministik dan Avalanche Effect SHA-256 secara nyata di hadapan audiens.",
      scriptQuote:
        "Hash bukan enkripsi yang bisa dibuka balik; hash adalah sidik jari digital. Tambah SATU spasi saja di belakang 'Halo Maba 2026', seluruh 64 karakter hex berubah total!",
      talkingPoints: [
        "Demo ini menjalankan algoritma SHA-256 asli menggunakan crypto.subtle.digest bawaan browser.",
        "Mulai dengan teks 'Halo Maba 2026', lalu klik tombol '+1 Spasi' atau ketik sendiri satu karakter tambahan.",
        "Tunjukkan indikator persentase perubahan karakter (Avalanche Diff) dan buktikan bahwa menghapus spasi mengembalikan hash 100% identik.",
        "Perhatikan: input teks sepanjang 1 huruf maupun 1 paragraf selalu menghasilkan panjang tetap tepat 64 karakter heksadesimal (256-bit).",
      ],
      stageTip:
        "Shortcut keyboard presentasi otomatis nonaktif saat kursor berada di dalam kotak input teks ini—ketik dengan leluasa!",
    },
  },
  {
    id: 12,
    slug: "pow-vs-pos",
    chapter: "Babak 2A · Under the Hood (Konsensus)",
    chapterShort: "Babak 2A · Konsensus",
    title: "Konsensus: Proof of Work vs. Proof of Stake",
    summary: "Perbandingan arsitektural antara keamanan berbasis energi komputasi dan jaminan ekonomi.",
    interactiveBadge: "Spotlight Filter",
    notes: {
      duration: "01:05 – 01:10 (5 menit)",
      goal: "Memastikan peserta mengerti perbedaan mendasar mekanisme keamanan Bitcoin (PoW) dan Ethereum modern (PoS).",
      scriptQuote:
        "PoW mengamankan jaringan pakai tenaga listrik dan hardware; PoS mengamankan jaringan pakai risiko kehilangan uang jaminan.",
      talkingPoints: [
        "Proof of Work (Bitcoin): Miner mengadu kecepatan komputasi menebak Nonce hingga hash memenuhi syarat. Sangat kuat secara kriptografis, namun boros listrik.",
        "Proof of Stake (Ethereum): Validator mengunci aset (staking) sebagai jaminan kejujuran. Jika curang, aset otomatis dipotong lewat mekanisme Slashing. Konsumsi energi jauh lebih rendah.",
        "Tekankan bahwa di kedua sistem, rantai Hash, Prev Hash, dan jaringan Node tetap bekerja dengan prinsip yang sama.",
      ],
    },
  },
  {
    id: 13,
    slug: "anders-brownworth-demo",
    chapter: "Babak 2B · Live Demo Visual",
    chapterShort: "Babak 2B · Live Demo",
    title: "Live Demo: Anders Brownworth Simulator",
    summary: "Empat tahapan simulasi visual: Hash, Block (Nonce), Blockchain (Domino), dan Distributed (51% Attack).",
    interactiveBadge: "External Launch",
    notes: {
      duration: "01:10 – 01:25 (15 menit)",
      goal: "Membuktikan secara visual bagaimana Nonce, Prev Hash, dan konsensus mayoritas Node mengunci integritas data.",
      scriptQuote:
        "Laptop saya aja keringetan beberapa detik cuma nyari 4 angka nol; kebayang kan kenapa penambang Bitcoin butuh satu gudang komputer buat nyari hampir 20 angka nol?",
      talkingPoints: [
        "Langkah 1 (Tab Hash, 2–3m): Ketik 'Halo Maba 2026', tambah 1 spasi, lalu hapus lagi untuk buktikan deterministik.",
        "Langkah 2 (Tab Block, 3–4m): Ketik 'Budi bayar kas 50rb' → kartu jadi merah → tebak Nonce manual gagal → klik Mine sampai ketemu hash awalan 0000 dan kartu hijau.",
        "Langkah 3 (Tab Blockchain, 3–4m): Sorot Prev di Block #2 = Hash Block #1 (Block #1 = Genesis Block). Ubah Block #2 jadi '50jt' → Block #2–#5 merah serentak (efek domino). Mine Block #2 saja → Block #3–#5 tetap merah.",
        "Langkah 4 (Tab Distributed, 2–3m): Edit Peer B Block #4 (bukan Block #1 agar cepat!), Mine Block #4 dan #5 sampai Peer B hijau semua → bandingkan Hash akhir Block #5: Peer A & C identik, Peer B ditolak mayoritas (51% Attack).",
        "Transisi: Hubungkan tombol Mine (PoW) ke Proof of Stake Ethereum sebelum masuk ke sesi Hands-On MetaMask.",
      ],
      stageTip:
        "Siapkan 4 tab browser dengan zoom 125%–150%. Simulasi berjalan lokal di JavaScript browser sehingga tetap aman walau Wi-Fi mendadak putus.",
    },
  },
  {
    id: 14,
    slug: "hands-on-wallet-security",
    chapter: "Babak 3 · Hands-On Wallet & Testnet",
    chapterShort: "Babak 3 · Wallet",
    title: "Keamanan Wallet & Setup Testnet",
    summary: "Aturan Emas Public Address vs. Seed Phrase 12 kata serta panduan instalasi MetaMask/Rabby di Sepolia.",
    notes: {
      duration: "01:25 – 01:45 (20 menit)",
      goal: "Peserta berhasil membuat dompet latihan aman, berpindah ke Testnet, mendapat saldo uji, dan mengirim transaksi pertama ke teman.",
      scriptQuote:
        "Public Address 0x... itu seperti nomor rekening—aman dibagi. Seed Phrase 12 kata itu PIN ATM + Buku Tabungan + KTP—haram di-screenshot, haram dikirim ke siapa pun termasuk mentor!",
      talkingPoints: [
        "Wajib tekankan aturan keamanan SEBELUM peserta mengklik Install Wallet.",
        "Gunakan wallet khusus latihan; jangan pernah memasukkan uang sungguhan ke wallet untuk belajar koding.",
        "Langkah praktek: (1) Install MetaMask atau Rabby resmi, (2) Catat 12 kata Seed Phrase secara privat, (3) Aktifkan 'Show test networks' dan pilih Sepolia / Base Sepolia, (4) Klaim Faucet atau gunakan Plan B (mentor kirim cepat 0.005 ETH testnet ke alamat 0x peserta).",
        "Minta peserta bertukar Public Address dengan teman sebangku lalu kirim 0.001 ETH testnet dan klik Confirm.",
      ],
      stageTip:
        "Plan B Anti-Macet: Jika situs faucet antre atau butuh login rumit, langsung kumpulkan alamat 0x peserta di grup/spreadsheet dan kirim 0.005 ETH testnet dari stok cadangan mentor.",
    },
  },
  {
    id: 15,
    slug: "hands-on-block-explorer",
    chapter: "Babak 3 · Hands-On Block Explorer",
    chapterShort: "Babak 3 · Explorer",
    title: "Bedah Anatomi Block Explorer",
    summary: "Menghubungkan setiap kolom pada struk transaksi Sepolia/Basescan kembali ke teori mesin blockchain.",
    interactiveBadge: "Inspektor Interaktif",
    notes: {
      duration: "01:45 – 01:55 (10 menit)",
      goal: "Menciptakan momen 'Aha!' dengan menghubungkan transaksi nyata peserta di Etherscan/Basescan ke teori Babak 2.",
      scriptQuote:
        "Lihat layar kalian sekarang: setiap baris di Block Explorer ini adalah bukti nyata teori yang baru saja kita bahas tadi.",
      talkingPoints: [
        "Klik tiap baris pada struk transaksi di slide (Transaction Hash, Status, Block, From/To, Transaction Fee) untuk menampilkan kaitannya dengan teori Day 1.",
        "Transaction Hash = Sidik jari unik hasil Hashing transaksi tersebut.",
        "Status: Success = Sudah diverifikasi dan disetujui jaringan Node independen.",
        "Block (#7,412,908) = Nomor blok hijau tempat transaksi terkunci secara permanen (Immutability).",
        "Transaction Fee = Bukti nyata Gas Fee yang dibayarkan kepada validator Proof of Stake.",
      ],
      stageTip:
        "Ajak salah satu peserta membuka link Sepolia Etherscan / Base Sepolia Basescan miliknya dan mencocokkan kelima kolom ini bersama-sama.",
    },
  },
  {
    id: 16,
    slug: "recap-checkpoint-teaser",
    chapter: "Penutup · Checkpoint & Day 2",
    chapterShort: "Penutup",
    title: "Recap, Checkpoint & Teaser Day 2",
    summary: "Tiga kesimpulan utama, pengumpulan Proof of Build (Tx Hash), dan jembatan menuju Solidity via Remix IDE.",
    notes: {
      duration: "01:55 – 02:00 (5 menit)",
      goal: "Menutup sesi dengan rasa pencapaian konkret dan membangun antusiasme tinggi untuk ngoding Smart Contract di Day 2.",
      scriptQuote:
        "Minggu depan kita langsung mengubah materi algoritma dasar (variabel, if-else, fungsi) menjadi Smart Contract pertama kalian pakai Solidity di Remix IDE—langsung di browser, tanpa install aplikasi berat!",
      talkingPoints: [
        "Recap 1: Blockchain adalah infrastruktur buku kas bersama untuk masalah kepercayaan—bukan sekadar arena trading.",
        "Recap 2: Keamanannya dijaga kombinasi Hashing, rantai blok, Node, dan konsensus (PoW/PoS).",
        "Recap 3: Peserta resmi melakukan transaksi on-chain pertama dan memverifikasinya sendiri di Block Explorer.",
        "Checkpoint 'Proof of Build': Minta setiap peserta mengumpulkan link Transaction Hash transaksi testnet mereka ke grup Discord/WA atau Google Form absensi.",
      ],
    },
  },
];
