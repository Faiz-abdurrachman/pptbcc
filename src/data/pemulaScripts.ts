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
    duration: "2 menit",
    analogy: "Belajar dari sejarah besar internet lalu mengerucut ke praktik",
    opening:
      "Halo semuanya, santai dulu ya. Hari ini kita bakal kenalan sama Web3 dan Blockchain benar-benar dari awal banget, bukan langsung lompat ke istilah ribet.",
    paragraphs: [
      "Kalau ada di antara kalian yang belum pernah sentuh Web3 sama sekali, atau selama ini dengar Blockchain langsung kebayang grafik harga koin yang bikin pusing, tenang. Kita bakal jalan bareng pelan-pelan dari gambaran paling luas: gimana sih internet berkembang dari zaman dulu sampai sekarang.",
      "Dari gambaran luas itu nanti kita kerucutkan sedikit demi sedikit: kenapa Web3 muncul, kenapa butuh teknologi Blockchain, apa bedanya sama Crypto, sampai alat apa yang kita pegang dan gimana cara kirim transaksi pertama secara gratis.",
      "Slide di layar sengaja dibuat simpel dan lega biar kalian enak melihat alurnya. Cerita dan contoh sehari-harinya bakal aku jelasin langsung sambil kita jalan.",
    ],
    bridgeToNext:
      "Biar benar-benar mulai dari nol, yuk kita mundur sebentar ke babak paling pertama dari internet yang disebut Web1.",
  },
  2: {
    slideId: 2,
    duration: "2 menit",
    analogy: "Seperti koran pagi atau papan pengumuman di kampus",
    opening:
      "Sebelum kita kenal Instagram atau TikTok, internet punya babak pertama yang namanya Web1, sekitar tahun 1990 sampai awal 2000-an.",
    paragraphs: [
      "Cara paling gampang buat bayangin Web1 itu persis kayak koran atau papan pengumuman di lorong kampus. Ada satu pihak yang nulis dan menempel informasi di halaman website, lalu jutaan pengunjung yang datang cuma bisa baca doang.",
      "Sifatnya benar-benar satu arah. Di zaman Web1, kalian tidak bisa klik tombol like, tidak bisa nulis komentar, tidak bisa upload foto profil, apalagi bikin akun media sosial. Tugas kita sebagai pengguna murni cuma membaca informasi statis.",
      "Jadi ingat kata kunci babak pertama ini di bar bawah layar: Web1 itu era Baca saja.",
    ],
    bridgeToNext:
      "Lama-lama internet terasa sepi kalau kita cuma jadi penonton. Akhirnya masuklah babak kedua di mana kita semua bisa ikut bikin konten, yaitu Web2.",
  },
  3: {
    slideId: 3,
    duration: "2,5 menit",
    analogy: "Seperti ngekos: kita isi kamarnya, tapi kuncinya tetap dipegang ibu kos",
    opening:
      "Masuk babak kedua, yaitu Web2. Ini internet yang tiap pagi kalian buka sekarang: Instagram, TikTok, YouTube, sampai game online.",
    paragraphs: [
      "Bedanya sama Web1 tadi, di Web2 kita tidak cuma baca, tapi juga bisa menulis dan berkarya. Kalian bisa upload foto, bikin konten video, kumpulin 50 ribu followers, sampai beli skin game pakai uang asli.",
      "Cuma ada satu sisi yang jarang kita sadari. Semua barang digital itu sejatinya dititipkan di server milik satu perusahaan besar. Persis kayak orang ngekos: kita yang beli perabotan dan rapihin kamar, tapi kuncinya tetap dipegang ibu kos.",
      "Selama kita nurut aturan dan server mereka baik-baik saja, semuanya lancar. Tapi begitu akun kena salah deteksi, di-banned sepihak, atau server game-nya tutup, kita tidak bisa membawa barang digital kita pergi.",
    ],
    interactionCue:
      "Klik tombol 'Kalau akun di-banned?' di kanan atas slide. Tunjuk gerbang server yang langsung terkunci merah dan 3 barang digital di kiri yang ikut tertahan.",
    bridgeToNext:
      "Nah, di Web1 kita cuma Baca. Di Web2 kita bisa Baca dan Tulis, tapi masih numpang. Dari situlah lahir babak ketiga internet: Web3.",
  },
  4: {
    slideId: 4,
    duration: "2,5 menit",
    analogy: "Pindah rumah bawa koper dan kunci sendiri",
    opening:
      "Sekarang baru masuk akal kan kenapa namanya Web3? Karena ini lanjutan langsung dari dua babak tadi: Baca, Tulis, dan sekarang ditambah satu kata penting, yaitu Miliki.",
    paragraphs: [
      "Biar kelihatan nyata bedanya, coba lihat ilustrasi pindah aplikasi di layar. Di Web2 sebelah kiri, misalnya kamu sudah punya 100 ribu followers di TikTok. Pas kamu mau pindah ke aplikasi video baru yang lebih enak, followers kamu balik lagi dari nol. Karena daftar followers itu dikunci di server perusahaan lama.",
      "Di Web3 sebelah kanan, cara kerjanya dibalik. Profil, followers, sampai barang digitalmu tidak dikunci di dalam satu aplikasi, tapi menempel di kunci pribadimu sendiri.",
      "Ibarat pindah rumah tapi bawa koper sendiri. Begitu kamu buka Aplikasi B pakai kunci yang sama, 100 ribu followers tadi langsung kebawa utuh tanpa harus mulai ulang dari nol.",
    ],
    interactionCue:
      "Klik tombol 'Simulasi pindah aplikasi'. Tunjuk perbandingan Web2 (kembali ke 0) versus Web3 (Kunci Pribadi memindahkan 100.000 followers utuh ke Aplikasi B).",
    bridgeToNext:
      "Keren sih idenya, tapi sekarang muncul pertanyaan besar: kalau datanya tidak lagi disimpan di server milik satu perusahaan, terus siapa yang jaga catatannya biar aman?",
  },
  5: {
    slideId: 5,
    duration: "2,5 menit",
    analogy: "Bendahara kelas pegang satu buku kas sendirian",
    opening:
      "Sebelum nyebut kata Blockchain, kita lihat dulu akar masalahnya. Kenapa sih sistem yang bergantung ke satu pusat itu berisiko?",
    paragraphs: [
      "Di kehidupan sehari-hari, kita terbiasa menitipkan kepercayaan ke satu pihak tengah: bank buat catat saldo, notaris buat sertifikat, atau satu admin server buat akun kita. Bayangin kayak satu bendahara kelas yang pegang buku kas sendirian di tasnya.",
      "Selama bendaharanya jujur dan sehat, semua aman. Tapi apa jadinya kalau bukunya hilang, server-nya mati, atau satu pihak pusat itu curang mengubah catatan? Semua orang yang terhubung ke titik pusat itu langsung kena imbasnya sekaligus.",
      "Maka muncullah satu ide sederhana di sebelah kanan: gimana kalau buku catatannya tidak dipegang satu bos tunggal, tapi dipegang bersama oleh banyak komputer yang saling mengawasi 24 jam?",
    ],
    interactionCue:
      "Klik tombol 'Kalau pusat bermasalah?'. Tunjuk sisi kiri (1 admin bermasalah bikin semua pengguna lumpuh) versus sisi kanan (1 komputer mati, sisanya tetap jalan normal).",
    bridgeToNext:
      "Ide jaringan buku catatan bersama tanpa satu bos tunggal inilah yang kemudian melahirkan teknologi bernama Blockchain.",
  },
  6: {
    slideId: 6,
    duration: "2,5 menit",
    analogy: "Buku kas kelas yang difotokopi ke seluruh anak sekelas",
    opening:
      "Nah, sekarang kita masuk ke mesin utamanya: apa itu Blockchain? Definisi paling gampangnya adalah buku catatan bersama.",
    paragraphs: [
      "Lanjutan dari cerita bendahara tadi: daripada buku kas kelas cuma dipegang satu orang, setiap kali ada transaksi masuk, catatannya langsung difotokopi dan dibagikan ke semua anak sekelas.",
      "Di layar kalian lihat ada Komputer 1, Komputer 2, dan Komputer 3. Semuanya pegang salinan catatan yang sama persis: kas kelas Rp 50.000. Di dunia nyata, jumlah komputernya bukan cuma tiga, tapi ribuan komputer yang tersebar di seluruh dunia.",
      "Hasilnya, tidak ada satu orang pun yang bisa diam-diam memalsukan angka. Begitu ada satu komputer yang coba-coba bohong, mayoritas komputer lain yang jujur langsung menolak data palsu itu.",
    ],
    interactionCue:
      "Klik tombol 'Coba curangi Komputer 2'. Tunjuk Komputer 2 yang berubah ke Rp 50 juta lalu langsung kalah suara 2 lawan 1 dan otomatis ditolak.",
    bridgeToNext:
      "Itu cara jaringan ngecek kalau ada yang bohong hari ini. Pertanyaan berikutnya: gimana caranya biar catatan lama yang sudah terjadi minggu lalu atau tahun lalu juga tidak bisa diubah?",
  },
  7: {
    slideId: 7,
    duration: "2,5 menit",
    analogy: "Nomor seri dan segel kuitansi yang saling mengunci",
    opening:
      "Di sinilah asal nama Block-Chain. Kalau dipecah dua kata, Block itu satu halaman catatan transaksi, dan Chain itu rantai penguncinya.",
    paragraphs: [
      "Setiap halaman catatan punya kode segel unik yang dihitung otomatis dari isi di dalamnya. Di contoh kita, Blok 1 punya segel #A12, dan Blok 2 punya segel #B47.",
      "Uniknya, setiap Blok baru wajib menyalin kode segel milik Blok sebelumnya. Jadi Blok 2 menyimpan #A12, dan Blok 3 menyimpan #B47. Sama kayak kuitansi bersegel yang nomor halamannya saling mengunci satu sama lain.",
      "Kalau ada orang iseng balik ke Blok 2 terus mengubah angka 50 ribu jadi 50 juta, segel Blok 2 otomatis berubah total jadi #X99. Karena Blok 3 di depannya masih mencatat #B47, rantainya langsung ketahuan putus seketika.",
    ],
    interactionCue:
      "Klik tombol 'Coba ubah isi Blok 2'. Tunjuk segel Blok 2 yang berubah ke #X99 dan sambungan ke Blok 3 yang langsung berubah merah dan putus.",
    bridgeToNext:
      "Sampai di sini kalian sudah paham banget cara kerja Blockchain. Nah, sekarang kita luruskan satu hal yang paling sering bikin orang luar ketukar: bedanya Blockchain sama Crypto.",
  },
  8: {
    slideId: 8,
    duration: "2,5 menit",
    analogy: "Jalan tol dan kartu e-Toll",
    opening:
      "Banyak orang mengira kalau kita belajar Blockchain berarti lagi bahas trading koin Crypto. Padahal keduanya adalah dua hal yang berbeda.",
    paragraphs: [
      "Analogi paling pas buat ngebedainnya adalah jalan tol dan kartu e-Toll.",
      "Blockchain itu jalan tolnya. Dia adalah infrastruktur jalannya yang nyala 24 jam nonstop. Kendaraan yang melintas di atas jalan ini macam-macam: bisa dipakai buat kirim uang lintas negara, bisa buat sistem voting BEM biar suaranya tidak bisa dicurangi, dan bisa juga buat cek keaslian ijazah kampus.",
      "Terus Crypto itu apanya? Koin seperti Bitcoin atau ETH itu ibarat saldo di kartu e-Toll-nya. Dipakai buat membayar biaya lewat supaya transaksi kita bisa melaju di atas jalan tol Blockchain tadi.",
      "Jadi ingat ya: Blockchain adalah teknologinya, sementara Crypto adalah alat bayar di atasnya.",
    ],
    interactionCue:
      "Klik ketiga tombol switcher 'Kirim uang', 'Voting BEM', dan 'Cek ijazah' sambil menunjuk muatan truk yang berganti di atas jalan tol yang sama.",
    bridgeToNext:
      "Selain buat nyatat data biar tidak bisa diubah, di atas jalan tol Blockchain kita juga bisa menaruh program aturan otomatis. Namanya Smart Contract.",
  },
  9: {
    slideId: 9,
    duration: "2,5 menit",
    analogy: "Mesin minuman otomatis (Vending Machine)",
    opening:
      "Sekarang kita makin mengerucut. Di atas Blockchain ada satu fitur penting yang bikin Web3 jadi pintar, namanya Smart Contract.",
    paragraphs: [
      "Jangan kebayang dokumen kontrak hukum pengacara yang tebal ya. Wujud paling dekat di kehidupan sehari-hari adalah mesin minuman otomatis atau vending machine.",
      "Di dalam mesin itu sudah ditanam satu aturan pasti: jika ada orang memasukkan uang pas Rp 10.000, mesin wajib langsung mengeluarkan minuman. Tidak butuh kasir, tidak bisa pilih kasih, dan tidak bisa lupa karena aturannya sudah dikunci dalam program.",
      "Smart Contract bekerja persis seperti itu. Aturan kesepakatan ditulis jadi kode di Blockchain dan jalan otomatis 24 jam.",
      "Contoh sehari-harinya ada di kanan: belanja online di mana uang baru cair ke penjual setelah paket terkonfirmasi sampai, voting kampus biar tiap orang cuma bisa pilih sekali, atau patungan kas kelas yang saldonya terbuka.",
    ],
    interactionCue:
      "Klik tombol 'Masukkan Rp 10.000' di mesin minuman. Tunjuk botol yang otomatis muncul di kotak ambil tanpa ada kasir.",
    bridgeToNext:
      "Oke, kita sudah punya jalan tol Blockchain dan aturan otomatis Smart Contract. Pertanyaan selanjutnya: kalau orang biasa mau pakai, apakah layarnya penuh kode hitam kayak hacker?",
  },
  10: {
    slideId: 10,
    duration: "2 menit",
    analogy: "Restoran dapur tertutup versus open kitchen (dapur transparan)",
    opening:
      "Jawabannya tidak. Aplikasi Web3 yang biasa disebut dApp tampilan luarnya tetap website atau aplikasi HP biasa yang ramah di mata.",
    paragraphs: [
      "Bayangin kayak dua restoran. Ruang makannya di depan sama-sama rapi dan menunya gampang dipesan. Yang membedakan cuma dapurnya di belakang.",
      "Di website Web2 sebelah kiri, kita masuk pakai Login Google, lalu semua datanya diproses di dapur tertutup milik satu server perusahaan. Kita tidak tahu apa yang terjadi di dalam sana.",
      "Di Aplikasi Web3 sebelah kanan, tombol masuknya diganti jadi 'Hubungkan Dompet'. Kita tidak perlu bikin email atau password baru lagi. Dan di belakang layarnya bersifat open kitchen: semua aturan dan catatan jalan terbuka di Blockchain dan Smart Contract 24 jam.",
    ],
    bridgeToNext:
      "Nah, sekarang kita masuk ke bagian paling spesifik yang bakal langsung kalian pegang di tangan sendiri: apa sih tombol 'Hubungkan Dompet' atau Web3 Wallet itu?",
  },
  11: {
    slideId: 11,
    duration: "2,5 menit",
    analogy: "Gantungan kunci loker bank, bukan dompet kulit penyimpan uang",
    opening:
      "Ini bagian yang paling sering disalahpahami orang baru, jadi yuk kita bedah pakai analogi loker bank.",
    paragraphs: [
      "Namanya memang Web3 Wallet atau dompet digital, contoh aplikasinya MetaMask atau Rabby. Tapi cara kerjanya beda banget sama dompet kulit di kantong atau saldo GoPay.",
      "Uang digital, token, atau sertifikat Web3 kalian sebenarnya tidak pernah disimpan di dalam memori HP atau laptop. Semua asetmu tetap tersimpan aman di dalam loker jaringan Blockchain di sebelah kanan.",
      "Aplikasi dompet di HP atau browser fungsinya murni kayak gantungan kunci loker. Dipakai untuk membuka pintu aplikasi Web3 dan memberi tanda tangan persetujuan setiap kali kamu mau mengirim aset.",
      "Jadi kalau suatu hari HP kamu rusak, hilang, atau laptop di-install ulang, asetmu di Blockchain sama sekali tidak ikut hilang, selama kamu masih menjaga kuncinya.",
    ],
    bridgeToNext:
      "Supaya tidak pernah salah jaga kunci tadi, sebelum bikin dompet Web3 pertama kali, cukup hafalkan dua benda penting di slide berikutnya.",
  },
  12: {
    slideId: 12,
    duration: "2,5 menit",
    analogy: "Nomor rekening bank (boleh dibagi) versus kunci brankas rumah (rahasia mutlak)",
    opening:
      "Begitu kalian install dompet Web3 nanti, ada dua benda utama di dalamnya yang wajib dibedakan dan jangan sampai ketukar.",
    paragraphs: [
      "Pertama di sisi kiri adalah Alamat Dompet, yang bentuknya diawali 0x lalu deretan huruf dan angka. Ini fungsinya persis kayak nomor rekening bank. Aman banget dibagikan ke teman kalau kamu mau dikirimi aset. Cuma ingat, karena Blockchain terbuka, siapa pun yang tahu alamat ini bisa melihat riwayat keluar-masuknya.",
      "Kedua di sisi kanan adalah 12 Kata Rahasia atau Seed Phrase. Isinya 12 kata bahasa Inggris biasa yang urutannya unik khusus buat dompetmu.",
      "Ini adalah kunci brankas utamamu. Karena di Web3 tidak ada kantor pusat, di sini tidak ada tombol Lupa Password. Catat rapi di kertas, simpan di tempat aman, dan jangan pernah difoto, di-screenshot, atau dikasih ke siapa pun.",
      "Satu aturan emas: mentor, panitia, sampai admin resmi tidak akan pernah meminta 12 kata rahasiamu.",
    ],
    bridgeToNext:
      "Sekarang semua potongan puzzle sudah lengkap: dari Web1 sampai dompetmu sendiri. Yuk kita gabungin semuanya untuk lihat apa yang terjadi pas kamu klik tombol Kirim.",
  },
  13: {
    slideId: 13,
    duration: "2,5 menit",
    analogy: "Kirim paket lewat kurir sampai keluar nomor resi",
    opening:
      "Supaya seluruh materi dari awal sampai sini nyambung jadi satu gambaran utuh, coba kita lihat perjalanan 1 kali pengiriman aset Web3 dalam empat langkah.",
    paragraphs: [
      "Anggap aja persis kayak kamu kirim paket ke rumah teman.",
      "Langkah pertama, kamu masukkan alamat dompet 0x temanmu dan nominalnya, sama seperti menulis alamat penerima di paket.",
      "Langkah kedua, dompetmu bakal muncul minta persetujuan tanda tangan kunci sekaligus menampilkan sedikit ongkos kirim yang disebut Gas Fee.",
      "Langkah ketiga, begitu kamu setuju, transaksi langsung dikirim ke ribuan komputer di jaringan Blockchain untuk dicek dan dikunci ke dalam Blok baru.",
      "Langkah keempat, begitu tercatat permanen, langsung terbit bukti struk transaksi yang bisa kamu cek terbuka di Block Explorer, persis kayak mengecek nomor resi paket.",
    ],
    interactionCue:
      "Klik tombol 'Simulasi kirim 0.001 ETH' bertahap sampai Langkah 4 sambil menjelaskan setiap kotak yang menyala berurutan.",
    bridgeToNext:
      "Barusan kita nyebut dua kata baru, Gas Fee dan Block Explorer, plus nanti kita bakal latihan pakai Testnet. Biar hafal di luar kepala, ini ringkasan tiga istilahnya.",
  },
  14: {
    slideId: 14,
    duration: "2 menit",
    analogy: "Ongkos kirim paket, uang Monopoli, dan cek nomor resi",
    opening:
      "Tiga istilah ini yang paling sering muncul di layar begitu kalian mulai praktik nanti. Cukup ingat padanan sehari-harinya.",
    paragraphs: [
      "Pertama, Gas Fee. Ini ongkos kirim paketnya: biaya kecil yang dibayar ke jaringan supaya komputer di sana memproses transaksi kita.",
      "Kedua, Testnet. Ini ibarat uang mainan Monopoli atau mode latihan di game. Cara kerjanya 100 persen sama persis seperti Blockchain asli, tapi saldonya gratis dan mainan, jadi kalian bebas salah klik tanpa takut rugi sepeser pun.",
      "Ketiga, Block Explorer, contohnya Etherscan. Ini persis kayak halaman cek resi paket: tinggal tempel kode transaksi, langsung kelihatan bukti sah kalau pengirimanmu sudah masuk.",
    ],
    bridgeToNext:
      "Semua teorinya sudah selesai dan super ringkas. Sekarang tinggal satu langkah terakhir biar semuanya benar-benar nempel: coba sendiri dalam lima menit gratis.",
  },
  15: {
    slideId: 15,
    duration: "2 menit",
    analogy: "Langsung praktik pakai uang mainan, 0 rupiah keluar",
    opening:
      "Cara paling cepat paham Web3 memang bukan cuma dengar presentasi, tapi nyobain langsung sekali saja.",
    paragraphs: [
      "Langkah pertama, pasang MetaMask atau Rabby di browser, buat dompet latihan baru, dan biasakan catat 12 kata rahasianya di kertas.",
      "Langkah kedua, pindah jaringan dompetmu ke Testnet Sepolia yang 100 persen gratis. Kalau butuh saldo ETH mainan buat latihan kirim ke teman, langsung minta aja di grup WA UBIC nanti kita kirimin bareng-bareng.",
      "Langkah ketiga, setelah kirim 0,001 ETH mainan ke alamat temanmu, buka link buktinya di Sepolia Etherscan untuk lihat transaksi pertamamu resmi tercatat di Blockchain.",
      "Kalau ada pertanyaan atau mau lanjut ngulik sisi teknis lebih dalam bareng teman-teman, langsung gabung grup WA UBIC. Terima kasih semuanya.",
    ],
  },
};
