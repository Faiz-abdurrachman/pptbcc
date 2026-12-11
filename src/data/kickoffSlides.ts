import type { SlideMeta } from "./slides";

export const KICKOFF_SLIDES: SlideMeta[] = [
  {
    id: 1,
    slug: "cover-kickoff",
    chapter: "Pembukaan",
    chapterShort: "Kickoff",
    title: "Study Jam Web3: Kickoff",
    summary: "Kolaborasi UBIC dan HIMA Informatika untuk belajar Web3 dari nol.",
    notes: {
      duration: "00:00 - 00:04 (4 menit)",
      goal: "Buka room online dengan santai sambil tunggu peserta dari HIMA Informatika dan UNU masuk.",
      scriptQuote:
        "Halo semuanya! Selamat datang di Study Jam Web3 kolaborasi UBIC bareng HIMA Informatika. Hari ini kita kenalan dulu sama komunitasnya, mentornya, terus lihat jalur belajar dan alatnya.",
      talkingPoints: [
        "Sapa teman-teman peserta dari HIMA Informatika UNU Yogyakarta.",
        "Pastikan suara dan tampilan layar share screen jelas.",
        "Tekankan kelas ini ramah pemula tanpa perlu pengalaman Web3.",
      ],
      stageTip: "Tekan F untuk layar penuh saat share screen.",
    },
  },
  {
    id: 2,
    slug: "komunitas-ubic",
    chapter: "Komunitas",
    chapterShort: "UBIC × HIMA",
    title: "UBIC × HIMA Informatika",
    summary: "Profil komunitas UBIC, partner resmi DevWeb3 Jogja, Instagram, dan grup WhatsApp.",
    notes: {
      duration: "00:04 - 00:09 (5 menit)",
      goal: "Kenalkan UBIC sebagai komunitas blockchain UNU Yogyakarta yang terhubung ke ekosistem DevWeb3 Jogja.",
      scriptQuote:
        "Buat teman-teman dari HIMA yang baru dengar UBIC, kami ini UNU Blockchain Innovation Club, sekaligus partner universitas dari DevWeb3 Jogja. Yuk sekalian follow IG @ubic.unujogja dan gabung grup WA-nya biar info kelas dan hackathon gak ketinggalan.",
      talkingPoints: [
        "Jelaskan kolaborasi Study Jam ini diinisiasi UBIC bareng HIMA Informatika.",
        "Sorot posisi UBIC sebagai University Community Partner dari DevWeb3 Jogja (akses ke event, mentor, dan hackathon Web3 di Jogja).",
        "Ajak peserta klik langsung link Instagram @ubic.unujogja dan join Grup WhatsApp di layar.",
      ],
    },
  },
  {
    id: 3,
    slug: "kenalan-mentor",
    chapter: "Kenalan",
    chapterShort: "Mentor",
    title: "Faiz Abdurrachman",
    summary: "Co-Founder UBIC dan daftar project Web3 yang pernah dibangun.",
    notes: {
      duration: "00:09 - 00:14 (5 menit)",
      goal: "Bangun kedekatan sebagai sesama mahasiswa sekaligus kasih bukti nyata kalau project Web3 bisa tembus hackathon.",
      scriptQuote:
        "Kenalin, saya Faiz, Co-Founder UBIC. Ini beberapa project Web3 yang pernah saya kerjain bareng teman-teman di hackathon. Abis ini gantian kalian kenalan langsung lewat mic atau chat ya!",
      talkingPoints: [
        "Ceritakan singkat awal mula ikut hackathon Web3 sampai menang di Cardano Bootcamp (PetLog) dan ngulik di Monad, Base, Chainlink, Stellar, sampai Sui.",
        "Tekankan semua itu berawal dari belajar dasar yang sama seperti Study Jam ini.",
        "Setelah kenalan mentor, lempar pertanyaan lisan lewat mic: nama, angkatan, kata pertama soal blockchain, dan laptop yang dipakai.",
      ],
    },
  },
  {
    id: 4,
    slug: "siapa-megang-data",
    chapter: "Gambaran Besar",
    chapterShort: "Web2 vs Web3",
    title: "Siapa yang Megang Data?",
    summary: "Simulasi visual server tunggal Web2 dibanding jaringan laptop Web3.",
    interactiveBadge: "Simulasi Gangguan",
    notes: {
      duration: "00:14 - 00:20 (6 menit)",
      goal: "Tunjukkan bedanya satu pengelola vs banyak komputer langsung lewat visual tanpa teori berat.",
      scriptQuote:
        "Bedanya simpel banget. Di aplikasi biasa, semua data numpuk di satu server perusahaan. Coba lihat apa yang kejadian pas server pusatnya mati atau diutak-atik, dibanding kalau catatannya dipegang bareng.",
      talkingPoints: [
        "Klik tombol '1 Server Mati' di atas diagram untuk lihat langsung efeknya.",
        "Tegaskan frontend Web3 tetap pakai web biasa, cuma data pentingnya ditaruh di jaringan terbuka.",
        "Ingatkan ini kelas bikin sistem dan ngoding, bukan bahas grafik harga koin.",
      ],
      stageTip: "Klik toggle 'Saat Normal' dan '1 Server Mati' pas lagi ngejelasin di mic.",
    },
  },
  {
    id: 5,
    slug: "jalur-belajar",
    chapter: "Kurikulum",
    chapterShort: "Kurikulum",
    title: "Jalur Belajar dari Nol",
    summary: "Rute lima tahap dari Kickoff dan Pondasi sampai Showcase karya mini.",
    notes: {
      duration: "00:20 - 00:26 (6 menit)",
      goal: "Pastikan peserta lihat alur belajarnya jelas dan naik tangga pelan-pelan.",
      scriptQuote:
        "Kalian gak langsung disuruh bikin app ribet. Kita naik tangga pelan-pelan: kenalan dulu, paham cara kerja dompet dan transaksi, mulai ngoding Solidity, sambungin ke web, terus Showcase.",
      talkingPoints: [
        "Tahap 01 (Kickoff): Kenalan, gambaran besar, cek alat awal.",
        "Tahap 02 (Pondasi): Paham cara kerja blockchain lewat simulator, bikin wallet testnet, kirim transaksi pertama.",
        "Tahap 03 (Solidity): Ngoding Smart Contract pakai Solidity di browser.",
        "Tahap 04 (Web3 App): Bikin web dengan tombol Connect Wallet.",
        "Tahap 05 (Showcase): Pamer karya tim kecil dan upload ke GitHub.",
      ],
    },
  },
  {
    id: 6,
    slug: "yang-perlu-disiapin",
    chapter: "Alat & Instalasi",
    chapterShort: "Tools",
    title: "Yang Perlu Disiapin",
    summary: "Pembagian alat antara yang cukup dibuka di browser dan yang diinstall belakangan.",
    notes: {
      duration: "00:26 - 00:32 (6 menit)",
      goal: "Hilangkan rasa takut soal laptop spek pas-pasan dan kasih jadwal instalasi yang jelas.",
      scriptQuote:
        "Tenang buat yang laptopnya standar: di tahap awal sampai ngoding Smart Contract kalian gak perlu install IDE berat. Semuanya jalan di tab browser Chrome. VS Code dan Node.js baru dipasang pas masuk tahap bikin Web App.",
      talkingPoints: [
        "Sebelum mulai: Pastikan Chrome atau Brave siap, punya akun GitHub, dan masuk grup WA UBIC.",
        "Tahap Pondasi & Solidity: Cukup buka browser buat pasang MetaMask latihan, buka Remix IDE, dan cek Block Explorer.",
        "Tahap Web App: Baru pasang VS Code, Node.js, Git, dan package viem atau wagmi.",
      ],
    },
  },
  {
    id: 7,
    slug: "aturan-main",
    chapter: "Aturan Main",
    chapterShort: "Aturan Main",
    title: "Aturan Mainnya Simpel",
    summary: "Empat komitmen kelas agar pemula nyaman bertanya dan rajin praktek.",
    notes: {
      duration: "00:32 - 00:34 (2 menit)",
      goal: "Bangun suasana kelas yang suportif buat pemula.",
      scriptQuote:
        "Aturan di UBIC gak ribet. Mulai dari nol gak masalah, kita gak bahas trading koin, bebas tanya kalau kode error merah, dan wajib bawa laptop pas praktek.",
      talkingPoints: [
        "01 Mulai dari nol: Tidak harus ngerti kripto dulu.",
        "02 Gak bahas trading: Fokus ke coding dan rekayasa sistem.",
        "03 Tanya aja: Error di awal itu proses belajar normal.",
        "04 Bawa laptop: Tiap pertemuan langsung praktek bareng.",
      ],
    },
  },
  {
    id: 8,
    slug: "pulangnya-bawa-apa",
    chapter: "Hasil Nyata",
    chapterShort: "Output",
    title: "Pulangnya Bawa Bukti Ini",
    summary: "Tiga hasil praktek nyata mulai dari struk transaksi sampai repo web3.",
    notes: {
      duration: "00:34 - 00:37 (3 menit)",
      goal: "Tunjukkan bukti konkret yang benar-benar bisa dilihat di akhir program.",
      scriptQuote:
        "Keluar dari Study Jam ini kalian gak cuma bawa catatan, tapi punya link transaksi asli di Etherscan, Smart Contract aktif di Testnet, sama mini Web3 app yang udah ke-push di GitHub.",
      talkingPoints: [
        "Tahap Pondasi: Struk transaksi Testnet terkonfirmasi di Block Explorer.",
        "Tahap Solidity: Smart Contract KasKelas buatan sendiri di Remix & Testnet.",
        "Tahap Web App: Web dApp Connect Wallet di GitHub buat modal CV atau hackathon.",
      ],
    },
  },
  {
    id: 9,
    slug: "siap-mulai",
    chapter: "Penutup",
    chapterShort: "Q&A",
    title: "Siap Mulai Kelas?",
    summary: "Cek kesiapan awal, link WA & IG UBIC, dan tanya jawab bebas di mic atau chat.",
    interactiveBadge: "Checklist Live",
    notes: {
      duration: "00:37 - 00:40 (3+ menit)",
      goal: "Tutup dengan cek persiapan awal, pastikan peserta masuk WA & follow IG, lalu buka ruang Q&A bebas.",
      scriptQuote:
        "Sebelum kita ngobrol bebas di sesi tanya jawab, pastiin tiga hal ini udah aman dan sudah gabung di grup WA UBIC ya. Ada yang mau ditanyain dulu?",
      talkingPoints: [
        "Klik bareng tiga checklist persiapan awal.",
        "Ingatkan tombol Grup WA UBIC dan @ubic.unujogja ada langsung di slide ini.",
        "Buka pertanyaan lewat mic atau kolom chat.",
      ],
    },
  },
];
