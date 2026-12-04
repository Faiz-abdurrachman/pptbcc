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
    title: "Study Jam Blockchain Day 1",
    summary: "Bongkar mitos crypto, pondasi Web3, dan mesin di balik blockchain.",
    notes: {
      duration: "00:00 - 00:03 (3 menit)",
      goal: "Bangun suasana santai dan pastikan mahasiswa semester 1 nyaman belajar dari nol.",
      scriptQuote:
        "Selamat datang di Study Jam Blockchain Day 1. Target kita 2 jam ke depan simpel: mulai dari nol, paham pondasi tekniknya, sampai kalian kirim transaksi on-chain pertama sendiri.",
      talkingPoints: [
        "Peserta: Mahasiswa Semester 1 Informatika, tanpa syarat pengalaman Web3.",
        "Durasi total 120 menit dibagi ke 3 sesi: Pondasi & Mitos (45 menit), Mesin & Live Demo (40 menit), Hands-On Wallet & Block Explorer (30 menit), lalu Penutup (5 menit).",
        "Pastikan browser (Chrome atau Brave) sudah siap untuk praktek di Babak 3.",
      ],
      stageTip:
        "Tekan F untuk layar penuh di proyektor, G untuk peta slide, dan N untuk buka-tutup catatan mentor ini.",
    },
  },
  {
    id: 2,
    slug: "efek-timothy-ronald",
    chapter: "Babak 1A",
    chapterShort: "Babak 1A",
    title: "Efek Timothy Ronald: Trader vs. Builder",
    summary: "Bedanya spekulan harga pasar dengan mahasiswa Informatika sebagai engineer.",
    notes: {
      duration: "00:03 - 00:07 (4 menit)",
      goal: "Luruskan ekspektasi kelas ke sisi rekayasa perangkat lunak, bukan sinyal trading.",
      scriptQuote:
        "Jujur aja, siapa di sini yang pas denger kata 'Blockchain' langsung kebayang Timothy Ronald, mobil McLaren, atau grafik lilin merah-hijau?",
      talkingPoints: [
        "Sisi Pasar (Influencer & Trader): Fokus pada pergerakan harga dan jual-beli aset. Itu sudut pandang ekonomi yang sah, tapi bukan fokus kelas ini.",
        "Sisi Rekayasa (Mahasiswa Informatika): Sama seperti bedanya orang yang main saham GoTo dengan software engineer yang bikin aplikasi Gojek.",
        "Di kelas ini, kita belajar jadi builder yang merancang sistem dan aplikasinya.",
      ],
      stageTip:
        "Ajak peserta angkat tangan pas melontarkan pertanyaan pembuka biar kelas langsung cair.",
    },
  },
  {
    id: 3,
    slug: "blockchain-vs-crypto",
    chapter: "Babak 1A",
    chapterShort: "Babak 1A",
    title: "Blockchain vs. Cryptocurrency",
    summary: "Analogi jalan tol: infrastruktur database terdesentralisasi vs. kendaraan dan tarif tol.",
    interactiveBadge: "Diagram Interaktif",
    notes: {
      duration: "00:07 - 00:10 (3 menit)",
      goal: "Pisahkan konsep teknologi blockchain dari koin kripto pakai analogi yang gampang dibayangkan.",
      scriptQuote:
        "Crypto butuh blockchain untuk jalan, tapi blockchain bisa dipakai jauh di luar urusan jual-beli koin.",
      talkingPoints: [
        "Blockchain ibarat jalan tolnya: infrastruktur database terdesentralisasi yang jalan 24/7.",
        "Cryptocurrency (Bitcoin, ETH, dll.) ibarat mobil dan uang tolnya (gas fee) untuk membayar komputer penjaga jaringan.",
        "Klik 3 contoh kasus di bawah diagram (Ijazah Anti-Palsu, Voting BEM, Pelacakan Donasi) untuk tunjukkan aplikasi di luar koin.",
      ],
      stageTip:
        "Klik chip kasus kampus di bagian bawah slide buat mancing diskusi singkat.",
    },
  },
  {
    id: 4,
    slug: "evolusi-web",
    chapter: "Babak 1B",
    chapterShort: "Babak 1B",
    title: "Evolusi Web: Web1, Web2, Web3",
    summary: "Perubahan kendali dari Read-Only ke Read-Write, lalu Read-Write-Own.",
    interactiveBadge: "Step Rail",
    notes: {
      duration: "00:10 - 00:17 (7 menit)",
      goal: "Tunjukkan posisi blockchain dalam sejarah pengembangan web.",
      scriptQuote:
        "Di Web2, akun dan data kalian sebenarnya numpang di server perusahaan. Di Web3, aset dan identitas dipegang langsung lewat dompet kriptografi.",
      talkingPoints: [
        "Web1 (Read-Only): Era 90-an. Halaman statis seperti koran digital, pengguna cuma membaca.",
        "Web2 (Read-Write): Era Instagram, TikTok, dan Shopee. Pengguna bisa bikin konten, tapi seluruh data dan akun ada di server perusahaan. Kalau akun kena banned atau server tutup, aset digital ikut hilang.",
        "Web3 (Read-Write-Own): Frontend web biasa yang backend pentingnya terhubung ke blockchain. Login cukup pakai Connect Wallet tanpa daftar ulang email dan password.",
      ],
      stageTip:
        "Klik satu per satu tahap Web1, Web2, dan Web3 biar peserta lihat kontras pemegang datanya.",
    },
  },
  {
    id: 5,
    slug: "dua-tokoh-kunci",
    chapter: "Babak 1B",
    chapterShort: "Babak 1B",
    title: "Dua Tokoh Kunci: Satoshi & Vitalik",
    summary: "Perjalanan dari sistem kirim nilai Bitcoin (Kalkulator) ke Smart Contract Ethereum (Smartphone).",
    notes: {
      duration: "00:17 - 00:25 (8 menit)",
      goal: "Sambungkan pemahaman dari transaksi Bitcoin ke pemrograman Smart Contract di Ethereum.",
      scriptQuote:
        "Bitcoin itu kayak kalkulator super aman yang jago satu hal: kirim-terima nilai. Ethereum meng-upgrade konsep itu jadi smartphone yang bisa kita isi kode lewat Smart Contract.",
      talkingPoints: [
        "Satoshi Nakamoto (2008, Bitcoin): Sosok anonim pencipta blockchain pertama untuk uang digital peer-to-peer tanpa bank.",
        "Vitalik Buterin (2015, Ethereum): Programmer yang membawa blockchain lebih jauh agar bisa menjalankan kode program otomatis bernama Smart Contract.",
        "Kaitkan ke Day 2: minggu depan peserta langsung ngoding Smart Contract di ekosistem Ethereum.",
      ],
    },
  },
  {
    id: 6,
    slug: "pilar-1-database-vs-blockchain",
    chapter: "Babak 1C",
    chapterShort: "Pilar 1",
    title: "Pilar 1: Database Biasa vs. Blockchain",
    summary: "Kapan perlu blockchain, dan kapan cukup pakai database biasa.",
    interactiveBadge: "Switch Interaktif",
    notes: {
      duration: "00:25 - 00:30 (5 menit)",
      goal: "Tanamkan pola pikir kritis engineer agar tidak memaksakan blockchain untuk semua masalah.",
      scriptQuote:
        "Aturan emas engineer: kalau masalahnya cukup selesai pakai MySQL, Supabase, atau spreadsheet, jangan pakai blockchain.",
      talkingPoints: [
        "Blockchain dibuat untuk menyelesaikan masalah kepercayaan (trust problem) dan single point of failure saat banyak pihak harus berbagi data tanpa satu admin pusat.",
        "Kecepatan & Biaya: Database biasa sangat cepat (milidetik) dan murah. Blockchain lebih lambat dan butuh gas fee.",
        "Kontrol Data: Database punya akses CRUD penuh bagi admin. Blockchain bersifat append-only dan permanen.",
        "Pakai blockchain kalau transparansi publik, bukti kepemilikan, dan sifat anti-manipulasi memang wajib ada (ijazah, pemilu, donasi, rantai pasok).",
      ],
      stageTip:
        "Klik ketiga tab sakelar kaca sambil kasih contoh aplikasi yang relevan buat anak kampus.",
    },
  },
  {
    id: 7,
    slug: "pilar-2-urgensi-informatika",
    chapter: "Babak 1C",
    chapterShort: "Pilar 2",
    title: "Pilar 2: Urgensi bagi Anak Informatika",
    summary: "Empat bekal teknik yang didapat mahasiswa semester 1 dengan memahami arsitektur blockchain.",
    notes: {
      duration: "00:30 - 00:35 (5 menit)",
      goal: "Jawab pertanyaan klasik: 'Kalau nanti kerja bukan di Web3, apa untungnya belajar ini?'",
      scriptQuote:
        "Kriptografi dan sistem terdistribusi bukan milik blockchain doang. Mesin yang sama menjalankan Git, HTTPS, dan SSH yang kalian pakai tiap hari.",
      talkingPoints: [
        "01 Kriptografi Terapan & Sistem Terdistribusi: Paham hashing, public-private key, dan konsensus bikin cara kerja Git, HTTPS, dan SSH jadi masuk akal.",
        "02 Mentalitas Security-First: Smart Contract yang sudah di-deploy tidak bisa asal di-patch dan sering pegang aset bernilai. Kebiasaan nulis kode rapi kebentuk sejak semester 1.",
        "03 Digital Ownership: Paham cara merancang aplikasi yang memberi kendali penuh atas identitas dan data ke pengguna.",
        "04 Peluang Global Sejak Awal Kuliah: Akses open-source, grant riset, bug bounty, dan hackathon internasional terbuka buat mahasiswa pemula.",
      ],
    },
  },
  {
    id: 8,
    slug: "pilar-3-hukum-etika-legalitas",
    chapter: "Babak 1C",
    chapterShort: "Pilar 3",
    title: "Pilar 3: Hukum, Etika & Legalitas RI",
    summary: "Kenetralan teknologi, pandangan MUI 2021, serta aturan OJK dan Bank Indonesia.",
    notes: {
      duration: "00:35 - 00:40 (5 menit)",
      goal: "Sampaikan sudut pandang agama dan regulasi negara dengan tenang, adil, dan objektif.",
      scriptQuote:
        "Teknologi itu kayak pisau atau internet, sifatnya netral. Hukumnya balik ke cara kita merancang dan memakainya.",
      talkingPoints: [
        "Teknologi Blockchain itu netral. Cara kerjanya mencatat data transparan agar tidak mudah dicurangi.",
        "Ijtima Ulama MUI 2021: Melarang kripto sebagai alat pembayaran, spekulasi/judi (maisir), futures berbunga (riba), dan aset tanpa utilitas jelas (gharar). Membolehkan komoditas digital yang memenuhi syarat sil'ah (utilitas nyata, manfaat jelas, kepemilikan sah, bisa diserahterimakan). Sampaikan juga ada perbedaan pendapat (ikhtilaf) di kalangan ulama.",
        "Legalitas Indonesia: Legal sebagai aset keuangan digital dan komoditas di bawah pengawasan OJK (melanjutkan Bappebti), tapi dilarang jadi alat pembayaran harian karena alat bayar sah cuma Rupiah (Bank Indonesia).",
        "Study Jam ini murni fokus ke rekayasa perangkat lunak, bukan kelas sinyal trading.",
      ],
    },
  },
  {
    id: 9,
    slug: "pilar-4-kelemahan-trilemma",
    chapter: "Babak 1C",
    chapterShort: "Pilar 4",
    title: "Pilar 4: Kelemahan Nyata & Trilemma",
    summary: "Kompromi Blockchain Trilemma dan risiko permanen tanpa tombol lupa password.",
    interactiveBadge: "Trilemma Interaktif",
    notes: {
      duration: "00:40 - 00:45 (5 menit)",
      goal: "Jaga objektivitas teknik: engineer yang baik wajib tahu keterbatasan sistem yang dipakai.",
      scriptQuote:
        "Di blockchain tidak ada customer service dan tidak ada tombol Lupa Password. Kebebasan penuh selalu sepaket sama tanggung jawab penuh.",
      talkingPoints: [
        "Blockchain Trilemma: Sulit memaksimalkan Desentralisasi, Keamanan, dan Skalabilitas bersamaan. Selalu ada sisi yang dikorbankan.",
        "Ini alasan utama kenapa blockchain Layer 1 kalah cepat dibanding database terpusat.",
        "Klik pilihan kombinasi di bawah segitiga untuk melihat kompromi masing-masing arsitektur.",
        "Tidak Ada Tombol Lupa Password: Salah alamat tujuan atau kehilangan Seed Phrase membuat aset hilang permanen.",
      ],
    },
  },
  {
    id: 10,
    slug: "under-the-hood-5-konsep",
    chapter: "Babak 2A",
    chapterShort: "Babak 2A",
    title: "Peta 5 Konsep Inti Mesin Blockchain",
    summary: "Analogi kampus untuk Hashing, Node, PoW, PoS, dan Gas Fee bersanding dengan fakta teknis.",
    interactiveBadge: "5 Tab Analogi",
    notes: {
      duration: "00:45 - 01:00 (15 menit)",
      goal: "Bedah 5 komponen utama mesin blockchain tanpa tenggelam di rumus matematika lanjut.",
      scriptQuote:
        "Di Day 1 kita pahami cara kerjanya dulu lewat analogi dan visual. Matematika ECDSA, Merkle Trie, dan Rollup kita simpan buat batch lanjut.",
      talkingPoints: [
        "Hashing = Blender jus satu arah dan sidik jari digital. Beda satu titik, hasilnya berubah total.",
        "Node = 50 mahasiswa di kelas pegang buku kas identik. Satu buku dicurangi, 49 buku lain langsung menolak.",
        "Proof of Work = Lomba cepat pecahkan soal hitung rumit. Hak catat blok dimenangkan lewat kerja komputasi.",
        "Proof of Stake = Setor KTM dan uang jaminan untuk jadi panitia kas. Jujur dapat honor, curang langsung disita (slashing).",
        "Gas Fee = Tarif ojol jam 5 sore pas hujan deras. Upah validator sekaligus rem anti-spam infinite loop.",
      ],
      stageTip:
        "Buka kelima tab dari kiri ke kanan, lalu bacakan kalimat pegangan mentor di bawah setiap tab.",
    },
  },
  {
    id: 11,
    slug: "live-hashing-playground",
    chapter: "Babak 2A",
    chapterShort: "Live Lab",
    title: "Live Playground: SHA-256 & Avalanche Effect",
    summary: "Uji coba kriptografi real-time langsung di browser dengan Web Crypto API.",
    interactiveBadge: "Live SHA-256",
    notes: {
      duration: "01:00 - 01:05 (5 menit)",
      goal: "Tunjukkan sifat deterministik dan Avalanche Effect SHA-256 langsung di depan kelas.",
      scriptQuote:
        "Hash bukan enkripsi yang bisa dibuka balik. Hash itu sidik jari digital. Tambah satu spasi aja di belakang 'Halo Maba 2026', seluruh 64 karakter hex langsung berubah total!",
      talkingPoints: [
        "Demo ini menjalankan algoritma SHA-256 asli memakai crypto.subtle.digest bawaan browser.",
        "Mulai dari teks 'Halo Maba 2026', lalu klik tombol '+1 Spasi' atau ketik sendiri satu karakter.",
        "Tunjukkan persentase karakter berubah dan buktikan bahwa menghapus spasi mengembalikan hash 100% sama persis.",
        "Input 1 huruf maupun 1 paragraf selalu menghasilkan panjang tetap 64 karakter hex (256-bit).",
      ],
      stageTip:
        "Shortcut keyboard presentasi otomatis mati saat kursor aktif di kotak input teks ini, jadi ketik bebas aja.",
    },
  },
  {
    id: 12,
    slug: "pow-vs-pos",
    chapter: "Babak 2A",
    chapterShort: "Konsensus",
    title: "Konsensus: Proof of Work vs. Proof of Stake",
    summary: "Beda keamanan berbasis listrik komputasi dengan jaminan ekonomi validator.",
    interactiveBadge: "Spotlight Filter",
    notes: {
      duration: "01:05 - 01:10 (5 menit)",
      goal: "Pastikan peserta paham beda mekanisme keamanan Bitcoin (PoW) dan Ethereum (PoS).",
      scriptQuote:
        "PoW mengamankan jaringan pakai tenaga listrik dan hardware. PoS mengamankan jaringan pakai risiko kehilangan uang jaminan.",
      talkingPoints: [
        "Proof of Work (Bitcoin): Miner adu cepat komputasi menebak Nonce sampai hash memenuhi syarat. Sangat aman, tapi boros listrik.",
        "Proof of Stake (Ethereum): Validator mengunci aset (staking) sebagai jaminan kejujuran. Kalau curang, aset otomatis dipotong lewat Slashing dan jauh lebih hemat energi.",
        "Di kedua sistem ini, rantai Hash, Prev Hash, dan jaringan Node tetap bekerja dengan prinsip yang sama.",
      ],
    },
  },
  {
    id: 13,
    slug: "anders-brownworth-demo",
    chapter: "Babak 2B",
    chapterShort: "Live Demo",
    title: "Live Demo: Anders Brownworth Simulator",
    summary: "Empat tahap simulasi visual: Hash, Block (Nonce), Blockchain (Domino), dan Distributed (51% Attack).",
    interactiveBadge: "External Launch",
    notes: {
      duration: "01:10 - 01:25 (15 menit)",
      goal: "Buktikan di layar bagaimana Nonce, Prev Hash, dan mayoritas Node mengunci data.",
      scriptQuote:
        "Laptop saya aja butuh beberapa detik cuma buat nyari 4 angka nol. Kebayang kan kenapa penambang Bitcoin butuh satu gudang komputer buat nyari hampir 20 angka nol?",
      talkingPoints: [
        "Langkah 1 (Tab Hash, 2-3m): Ketik 'Halo Maba 2026', tambah 1 spasi, lalu hapus lagi untuk bukti deterministik.",
        "Langkah 2 (Tab Block, 3-4m): Ketik 'Budi bayar kas 50rb' -> kartu jadi merah -> tebak Nonce manual gagal -> klik Mine sampai dapat hash awalan 0000 dan kartu hijau.",
        "Langkah 3 (Tab Blockchain, 3-4m): Sorot Prev di Block #2 = Hash Block #1 (Genesis Block). Ubah Block #2 jadi '50jt' -> Block #2 sampai #5 merah beruntun. Mine Block #2 saja -> Block #3 sampai #5 tetap merah.",
        "Langkah 4 (Tab Distributed, 2-3m): Edit Peer B Block #4 (biar cepat, jangan Block #1), Mine Block #4 dan #5 sampai Peer B hijau semua -> bandingkan Hash akhir Block #5: Peer A dan C identik, Peer B ditolak mayoritas (51% Attack).",
        "Transisi: Hubungkan tombol Mine (PoW) ke Proof of Stake Ethereum sebelum masuk Hands-On MetaMask.",
      ],
      stageTip:
        "Buka 4 tab browser dengan zoom 125%-150%. Simulasi jalan penuh di JavaScript browser, jadi aman walau Wi-Fi mendadak putus.",
    },
  },
  {
    id: 14,
    slug: "apa-itu-wallet-dan-kamus-istilah",
    chapter: "Babak 3",
    chapterShort: "Kenalan Wallet",
    title: "Apa Itu Web3 Wallet & Kamus Istilah",
    summary: "Bongkar mitos dompet Web3 (gantungan kunci, bukan tempat simpan koin di HP) plus kamus istilah praktek.",
    interactiveBadge: "Kamus Interaktif",
    notes: {
      duration: "01:25 - 01:30 (5 menit)",
      goal: "Pastikan maba paham apa itu Web3 Wallet dan istilah Testnet, Faucet, Gas Fee, Block Explorer, Tx Hash, serta Smart Contract sebelum install MetaMask.",
      scriptQuote:
        "Banyak orang ngira MetaMask itu kayak GoPay yang nyimpan uang di HP. Salah! Asetmu tetap ada di blockchain. Wallet itu cuma gantungan kunci dan alat tanda tangan untuk membuka brankasmu.",
      talkingPoints: [
        "Kalau laptop rusak atau MetaMask terhapus, aset tidak ikut hilang selama kamu masih punya 12 kata kuncinya.",
        "3 kegunaan utama Wallet: Login Web3 (Connect Wallet), kelola aset dan bukti digital, serta tanda tangan persetujuan transaksi.",
        "Klik sekilas istilah di sebelah kanan (Testnet, Faucet, Gas Fee, Block Explorer, Tx Hash, Smart Contract) supaya peserta tidak kaget saat masuk sesi install dan kirim transaksi.",
      ],
      stageTip:
        "Pakai tombol Next di panel Kamus untuk melompat cepat dari Testnet sampai Smart Contract dalam 2 menit.",
    },
  },
  {
    id: 15,
    slug: "hands-on-wallet-security",
    chapter: "Babak 3",
    chapterShort: "Hands-On",
    title: "Keamanan Wallet & Setup Testnet",
    summary: "Aturan Public Address vs. Seed Phrase 12 kata serta panduan instalasi MetaMask atau Rabby di Sepolia.",
    notes: {
      duration: "01:30 - 01:45 (15 menit)",
      goal: "Peserta punya dompet latihan aman, pindah ke Testnet, dapat saldo uji, dan kirim transaksi pertama ke teman.",
      scriptQuote:
        "Public Address 0x itu ibarat nomor rekening, aman dibagi. Seed Phrase 12 kata itu PIN ATM plus Buku Tabungan plus KTP. Haram di-screenshot, haram dikirim ke siapa pun termasuk mentor!",
      talkingPoints: [
        "Tekankan aturan keamanan ini sebelum peserta mulai install wallet.",
        "Pakai wallet khusus latihan. Jangan masukkan uang asli ke wallet belajar koding.",
        "Urutan praktek: (1) Install MetaMask atau Rabby resmi, (2) Catat 12 kata Seed Phrase di catatan pribadi, (3) Aktifkan 'Show test networks' dan pilih Sepolia atau Base Sepolia, (4) Klaim Faucet atau pakai Plan B mentor (kirim cepat 0.005 ETH testnet ke alamat 0x peserta).",
        "Minta peserta tukar Public Address dengan teman sebangku, lalu kirim 0.001 ETH testnet dan klik Confirm.",
      ],
      stageTip:
        "Plan B Anti-Macet: Kalau situs faucet antre atau butuh login rumit, kumpulkan alamat 0x peserta di grup dan kirim 0.005 ETH testnet dari stok mentor.",
    },
  },
  {
    id: 16,
    slug: "hands-on-block-explorer",
    chapter: "Babak 3",
    chapterShort: "Explorer",
    title: "Bedah Anatomi Block Explorer",
    summary: "Hubungkan tiap kolom struk transaksi Sepolia atau Basescan kembali ke teori mesin blockchain.",
    interactiveBadge: "Inspektor Interaktif",
    notes: {
      duration: "01:45 - 01:55 (10 menit)",
      goal: "Buat peserta melihat kaitan langsung antara transaksi nyata di Etherscan/Basescan dengan teori Babak 2.",
      scriptQuote:
        "Lihat layar kalian sekarang. Setiap baris di Block Explorer ini bukti nyata dari teori yang baru kita pelajari tadi.",
      talkingPoints: [
        "Klik tiap baris di struk transaksi (Transaction Hash, Status, Block, From/To, Transaction Fee) untuk tunjukkan hubungannya ke teori Day 1.",
        "Transaction Hash = Sidik jari unik hasil Hashing transaksi tersebut.",
        "Status Success = Sudah diverifikasi dan disetujui jaringan Node.",
        "Block (#7,412,908) = Nomor blok hijau tempat transaksi terkunci permanen (Immutability).",
        "Transaction Fee = Bukti Gas Fee yang dibayar ke validator Proof of Stake.",
      ],
      stageTip:
        "Minta salah satu peserta buka link Sepolia Etherscan atau Base Sepolia Basescan miliknya dan cocokkan kelima kolom ini bareng-bareng.",
    },
  },
  {
    id: 17,
    slug: "recap-checkpoint-teaser",
    chapter: "Penutup",
    chapterShort: "Penutup",
    title: "Recap, Checkpoint & Teaser Day 2",
    summary: "Tiga kesimpulan utama, kumpulkan Proof of Build (Tx Hash), dan pengenalan Solidity di Remix IDE.",
    notes: {
      duration: "01:55 - 02:00 (5 menit)",
      goal: "Tutup sesi dengan pencapaian jelas dan bikin peserta semangat ikut ngoding Smart Contract di Day 2.",
      scriptQuote:
        "Minggu depan kita ubah materi algoritma dasar (variabel, if-else, fungsi) jadi Smart Contract pertama kalian pakai Solidity di Remix IDE. Langsung di browser, tanpa install aplikasi berat!",
      talkingPoints: [
        "Recap 1: Blockchain adalah infrastruktur buku kas bersama untuk masalah kepercayaan, bukan arena trading semata.",
        "Recap 2: Keamanannya dijaga gabungan Hashing, rantai blok, Node, dan konsensus (PoW/PoS).",
        "Recap 3: Peserta resmi kirim transaksi on-chain pertama dan cek buktinya sendiri di Block Explorer.",
        "Checkpoint Proof of Build: Kumpulkan link Transaction Hash testnet ke grup Discord/WA atau form absensi.",
      ],
    },
  },
];
