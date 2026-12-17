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
    analogy: "Ngobrol santai dari nol, tidak perlu jago koding",
    opening:
      "Halo semuanya, santai dulu ya. Hari ini kita bakal kenalan sama Web3 dan Blockchain pakai bahasa yang paling gampang dicerna.",
    paragraphs: [
      "Kalau ada di antara kalian yang baru pertama kali dengar kata Web3, atau selama ini dengar Blockchain langsung kebayang grafik harga koin yang bikin pusing, tenang. Kita mulai dari nol banget.",
      "Tujuan kita hari ini simpel: begitu keluar dari sesi ini, kalian ngerti cara kerja dasarnya, bisa ngebedain mana Blockchain mana Crypto, tahu cara kerja dompet Web3, dan bahkan bisa nyoba kirim transaksi sendiri secara gratis.",
      "Slide yang kalian lihat di layar sengaja dibuat ringkas supaya enak dilihat dan bisa kalian baca ulang nanti. Penjelasan lengkap sama cerita contohnya bakal aku jelasin langsung di sini.",
    ],
    bridgeToNext:
      "Sebelum kita bahas istilah Web3 yang kedengarannya asing, kita mulai dulu dari sesuatu yang tiap pagi pasti kalian buka di HP.",
  },
  2: {
    slideId: 2,
    duration: "3 menit",
    analogy: "Seperti ngekos: kita isi kamarnya, tapi kuncinya tetap dipegang ibu kos",
    opening:
      "Coba ingat aplikasi yang tiap hari kalian buka. Instagram, TikTok, Mobile Legends, atau Spotify. Internet yang kita pakai sekarang itu disebut Web2.",
    paragraphs: [
      "Cara kerjanya gampang dibayangin kayak orang lagi ngekos. Kalian sudah capek-capek ngumpulin 50 ribu followers, nyimpan ratusan foto kenangan, atau beli skin game mahal-mahal. Rasanya memang kayak milik kita sendiri.",
      "Padahal aslinya, semua barang digital itu dititipkan di komputer besar milik satu perusahaan. Sama kayak kamar kos: selama kita nurut aturan dan bayar rutin, semuanya lancar-lancar aja.",
      "Tapi kendali penuhnya tetap di tangan pemilik kos. Sewaktu-waktu kalau sistem mereka salah deteksi, akun kena suspend, atau game-nya tiba-tiba tutup server, semua yang kita bangun bertahun-tahun bisa lenyap gitu aja.",
    ],
    interactionCue:
      "Klik tombol 'Kalau akun di-banned?' di kanan atas slide. Tunjuk visual gerbang server yang langsung terkunci dan barang digital di kiri yang otomatis terblokir.",
    bridgeToNext:
      "Dari masalah 'cuma numpang' inilah muncul ide baru: bisa tidak sih akun dan barang digital itu benar-benar kita pegang sendiri? Nah, di situlah Web3 masuk.",
  },
  3: {
    slideId: 3,
    duration: "3 menit",
    analogy: "Pindah rumah bawa koper dan kunci sendiri",
    opening:
      "Jadi kalau ditanya apa itu Web3 secara paling gampang: Web3 adalah cara baru berinternet di mana akun, followers, dan barang digitalmu benar-benar jadi milikmu sendiri.",
    paragraphs: [
      "Biar kebayang bedanya, coba lihat perbandingan di layar. Di internet sekarang, misalnya kamu sudah punya 100 ribu followers di TikTok, terus besok ada aplikasi video baru yang lebih keren. Pas kamu pindah ke aplikasi baru itu, followers kamu mulai dari nol lagi. Karena daftar followers itu nyangkut di server perusahaan lama.",
      "Nah, di Web3 konsepnya dibalik. Akun dan daftar followers kamu tidak dikunci di dalam satu aplikasi, tapi menempel ke kunci digital milikmu sendiri.",
      "Ibarat pindah rumah tapi bawa koper sendiri. Begitu kamu buka Aplikasi B pakai kuncimu yang sama, profil, 100 ribu followers, sampai item digitalmu langsung kebawa utuh. Tidak ada satu perusahaan pun yang bisa menahan datamu.",
    ],
    interactionCue:
      "Klik tombol 'Simulasi pindah aplikasi' di slide. Tunjuk sisi kiri (Web2 kembali ke 0) versus sisi kanan (Web3 langsung bawa 100.000 followers ke Aplikasi B).",
    bridgeToNext:
      "Sekarang pasti muncul pertanyaan wajar: kalau datanya tidak disimpan di komputer satu perusahaan, terus disimpannya di mana? Jawabannya adalah Blockchain.",
  },
  4: {
    slideId: 4,
    duration: "3 menit",
    analogy: "Buku kas kelas yang difotokopi dan dipegang semua anak sekelas",
    opening:
      "Banyak orang mengira Blockchain itu hal yang super rumit. Padahal ide dasarnya sangat sederhana: buku catatan bersama.",
    paragraphs: [
      "Bayangin di kelas kita ada uang kas Rp 50.000. Kalau buku kasnya cuma dipegang satu orang bendahara, ya bahaya. Kalau bendaharanya khilaf terus nambahin nol atau nyoret catatan, teman-teman lain susah ngecek benarnya.",
      "Sekarang bayangin kalau setiap kali ada yang bayar kas, catatannya langsung difotokopi ke seluruh anak sekelas. Jadi Komputer 1, Komputer 2, Komputer 3, sampai ribuan komputer di seluruh dunia pegang buku catatan yang isinya persis sama.",
      "Hasilnya? Tidak ada satu orang pun yang bisa diam-diam mengubah catatan semaunya. Karena begitu ada satu yang berbohong, ribuan salinan lainnya langsung jadi saksi.",
    ],
    interactionCue:
      "Klik tombol 'Coba curangi Komputer 2'. Ajak audiens melihat Komputer 2 berubah jadi Rp 50 juta tapi langsung kalah 2 lawan 1 dan ditolak oleh Komputer 1 dan 3.",
    bridgeToNext:
      "Oke, itu baru cara ngecek antar-komputer. Pertanyaan berikutnya: gimana caranya biar catatan lama yang sudah lewat kemarin-kemarin juga tidak bisa diutak-atik? Di sinilah asal nama Block-Chain.",
  },
  5: {
    slideId: 5,
    duration: "3 menit",
    analogy: "Nomor seri dan segel kuitansi yang saling mengunci",
    opening:
      "Kenapa sih namanya harus Block-Chain, bukan cuma database biasa? Coba kita pecah dua katanya: Block itu halaman catatan, Chain itu rantai.",
    paragraphs: [
      "Setiap kali ada sekumpulan transaksi baru, catatan itu dibungkus jadi satu halaman yang disebut Blok. Nah, setiap Blok otomatis punya kode segel unik yang dihitung dari isi di dalamnya. Di sini Blok 1 kodenya #A12, Blok 2 kodenya #B47.",
      "Yang bikin jenius adalah aturan sambungannya: Blok 2 wajib menuliskan kode segel milik Blok 1. Blok 3 wajib menyimpan kode segel milik Blok 2, yaitu #B47. Ibarat kuitansi yang segelnya dikaitkan ke nomor halaman sebelumnya.",
      "Jadi kalau ada orang iseng masuk ke masa lalu lalu mengubah isi Blok 2 dari 50 ribu jadi 50 juta, kode segel Blok 2 otomatis langsung berubah jadi #X99. Masalahnya, Blok 3 di depannya masih mencatat #B47. Langsung tidak cocok dan rantainya kelihatan putus seketika.",
    ],
    interactionCue:
      "Klik tombol 'Coba ubah isi Blok 2'. Tunjuk kode Blok 2 yang berubah ke #X99 dan rantai menuju Blok 3 yang langsung putus merah karena tidak cocok dengan #B47.",
    bridgeToNext:
      "Sampai sini kalian sudah paham apa itu Blockchain. Nah, sekarang kita luruskan satu salah paham yang paling sering kejadian di luar sana: bedanya Blockchain sama Crypto.",
  },
  6: {
    slideId: 6,
    duration: "3 menit",
    analogy: "Jalan tol dan kartu e-Toll",
    opening:
      "Kalau kalian ngobrol sama teman terus nyebut Blockchain, biasanya langsung dijawab: oh, main koin Crypto ya? Padahal keduanya beda banget.",
    paragraphs: [
      "Cara paling gampang buat ngebedainnya, bayangin jalan tol dan kartu e-Toll.",
      "Blockchain itu jalan tolnya. Dia adalah teknologi jalannya yang nyala 24 jam nonstop buat dilalui macam-macam kendaraan. Kendaraan yang lewat di atasnya bisa berupa pengiriman uang, tapi bisa juga dipakai untuk voting pemilihan ketua BEM, atau pengecekan keaslian ijazah kampus.",
      "Terus Crypto itu apanya? Crypto kayak Bitcoin atau ETH itu saldo di kartu e-Toll-nya. Dipakai buat bayar ongkos lewat supaya transaksi kita bisa melaju di atas jalan tol Blockchain tadi.",
      "Jadi ingat patokannya: Blockchain itu teknologinya, Crypto itu cuma salah satu alat bayar yang hidup di atasnya.",
    ],
    interactionCue:
      "Klik ketiga tombol switcher 'Kirim uang', 'Voting BEM', dan 'Cek ijazah' satu per satu sambil menunjukkan truk di atas jalan tol berganti muatan, sementara jalan tolnya tetap sama.",
    bridgeToNext:
      "Selain buat nyatat data biar tidak bisa dipalsukan, di atas jalan tol Blockchain ini kita juga bisa naruh program aturan otomatis. Namanya Smart Contract.",
  },
  7: {
    slideId: 7,
    duration: "3 menit",
    analogy: "Mesin minuman otomatis (Vending Machine)",
    opening:
      "Dengar kata Smart Contract kadang kedengaran kayak dokumen hukum pengacara. Padahal wujud aslinya lebih dekat sama mesin minuman otomatis di stasiun atau mall.",
    paragraphs: [
      "Coba perhatiin cara kerja vending machine. Di dalam mesin sudah ditanam satu aturan pasti: kalau ada orang masukin uang pas Rp 10.000, mesin wajib langsung keluarin minuman.",
      "Ada kasirnya tidak? Tidak ada. Mesinnya bisa lupa, bisa pilih kasih, atau bisa bawa kabur uang kita? Tidak bisa, karena aturannya sudah dikunci di dalam program.",
      "Nah, Smart Contract di Blockchain bekerja persis seperti itu. Aturan kesepakatan ditulis jadi kode program, lalu ditaruh di Blockchain. Begitu syarat terpenuhi, hasilnya jalan otomatis 24 jam.",
      "Contoh sehari-harinya gampang: kayak belanja online di mana uang otomatis cair ke penjual begitu resi paket terkonfirmasi sampai, atau voting organisasi di mana satu mahasiswa otomatis cuma bisa memilih satu kali.",
    ],
    interactionCue:
      "Klik tombol 'Masukkan Rp 10.000' di mesin minuman. Tunjuk botol minuman yang langsung keluar otomatis tanpa kasir.",
    bridgeToNext:
      "Sekarang mungkin kalian mikir: terus kalau aku pakai aplikasi Web3 nanti, apakah tampilannya penuh kode layar hitam kayak hacker? Ternyata tidak sama sekali.",
  },
  8: {
    slideId: 8,
    duration: "2,5 menit",
    analogy: "Restoran dapur tertutup versus open kitchen (dapur transparan)",
    opening:
      "Aplikasi yang berjalan di atas Blockchain biasa disebut dApp, atau aplikasi Web3. Kabar baiknya, tampilan luarnya tetap website atau aplikasi HP biasa yang akrab kalian pakai.",
    paragraphs: [
      "Biar gampang dibayangin, anggap aja kayak dua restoran. Meja makan di depannya sama-sama nyaman, menunya sama-sama gampang dipesan. Yang beda cuma dapurnya di belakang.",
      "Di website biasa atau Web2, kita masuk pakai Login Google, lalu semua proses dan data masuk ke dapur tertutup milik satu perusahaan. Kita tidak bisa lihat apa yang terjadi di dalam server mereka.",
      "Di aplikasi Web3, tombol masuknya diganti jadi 'Hubungkan Dompet'. Kita tidak perlu bikin akun email atau isi formulir panjang lagi. Dan dapurnya bersifat open kitchen: aturannya berjalan di Blockchain dan Smart Contract yang terbuka 24 jam.",
    ],
    bridgeToNext:
      "Tadi kita lihat tombolnya tulisannya 'Hubungkan Dompet'. Nah, dompet Web3 ini maksudnya apa? Apakah sama kayak GoPay atau OVO? Yuk kita bahas di slide berikutnya.",
  },
  9: {
    slideId: 9,
    duration: "3 menit",
    analogy: "Gantungan kunci loker bank, bukan dompet kulit penyimpan uang",
    opening:
      "Ini salah satu konsep yang paling sering bikin pemula salah paham, jadi penting banget kita luruskan pelan-pelan.",
    paragraphs: [
      "Namanya memang Web3 Wallet atau dompet digital, contoh aplikasinya MetaMask atau Rabby. Tapi cara kerjanya beda sama GoPay atau dompet kulit di saku celana kita.",
      "Di dompet kulit, kalau dompetnya jatuh atau hilang, ya uang di dalamnya ikut hilang. Di Web3 tidak begitu. Uang, token, atau sertifikat digital kita sebenarnya tidak pernah tersimpan di dalam memori HP atau aplikasi MetaMask.",
      "Semua asetmu tetap tersimpan aman di dalam loker jaringan Blockchain. Aplikasi dompet di HP atau browser itu fungsinya murni kayak gantungan kunci loker buat membuka akses dan tanda tangan persetujuan saat kamu mau kirim aset.",
      "Artinya apa? Kalau HP kamu rusak, hilang, atau laptop di-install ulang, asetmu di Blockchain sama sekali tidak hilang, selama kamu masih memegang kuncinya.",
    ],
    bridgeToNext:
      "Karena semuanya bergantung pada kunci tadi, sebelum bikin dompet Web3 pertama kali, ada dua benda penting yang wajib kamu kenali dan jangan sampai tertukar.",
  },
  10: {
    slideId: 10,
    duration: "3 menit",
    analogy: "Nomor rekening bank (boleh dibagi) versus kunci brankas rumah (rahasia mutlak)",
    opening:
      "Begitu nanti kalian bikin dompet Web3, cuma ada dua hal utama yang harus kalian ingat baik-baik.",
    paragraphs: [
      "Yang pertama di sebelah kiri adalah Alamat Dompet, biasanya diawali huruf 0x lalu angka acak panjang. Ini fungsinya persis kayak nomor rekening bank. Aman banget kalau mau kamu bagiin ke teman supaya mereka bisa kirim aset ke kamu. Catatannya cuma satu: karena Blockchain itu terbuka, siapa pun yang tahu alamat ini bisa melihat riwayat transaksinya.",
      "Yang kedua di sebelah kanan adalah 12 Kata Rahasia, atau sering disebut Seed Phrase. Contohnya 12 kata bahasa Inggris acak seperti apple, river, cloud, dan seterusnya.",
      "Ini adalah kunci master brankas kamu. Bedanya sama Instagram atau m-banking, di Web3 tidak ada kantor pusat dan tidak ada tombol Lupa Password. Jadi kalau 12 kata ini hilang, tidak ada yang bisa bantu balikin. Dan kalau sampai difoto, di-screenshot, atau dikasih ke orang lain, mereka bisa langsung menguras isi dompetmu dari mana saja.",
      "Ingat satu aturan emas: mentor, panitia, sampai CS resmi mana pun tidak akan pernah meminta 12 kata rahasiamu.",
    ],
    bridgeToNext:
      "Sedikit lagi kita bakal lihat langkah praktik gratisnya. Sebelum ke sana, ada tiga istilah kecil yang hampir pasti muncul di layar pas kalian mulai klik-klik nanti.",
  },
  11: {
    slideId: 11,
    duration: "2,5 menit",
    analogy: "Ongkos kirim paket, uang Monopoli, dan cek nomor resi",
    opening:
      "Supaya nanti pas praktik kalian tidak kaget lihat kata-kata bahasa Inggris baru di layar, cukup hafalin tiga istilah ini pakai analogi sehari-hari.",
    paragraphs: [
      "Pertama, Gas Fee. Anggap aja kayak ongkos kirim paket. Setiap kali kita kirim aset di Blockchain, ada ribuan komputer yang bantu memproses dan mencatat transaksi kita. Nah, Gas Fee itu ongkos kecil yang kita bayar ke jaringan supaya transaksi kita segera diproses.",
      "Kedua, Testnet. Bayangin kayak uang mainan Monopoli atau mode latihan di game sebelum main ranked. Di jaringan Testnet, cara kerjanya 100 persen sama persis seperti Blockchain asli, tapi uangnya mainan dan gratis. Jadi kalian bebas latihan salah klik tanpa takut kehilangan uang beneran.",
      "Ketiga, Block Explorer, contoh paling terkenalnya Etherscan. Ini persis kayak halaman cek resi paket JNE atau Shopee. Tinggal tempel kode transaksimu di sana, langsung kelihatan statusnya sudah terkirim, jam berapa masuknya, dan berapa ongkosnya.",
    ],
    bridgeToNext:
      "Nah, semua konsep dari awal sampai tiga istilah barusan paling cepat nempel kalau langsung dicoba sendiri selama 5 menit. Yuk kita lihat caranya di slide terakhir.",
  },
  12: {
    slideId: 12,
    duration: "2 menit",
    analogy: "Langsung praktik pakai uang mainan, 0 rupiah keluar",
    opening:
      "Biar semua materi hari ini tidak cuma lewat di telinga, kalian bisa langsung coba sendiri dalam lima menit tanpa keluar uang sepeser pun.",
    paragraphs: [
      "Langkah pertama, pasang ekstensi MetaMask atau Rabby di browser laptop, bikin dompet latihan baru, lalu biasakan catat 12 kata rahasianya di kertas, jangan di-screenshot.",
      "Langkah kedua, ganti jaringan dompetnya ke Testnet Sepolia. Kalau butuh saldo ETH mainan gratis buat latihan kirim-kiriman sama teman sebelah, langsung minta aja di grup WhatsApp UBIC nanti kita kirimkan.",
      "Langkah ketiga, setelah berhasil kirim 0,001 ETH mainan ke alamat temanmu, klik link bukti transaksinya buat buka Sepolia Etherscan. Di situ kalian bisa lihat langsung catatan transaksi pertama kalian sudah tercatat permanen di Blockchain.",
      "Kalau ada yang bingung atau masih penasaran gimana daleman teknisnya, langsung gabung grup WA UBIC dan kita lanjut diskusi bareng di sana. Terima kasih semuanya.",
    ],
  },
};
