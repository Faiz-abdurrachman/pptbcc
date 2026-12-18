export interface SlideScript {
  slideId: number;
  duration: string;
  analogy: string;
  opening: string;
  paragraphs: string[];
  interactionCue?: string;
  bridgeToNext?: string;
}

export const PEMULA_SCRIPTS: Record<number, SlideScript> = {
  1: {
    slideId: 1,
    duration: "1,5 menit",
    analogy: "Belajar dari luas lalu mengerucut: setiap istilah diikuti analogi dunia nyata",
    opening:
      "Halo semuanya, santai dulu ya. Hari ini kita bakal kenalan sama Web3 dan Blockchain dari awal banget, tanpa langsung lompat ke istilah yang bikin pusing.",
    paragraphs: [
      "Pola belajar kita hari ini gampang: mulai dari gambaran paling luas tentang sejarah internet, lalu pelan-pelan mengerucut sampai praktik transaksi pertama kalian.",
      "Supaya teman-teman yang baru pertama kali masuk materi ini langsung kebayang, setiap kali kita bahas definisi satu istilah penting, di slide berikutnya langsung kita lihat analoginya di kehidupan sehari-hari.",
      "Slide di layar sengaja dibuat simpel dan lega. Penjelasan santai plus contoh nyatanya bakal aku ceritain langsung sambil kita jalan.",
    ],
    bridgeToNext:
      "Yuk kita mulai dari babak paling pertama dari internet yang disebut Web1.",
  },
  2: {
    slideId: 2,
    duration: "2 menit",
    analogy: "Seperti koran pagi atau papan pengumuman di kampus",
    opening:
      "Sebelum ada Instagram atau TikTok, internet punya babak pertama yang namanya Web1, sekitar tahun 1990 sampai awal 2000-an.",
    paragraphs: [
      "Bayangin aja kayak koran atau papan pengumuman di lorong kampus. Ada satu penerbit yang memasang artikel atau berita di website, lalu jutaan pengunjung yang buka cuma bisa membaca doang.",
      "Sifatnya benar-benar satu arah. Di zaman Web1 belum ada tombol like, belum bisa komen, belum bisa upload foto profil, apalagi bikin akun media sosial.",
      "Jadi ingat patokan babak pertama di bawah layar: Web1 adalah era Baca saja.",
    ],
    bridgeToNext:
      "Lama-lama internet terasa pasif kalau cuma baca. Akhirnya masuk babak kedua di mana kita semua bisa ikut bikin konten, yaitu Web2.",
  },
  3: {
    slideId: 3,
    duration: "2 menit",
    analogy: "Seperti kamar kos: kita isi kamarnya, tapi kuncinya tetap dipegang ibu kos",
    opening:
      "Masuk babak kedua, yaitu Web2. Ini internet yang tiap hari kalian pakai sekarang: Instagram, TikTok, YouTube, sampai game online.",
    paragraphs: [
      "Di Web2 kita tidak cuma baca, tapi juga bisa menulis dan berkarya. Kalian bisa upload foto, kumpulin 50 ribu followers, sampai beli skin game pakai uang asli.",
      "Tapi ada satu hal yang jarang kita sadari: semua barang digital itu dititipkan di server milik satu perusahaan besar. Persis kayak ngekos, kita yang beli perabotan tapi kuncinya tetap dipegang ibu kos.",
      "Selama nurut aturan dan server mereka aman, semuanya lancar. Tapi begitu akun kena banned sepihak atau game-nya tutup, kita tidak bisa membawa data kita pindah.",
    ],
    interactionCue:
      "Klik tombol 'Kalau akun di-banned?' di kanan atas. Tunjuk gerbang server yang langsung terkunci merah dan 3 barang digital yang ikut tertahan.",
    bridgeToNext:
      "Web1 cuma Baca. Web2 bisa Baca dan Tulis, tapi masih numpang. Dari situlah muncul babak ketiga internet: Web3.",
  },
  4: {
    slideId: 4,
    duration: "2 menit",
    analogy: "Pindah rumah bawa koper dan kunci sendiri",
    opening:
      "Sekarang masuk akal kan kenapa namanya Web3? Karena ini lanjutan langsung dari dua babak tadi: Baca, Tulis, dan ditambah satu kata penting, yaitu Miliki.",
    paragraphs: [
      "Lihat perbandingan pindah aplikasi di layar. Di Web2 sebelah kiri, kamu sudah punya 100 ribu followers di TikTok. Begitu pindah ke aplikasi video baru, kamu harus mulai lagi dari 0 karena datanya dikunci di server perusahaan lama.",
      "Di Web3 sebelah kanan, cara kerjanya dibalik. Profil, followers, dan barang digital menempel pada kunci pribadimu sendiri.",
      "Ibarat pindah rumah bawa koper sendiri: buka Aplikasi B pakai kunci yang sama, 100 ribu followers langsung kebawa utuh tanpa mulai ulang.",
    ],
    interactionCue:
      "Klik tombol 'Simulasi pindah aplikasi'. Tunjuk sisi Web2 kembali ke 0 versus Web3 yang membawa 100.000 followers utuh ke Aplikasi B.",
    bridgeToNext:
      "Nah, sekarang muncul pertanyaan logis: kalau datanya tidak lagi disimpan di server milik satu perusahaan, kenapa sistem satu pusat itu sebenarnya berisiko?",
  },
  5: {
    slideId: 5,
    duration: "2 menit",
    analogy: "Bendahara pegang 1 buku kas sendirian vs jaringan bersama",
    opening:
      "Di sistem lama, kita selalu menitipkan kepercayaan ke satu titik pusat: bank untuk saldo, admin untuk akun, atau bendahara yang pegang satu buku kas sendirian.",
    paragraphs: [
      "Selama pusat itu jujur dan server-nya nyala, semua baik-baik saja. Tapi begitu satu titik pusat itu mati, tutup, atau curang mengubah catatan, seluruh pengguna di sekelilingnya langsung lumpuh sekaligus.",
      "Solusi di sebelah kanan jauh lebih tahan banting: datanya tidak dipegang satu bos tunggal, tapi dibagikan ke banyak komputer yang saling mengawasi 24 jam.",
    ],
    interactionCue:
      "Klik tombol 'Kalau pusat bermasalah?'. Tunjuk sisi kiri lumpuh total versus sisi kanan tetap berjalan normal meski 1 komputer mati.",
    bridgeToNext:
      "Dari solusi jaringan bersama tanpa satu bos inilah lahir teknologi utamanya, yaitu Blockchain. Mari kita lihat definisinya dulu.",
  },
  6: {
    slideId: 6,
    duration: "2 menit",
    analogy: "Definisi sistem aslinya: database terdistribusi di ribuan komputer",
    opening:
      "Secara definisi, Blockchain adalah sistem pencatatan data bersama yang salinannya disimpan dan dicocokkan secara otomatis oleh ribuan komputer sekaligus.",
    paragraphs: [
      "Perhatikan diagram tiga komputer di layar. Komputer 1, Komputer 2, dan Komputer 3 memegang catatan yang persis sama: Rp 50.000. Di dunia nyata, jaringan seperti Ethereum atau Bitcoin punya ribuan komputer serupa yang tersebar di seluruh dunia.",
      "Karena semua komputer saling mencocokkan salinannya secara real-time, tidak ada satu pihak pun yang bisa mengubah catatan secara sepihak.",
    ],
    interactionCue:
      "Klik tombol 'Coba curangi Komputer 2'. Tunjuk Komputer 2 yang mengubah angkanya sendiri jadi Rp 50 juta lalu langsung kalah suara 2 lawan 1 dan ditolak.",
    bridgeToNext:
      "Itu tadi definisi sistemnya. Biar makin gampang kebayang tanpa mikirin server komputer, coba kita lihat analogi Blockchain di kehidupan sehari-hari.",
  },
  7: {
    slideId: 7,
    duration: "2 menit",
    analogy: "Buku kas kelas yang difotokopi ke seluruh anak sekelas",
    opening:
      "Kalau diterapkan di dunia nyata, cara kerja Blockchain persis seperti buku kas kelas yang difotokopi ke seluruh anak sekelas.",
    paragraphs: [
      "Bayangin cara lama di sebelah kiri: buku kas cuma dipegang satu orang bendahara. Kalau suatu hari angkanya dicoret diam-diam, teman lain susah mengecek karena tidak punya salinan pembanding.",
      "Sekarang bandingkan dengan cara Blockchain di kanan: setiap ada yang bayar kas, catatannya langsung difotokopi ke Buku Ani, Buku Budi, Buku Sari, Buku Dito, dan seluruh kelas. Kalau satu orang mencoba mengubah angkanya sendiri, seluruh kelas tinggal buka bukunya masing-masing dan langsung ketahuan bohong.",
      "Di dunia nyata, konsep buku bersama yang jujur ini dipakai untuk pencatatan donasi sosial terbuka, cek keaslian ijazah kampus, sampai voting organisasi.",
    ],
    bridgeToNext:
      "Oke, kita sudah paham kenapa salinannya dibagi ke banyak orang. Sekarang pertanyaan berikutnya: kenapa namanya harus Block-Chain? Apa maksud rantai blok itu?",
  },
  8: {
    slideId: 8,
    duration: "2 menit",
    analogy: "Nomor seri dan segel kuitansi yang saling mengunci",
    opening:
      "Nama Block-Chain asalnya sangat harfiah: Block itu satu halaman catatan transaksi, dan Chain adalah rantai penguncinya.",
    paragraphs: [
      "Setiap halaman catatan otomatis menghasilkan segel kode unik dari isinya. Blok 1 segelnya #A12, Blok 2 segelnya #B47.",
      "Aturannya simpel tapi kuat: Blok 2 wajib menyimpan segel milik Blok 1, dan Blok 3 wajib menyimpan segel milik Blok 2, yaitu #B47. Persis kayak kuitansi bersegel yang nomor serinya saling mengait.",
      "Begitu seseorang mengubah isi Blok 2 dari 50 ribu jadi 50 juta, segel Blok 2 otomatis berubah jadi #X99. Karena Blok 3 masih mencatat #B47, rantai di belakangnya langsung ketahuan putus.",
    ],
    interactionCue:
      "Klik tombol 'Coba ubah isi Blok 2'. Tunjuk kode #X99 dan rantai menuju Blok 3 yang langsung putus merah.",
    bridgeToNext:
      "Sampai sini kalian sudah ngerti betul cara kerja Blockchain. Nah, sekarang kita luruskan satu hal yang paling sering ketukar: bedanya Blockchain sama Crypto.",
  },
  9: {
    slideId: 9,
    duration: "2,5 menit",
    analogy: "Jalan tol dan kartu e-Toll",
    opening:
      "Di luar sana banyak orang mengira Blockchain sama dengan koin Crypto. Padahal keduanya beda banget, dan analogi paling pas adalah jalan tol dengan kartu e-Toll.",
    paragraphs: [
      "Blockchain itu jalan tolnya. Dia adalah infrastruktur jalannya yang nyala 24 jam nonstop. Kendaraan yang melintas di atasnya bisa berupa pengiriman uang, tapi bisa juga dipakai untuk voting BEM atau cek keaslian ijazah.",
      "Sedangkan Crypto seperti Bitcoin atau ETH itu saldo di kartu e-Toll-nya. Dipakai untuk membayar biaya lewat supaya transaksi bisa berjalan di atas jalan tol Blockchain tadi.",
      "Jadi ingat patokannya: Blockchain itu teknologinya, Crypto itu alat bayar yang hidup di atasnya.",
    ],
    interactionCue:
      "Klik tombol 'Kirim uang', 'Voting BEM', dan 'Cek ijazah' satu per satu sambil menunjukkan truk berganti muatan di atas jalan tol yang sama.",
    bridgeToNext:
      "Selain mencatat transaksi, di atas jalan tol Blockchain ini kita bisa menaruh program aturan otomatis bernama Smart Contract. Kita bahas definisinya dulu.",
  },
  10: {
    slideId: 10,
    duration: "2 menit",
    analogy: "Definisi aslinya: kode aturan Jika-Maka yang terkunci di Blockchain",
    opening:
      "Secara definisi, Smart Contract adalah program komputer berbentuk aturan Jika-Maka yang disimpan permanen di jaringan Blockchain.",
    paragraphs: [
      "Cara kerjanya terbagi jadi tiga tahap seperti di layar: pertama ada syarat masuk yang disepakati di awal, kedua syarat itu dicek otomatis oleh program yang terkunci di Blockchain, dan ketiga begitu syaratnya benar, hasilnya langsung dieksekusi tanpa perlu campur tangan manusia.",
      "Ada tiga sifat utamanya: berjalan otomatis, tidak bisa diubah sepihak setelah dipasang, dan aktif 24 jam nonstop tanpa hari libur.",
    ],
    bridgeToNext:
      "Biar definisi program Jika-Maka tadi langsung nempel di kepala, yuk kita lihat analogi Smart Contract yang paling akrab di kehidupan sehari-hari.",
  },
  11: {
    slideId: 11,
    duration: "2 menit",
    analogy: "Mesin minuman otomatis (Vending Machine)",
    opening:
      "Analogi Smart Contract di dunia nyata itu gampang banget: mesin minuman otomatis atau vending machine yang sering kita lihat di stasiun atau mall.",
    paragraphs: [
      "Di dalam mesin itu sudah ditanam satu aturan mati: kalau ada yang memasukkan uang Rp 10.000, minuman wajib langsung keluar. Tidak perlu kasir, tidak bisa pilih kasih, dan tidak bisa bawa kabur uang kita.",
      "Di kehidupan sehari-hari, pola mesin otomatis seperti ini bisa dipakai untuk belanja online supaya uang baru cair begitu paket sampai, voting kampus biar satu orang cuma pilih satu kali, atau patungan kas kelas yang terbuka.",
    ],
    interactionCue:
      "Klik tombol 'Masukkan Rp 10.000' di mesin minuman. Tunjuk botol yang otomatis muncul di kotak ambil tanpa ada kasir.",
    bridgeToNext:
      "Sekarang kita sudah punya Blockchain dan Smart Contract. Pertanyaannya: kalau kita pakai sehari-hari di HP atau laptop, wujud aplikasinya seperti apa? Namanya dApp.",
  },
  12: {
    slideId: 12,
    duration: "2 menit",
    analogy: "Definisi aslinya: frontend website biasa + backend Blockchain",
    opening:
      "Secara definisi, Aplikasi Web3 atau dApp adalah aplikasi yang tampilan luarnya tetap website biasa yang akrab kalian lihat, tapi mesin belakangnya berjalan di Blockchain dan Smart Contract.",
    paragraphs: [
      "Coba bandingkan sisi kiri dan kanan di layar. Di website Web2, kita masuk memakai Login Google atau daftar email, lalu datanya dikirim ke server tertutup milik satu perusahaan.",
      "Di dApp sebelah kanan, kita tidak perlu bikin akun email atau password baru lagi. Cukup klik tombol Hubungkan Dompet, dan semua proses datanya langsung terhubung ke Blockchain dan Smart Contract yang terbuka 24 jam.",
    ],
    bridgeToNext:
      "Biar makin kebayang bedanya cara kerja Web2 dan dApp di dunia nyata, coba bayangkan dua jenis restoran di slide berikutnya.",
  },
  13: {
    slideId: 13,
    duration: "2 menit",
    analogy: "Restoran dapur tertutup versus open kitchen (dapur transparan)",
    opening:
      "Analogi paling gampang untuk aplikasi Web3 adalah membandingkan restoran dapur tertutup dengan restoran open kitchen.",
    paragraphs: [
      "Perhatikan bagian atas keduanya: ruang makannya sama-sama rapi, nyaman, dan gampang pesan menu. Itu ibarat tampilan website-nya. Jadi pakai aplikasi Web3 bukan berarti layarnya penuh kode hitam kayak hacker.",
      "Bedanya ada di pembatas dapur. Di aplikasi Web2, ada tembok tertutup antara ruang makan dan server perusahaan. Kita hanya bisa percaya tanpa bisa mengecek proses di dalamnya.",
      "Di aplikasi Web3, pembatasnya kaca transparan atau open kitchen. Siapa pun bisa melihat bahan, aturan, dan catatan yang sedang berjalan di Blockchain secara terbuka.",
    ],
    bridgeToNext:
      "Tadi kita lihat cara masuk ke aplikasi Web3 itu pakai tombol Hubungkan Dompet. Nah, sebenarnya apa definisi Web3 Wallet itu?",
  },
  14: {
    slideId: 14,
    duration: "2 menit",
    analogy: "Definisi aslinya: aplikasi pengelola kunci akses menuju aset di Blockchain",
    opening:
      "Secara definisi, Web3 Wallet seperti MetaMask atau Rabby adalah aplikasi pengelola kunci digital untuk membuka akses aplikasi Web3 dan menandatangani persetujuan transaksi.",
    paragraphs: [
      "Satu hal penting yang langsung kelihatan di diagram ini: aplikasi dompet di HP atau browser kalian hanya menyimpan kunci aksesnya saja.",
      "Sementara saldo, token, sertifikat, atau item Web3 milikmu tetap tersimpan aman di jaringan Blockchain di sebelah kanan, bukan di dalam memori HP.",
    ],
    bridgeToNext:
      "Supaya tidak pernah tertukar sama dompet biasa atau GoPay, yuk lihat analogi Web3 Wallet di dunia nyata di slide berikutnya.",
  },
  15: {
    slideId: 15,
    duration: "2 menit",
    analogy: "Dompet kulit di kantong vs gantungan kunci loker bank",
    opening:
      "Di dunia nyata, bedakan dompet kulit di saku celana dengan gantungan kunci loker bank.",
    paragraphs: [
      "Kalau dompet kulitmu jatuh atau hilang di jalan, ya uang kertas di dalamnya otomatis ikut hilang karena wadah dan uangnya menyatu di satu benda.",
      "Nah, Web3 Wallet tidak bekerja seperti dompet kulit, tapi seperti kunci loker bank. Uang dan asetmu tetap utuh di gedung loker Blockchain. Aplikasi di HP cuma kuncinya saja.",
      "Artinya kalau HP kamu rusak, hilang, atau laptop di-install ulang, kamu tinggal beli perangkat baru lalu masukkan kunci cadanganmu, dan seluruh asetmu langsung kembali utuh.",
    ],
    interactionCue:
      "Klik tombol 'Kalau HP rusak atau hilang?'. Tunjuk perbedaan sisi kiri (uang ikut hilang) versus sisi kanan (HP rusak tapi loker Blockchain tetap 100% utuh).",
    bridgeToNext:
      "Karena semuanya bergantung pada kunci tadi, sebelum bikin dompet pertama kali, ada dua benda penting di dalam dompetmu yang jangan sampai tertukar.",
  },
  16: {
    slideId: 16,
    duration: "2,5 menit",
    analogy: "Nomor rekening bank (boleh dibagi) vs kunci brankas (rahasia mutlak)",
    opening:
      "Begitu bikin dompet Web3 nanti, cukup ingat dua benda ini dan jangan sampai terbalik.",
    paragraphs: [
      "Di sebelah kiri ada Alamat Dompet, diawali huruf 0x diikuti kode acak panjang. Ini fungsinya persis kayak nomor rekening bank. Aman banget dibagikan ke teman kalau mau dikirimi aset. Catatannya cuma satu: karena Blockchain terbuka, siapa pun bisa melihat riwayat pengiriman di alamat ini.",
      "Di sebelah kanan ada 12 Kata Rahasia atau Seed Phrase. Ini kunci brankas utamamu. Karena di Web3 tidak ada kantor pusat, tidak ada tombol Lupa Password. Catat di kertas, simpan rapi, dan jangan pernah difoto, di-screenshot, atau dikirim ke siapa pun.",
      "Aturan emas: mentor, panitia, sampai CS resmi mana pun tidak akan pernah meminta 12 kata rahasiamu.",
    ],
    bridgeToNext:
      "Sekarang semua potongan materinya sudah lengkap dari Web1 sampai dompetmu. Yuk kita lihat apa yang terjadi dari awal sampai akhir pas kamu klik tombol Kirim.",
  },
  17: {
    slideId: 17,
    duration: "2,5 menit",
    analogy: "Kirim paket lewat kurir sampai keluar nomor resi",
    opening:
      "Biar seluruh konsep tadi menyatu jadi satu gambaran utuh, ini empat langkah yang terjadi setiap kali kamu klik tombol Kirim di Web3, persis kayak kirim paket.",
    paragraphs: [
      "Langkah pertama, tempel alamat 0x temanmu dan tulis nominalnya, kayak menulis alamat penerima di paket.",
      "Langkah kedua, dompetmu muncul meminta persetujuan tanda tangan kunci plus sedikit ongkos kirim yang disebut Gas Fee.",
      "Langkah ketiga, transaksi dikirim ke jaringan Blockchain untuk dicek ribuan komputer dan disegel ke dalam Blok baru.",
      "Langkah keempat, begitu masuk permanen, langsung terbit bukti struk yang bisa dicek terbuka di Block Explorer, sama seperti cek nomor resi paket.",
    ],
    interactionCue:
      "Klik tombol 'Simulasi kirim 0.001 ETH' bertahap sampai Langkah 4 sambil menunjuk kotak yang menyala berurutan.",
    bridgeToNext:
      "Barusan kita ketemu kata Gas Fee dan Block Explorer, plus nanti kita bakal latihan pakai Testnet. Biar hafal di luar kepala, ini ringkasan tiga istilahnya.",
  },
  18: {
    slideId: 18,
    duration: "2 menit",
    analogy: "Ongkos kirim paket, uang Monopoli, dan cek nomor resi",
    opening:
      "Sebelum langsung praktik, cukup hafalkan tiga istilah yang pasti muncul di layar lewat padanan sehari-harinya.",
    paragraphs: [
      "Pertama, Gas Fee: ibarat ongkos kirim paket. Biaya kecil yang dibayar ke jaringan supaya komputernya memproses pengirimanmu.",
      "Kedua, Testnet: ibarat uang mainan Monopoli atau mode latihan di game. Cara kerjanya sama persis dengan Blockchain asli, tapi 100 persen gratis tanpa risiko rugi.",
      "Ketiga, Block Explorer seperti Etherscan: persis kayak halaman cek resi paket untuk memastikan pengirimanmu sudah resmi tercatat.",
    ],
    bridgeToNext:
      "Sekarang semua teori dari definisi sampai analoginya sudah selesai. Tinggal satu langkah penutup: coba sendiri dalam lima menit gratis.",
  },
  19: {
    slideId: 19,
    duration: "2 menit",
    analogy: "Praktik pakai uang mainan, 0 rupiah keluar",
    opening:
      "Supaya semua materi hari ini benar-benar nempel, yuk coba langsung dalam lima menit tanpa keluar uang sepeser pun.",
    paragraphs: [
      "Langkah pertama, pasang MetaMask atau Rabby di browser, buat dompet latihan baru, dan biasakan catat 12 kata rahasianya di kertas.",
      "Langkah kedua, aktifkan jaringan Testnet Sepolia yang gratis, minta saldo ETH mainan di grup WA UBIC, lalu kirim 0,001 ETH ke alamat temanmu.",
      "Langkah ketiga, buka link bukti transaksinya di Sepolia Etherscan supaya kamu melihat sendiri transaksi pertamamu tercatat permanen di Blockchain.",
      "Kalau ada pertanyaan atau mau lanjut ngulik sisi teknis lebih dalam bareng teman-teman, langsung gabung grup WA UBIC. Terima kasih semuanya.",
    ],
  },
};
