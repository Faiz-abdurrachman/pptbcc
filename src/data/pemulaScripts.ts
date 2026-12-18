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
    analogy: "Belajar dari sejarah web sungguhan, definisi, analogi, sampai studi kasus nyata",
    opening:
      "Halo semuanya, santai dulu ya. Hari ini kita bakal kenalan sama Web3 dan Blockchain benar-benar dari awal banget, bukan cuma teori di awang-awang.",
    paragraphs: [
      "Di slide-slide hari ini kita bakal lihat tampilan website sungguhan dari era Web1, Web2, sampai Web3 yang bisa langsung kalian klik sendiri nanti.",
      "Terus setiap kali kita bahas satu istilah baru, kita selalu pasangkan dengan analogi sehari-hari dan studi kasus kejadian nyata di Indonesia maupun dunia supaya langsung kebayang.",
      "Tampilan di layar sengaja dibuat simpel dan lega. Cerita lengkap sama detail contohnya bakal aku jelasin langsung sambil kita jalan.",
    ],
    bridgeToNext:
      "Yuk kita mundur dulu ke wujud asli internet paling pertama di tahun 1991, yaitu Web1.",
  },
  2: {
    slideId: 2,
    duration: "2 menit",
    analogy: "Seperti koran pagi atau brosur di papan pengumuman kampus",
    opening:
      "Yang kalian lihat di sebelah kiri layar ini adalah capture asli website resmi Space Jam tahun 1996 yang sampai sekarang masih hidup utuh dengan grafis retro-nya.",
    paragraphs: [
      "Sifatnya benar-benar satu arah seperti brosur atau papan pengumuman di lorong kampus. Meskipun sudah punya gambar dan tombol planet warna-warni, coba perhatikan: tidak ada tombol login, tidak ada kolom komentar, dan kita tidak bisa upload apa pun.",
      "Sebagai trivia seru, di sebelah kanan juga ada link website pertama di dunia dari CERN tahun 1991. Kalau nanti kalian buka dan kaget kok cuma teks polos tanpa warna, itu bukan rusak ya, tapi karena di tahun 1991 bahasa CSS memang belum diciptakan (CSS baru lahir Desember 1996).",
    ],
    interactionCue:
      "Opsional: klik 'Buka asli' pada frame spacejam.com/1996 untuk menunjukkan langsung website Web1 sungguhan ke audiens.",
    bridgeToNext:
      "Karena cuma bisa baca itu terasa pasif, internet masuk ke babak kedua di mana kita semua bisa ikut bikin konten, yaitu Web2.",
  },
  3: {
    slideId: 3,
    duration: "2,5 menit",
    analogy: "Seperti kamar kos: kita isi kamarnya, tapi kuncinya tetap dipegang ibu kos",
    opening:
      "Nah, ini wujud asli Web2 yang tiap hari kita pakai. Contoh di kiri adalah capture asli YouTube channel 3Blue1Brown yang punya 8,84 juta subscribers.",
    paragraphs: [
      "Bandingin sama Web1 tadi: di Web2 sekarang ada tombol Sign In, ada Subscribe, bisa upload video, bisa komen, dan bangun jutaan audiens. Kita tidak cuma baca, tapi juga bisa menulis dan berkarya.",
      "Cuma ada satu kenyataan di balik kenyamanannya: semua data akun dan subscribers itu dititipkan di server milik satu perusahaan. Persis kayak ngekos, kita yang capek ngisi kamar tapi kuncinya tetap dipegang pemilik kos.",
      "Kasus nyatanya pernah kejadian waktu aplikasi Vine ditutup tahun 2017: jutaan kreator kehilangan akun dan komunitasnya dalam sekejap karena tidak bisa dibawa pindah.",
    ],
    interactionCue:
      "Klik tombol 'Kalau akun di-banned?' di kanan atas. Tunjuk layar YouTube yang langsung terkunci merah karena akses ditutup pemilik server.",
    bridgeToNext:
      "Web1 cuma Baca. Web2 bisa Baca dan Tulis, tapi masih numpang. Dari situlah muncul babak ketiga internet: Web3.",
  },
  4: {
    slideId: 4,
    duration: "2,5 menit",
    analogy: "Pindah rumah bawa koper dan kunci sendiri",
    opening:
      "Sekarang masuk ke babak ketiga: Web3. Di sebelah kiri ada capture asli proyek sosial media Web3 sungguhan bernama Hey.xyz yang tampilannya persis seperti Twitter atau X.",
    paragraphs: [
      "Lihat menu di sebelah kirinya: ada Home, Search, Communities, Create Post, tapi juga ada menu Wallet, dan di postingannya tertulis 'Your tokens stay in your own wallet.' Artinya profil, postingan, dan followers kamu tersimpan di dompetmu sendiri lewat protokol Lens, bukan dikunci satu perusahaan.",
      "Di sebelah kanan kita lihat simulasi bedanya: di Web2 kalau kamu punya 100 ribu followers di TikTok lalu pindah ke aplikasi baru, kamu mulai dari 0 lagi.",
      "Di Web3, identitas dan daftar followers menempel pada kunci pribadimu sendiri kayak koper yang kamu bawa saat pindah rumah.",
    ],
    interactionCue:
      "Klik tombol 'Simulasi pindah aplikasi' di kanan atas. Tunjuk Web2 yang balik ke 0 versus Web3 yang membawa 100.000 followers utuh ke Aplikasi B.",
    bridgeToNext:
      "Tapi mungkin kalian bertanya: emang kenapa sih kalau semuanya dititipkan ke satu server pusat aja? Yuk kita lihat risiko utamanya.",
  },
  5: {
    slideId: 5,
    duration: "2 menit",
    analogy: "Bendahara pegang 1 buku kas sendirian vs jaringan bersama",
    opening:
      "Secara teknis, ketergantungan ke satu server pusat itu punya satu kelemahan fatal yang disebut satu titik kegagalan.",
    paragraphs: [
      "Lihat gambar di sebelah kiri: semua pengguna terhubung ke satu admin pusat. Selama server itu aman dan jujur, semua kelihatan lancar.",
      "Tapi begitu satu titik pusat itu mati, kena serangan, atau curang, seluruh pengguna di sekelilingnya ikut lumpuh serentak.",
      "Bandingkan sama gambar di sebelah kanan: di jaringan bersama tanpa satu bos tunggal, kalau 1 komputer mati pun, komputer lainnya tetap menjaga layanan tetap hidup.",
    ],
    interactionCue:
      "Klik tombol 'Kalau pusat bermasalah?'. Tunjuk sisi kiri lumpuh semua versus sisi kanan tetap jalan normal meski 1 komputer mati.",
    bridgeToNext:
      "Biar kalian tidak mengira ini cuma cerita teori di gambar, yuk kita lihat dua kejadian nyata yang benar-benar mengguncang Indonesia dan dunia.",
  },
  6: {
    slideId: 6,
    duration: "2,5 menit",
    analogy: "Bukti nyata saat satu server pusat bermasalah: Indonesia & global",
    opening:
      "Dua kejadian di layar ini bukti nyata apa yang terjadi kalau ratusan layanan atau miliaran orang bergantung ke satu pusat.",
    paragraphs: [
      "Kasus pertama sangat dekat sama kita sebagai mahasiswa Indonesia: insiden Pusat Data Nasional Sementara 2 di Surabaya bulan Juni 2024. Begitu satu pusat data itu diserang ransomware Brain Cipher, dampaknya langsung merembet ke 282 instansi sekaligus.",
      "Antrean imigrasi di bandara harus dicek manual, dan portal KIP Kuliah mahasiswa ikut terganggu sampai pendaftar baru harus klaim ulang akun dan unggah ulang dokumen.",
      "Kasus kedua di tingkat dunia: tanggal 4 Oktober 2021, satu kesalahan pengaturan router di pusat data Meta bikin WhatsApp, Instagram, dan Facebook mati bareng selama 6 sampai 7 jam buat 3,5 miliar pengguna dunia.",
      "Dari kejadian nyata seperti inilah kita paham kenapa ide jaringan tanpa satu bos pusat jadi penting banget.",
    ],
    bridgeToNext:
      "Nah, teknologi apa yang dipakai supaya data tidak dikuasai satu pusat lagi? Jawabannya Blockchain. Kita lihat definisinya dulu.",
  },
  7: {
    slideId: 7,
    duration: "2 menit",
    analogy: "Definisi aslinya: pencatatan data terdistribusi di ribuan komputer",
    opening:
      "Secara definisi, Blockchain adalah sistem pencatatan data bersama yang salinannya disimpan dan dicocokkan secara otomatis oleh ribuan komputer sekaligus.",
    paragraphs: [
      "Perhatikan tiga komputer di layar: Komputer 1, Komputer 2, dan Komputer 3 memegang catatan yang persis sama. Di dunia nyata seperti jaringan Ethereum atau Bitcoin, jumlah komputernya mencapai ribuan di seluruh dunia.",
      "Karena semuanya saling mencocokkan salinannya terus-menerus, tidak ada satu pihak pun yang bisa mengubah catatan secara diam-diam.",
    ],
    interactionCue:
      "Klik tombol 'Coba curangi Komputer 2'. Tunjuk Komputer 2 yang mengubah angkanya sendiri jadi Rp 50 juta lalu langsung kalah suara 2 lawan 1 dan ditolak.",
    bridgeToNext:
      "Biar makin gampang dibayangin plus langsung praktik di aplikasi kas sungguhan, kita lanjut ke slide analogi dan studi kasus Blockchain.",
  },
  8: {
    slideId: 8,
    duration: "4 menit",
    analogy: "Buku kas difotokopi sekelas + demo aplikasi kas nyata Web2 vs Web3",
    opening:
      "Kalau dianalogikan di kehidupan sehari-hari, Blockchain itu persis seperti buku kas kelas yang difotokopi ke seluruh anak sekelas.",
    paragraphs: [
      "Cara lama di kiri: buku kas cuma dipegang satu bendahara, jadi kalau angkanya dicoret diam-diam, teman lain tidak tahu. Cara Blockchain di kanan: setiap transaksi langsung difotokopi ke Buku Ani, Budi, Sari, dan Dito.",
      "Di bawah ada tiga bukti nyata lengkap dengan link resminya: PBB (UN WFP Building Blocks) menyalurkan bantuan ke 1 juta lebih pengungsi tiap bulan, kampus MIT lewat situs resmi registrar.mit.edu sejak 2017 menerbitkan ijazah digital Blockcerts yang bukti hash-nya ditanam ke Blockchain, dan jaringan Bitcoin yang menyala nonstop sejak Januari 2009.",
      "Biar kalian tidak cuma membayangkan, klik tombol biru 'Buka Aplikasi Kas Nyata' di kanan atas. Di situ kita punya aplikasi pencatatan keuangan Web2 dan Web3 sungguhan berdampingan untuk diuji langsung.",
    ],
    interactionCue:
      "Klik 'Buka Aplikasi Kas Nyata' di kanan atas: demo ubah angka diam-diam + matikan server di Web2, lalu bandingkan dengan segel SHA-256, Curangi Node 1, dan Matikan Node 1 di Web3.",
    bridgeToNext:
      "Sekarang kalian sudah merasakan sendiri bedanya di aplikasi nyata. Pertanyaan berikutnya: kenapa sih namanya harus Block-Chain?",
  },
  9: {
    slideId: 9,
    duration: "2 menit",
    analogy: "Nomor seri dan segel kuitansi yang saling mengunci",
    opening:
      "Nama Block-Chain berasal dari dua kata sederhana: Block itu halaman catatan transaksi, dan Chain adalah rantai penguncinya.",
    paragraphs: [
      "Setiap Blok otomatis punya kode segel unik dari isinya. Di sini Blok 1 kodenya #A12, Blok 2 kodenya #B47.",
      "Yang membuatnya sangat aman adalah setiap Blok baru wajib menyalin segel milik Blok sebelumnya. Jadi Blok 3 menyimpan #B47 milik Blok 2, persis seperti nomor seri kuitansi yang saling mengunci.",
      "Kalau ada orang mencoba mengubah isi Blok 2 dari 50 ribu jadi 50 juta, segel Blok 2 langsung berubah jadi #X99. Karena Blok 3 masih mencatat #B47, rantainya langsung ketahuan putus seketika.",
    ],
    interactionCue:
      "Klik tombol 'Coba ubah isi Blok 2'. Tunjuk kode #X99 dan rantai merah yang langsung putus menuju Blok 3.",
    bridgeToNext:
      "Sampai sini kalian paham banget cara kerja Blockchain. Sekarang kita luruskan satu salah paham paling umum: bedanya Blockchain sama Crypto.",
  },
  10: {
    slideId: 10,
    duration: "2,5 menit",
    analogy: "Jalan tol dan kartu e-Toll",
    opening:
      "Banyak orang mengira belajar Blockchain berarti belajar trading koin Crypto. Padahal keduanya beda, dan analogi paling pas adalah jalan tol dan kartu e-Toll.",
    paragraphs: [
      "Blockchain adalah jalan tolnya: teknologi jalannya yang menyala 24 jam. Di atas jalan ini bisa lewat macam-macam kebutuhan, mulai dari kirim uang, voting BEM, sampai cek ijazah.",
      "Sementara Crypto seperti Bitcoin atau ETH adalah saldo di kartu e-Toll-nya, yang dipakai untuk membayar biaya lewat supaya transaksi bisa berjalan di jalan tol Blockchain tadi.",
      "Jadi ingat patokannya: Blockchain itu teknologinya, Crypto cuma alat bayar di atasnya.",
    ],
    interactionCue:
      "Klik ketiga tombol switcher 'Kirim uang', 'Voting BEM', dan 'Cek ijazah' sambil menunjuk muatan truk berganti di jalan tol yang sama.",
    bridgeToNext:
      "Selain mencatat data, di atas jalan tol Blockchain kita bisa menaruh program aturan otomatis bernama Smart Contract. Kita lihat definisinya dulu.",
  },
  11: {
    slideId: 11,
    duration: "2,5 menit",
    analogy: "Kode aturan Jika-Maka yang terkunci di Blockchain + bukti kode WETH9.sol asli",
    opening:
      "Secara definisi, Smart Contract adalah program komputer berbentuk aturan Jika-Maka yang disimpan permanen di jaringan Blockchain.",
    paragraphs: [
      "Alurnya selalu terdiri dari tiga tahap: syarat masuk yang disepakati di awal, pengecekan otomatis oleh kode program di Blockchain, lalu eksekusi hasil secara pasti begitu syarat terpenuhi.",
      "Kalau kalian penasaran bentuk asli Smart Contract yang sudah berjalan di Blockchain Ethereum itu kayak gimana, klik tab 'Kode SC Asli di Blockchain' di kanan atas.",
      "Di situ kita lihat langsung capture kode Solidity asli bernama WETH9.sol yang sudah aktif sejak 2017 dan mengelola miliaran dolar ETH otomatis, lengkap dengan link Etherscan untuk WETH9 dan Uniswap V2 Router yang bisa kalian baca sendiri baris demi baris.",
    ],
    interactionCue:
      "Klik tab 'Kode SC Asli di Blockchain' di pojok kanan atas untuk menunjukkan wujud asli kode Solidity WETH9.sol yang terbuka dan terkunci di Ethereum.",
    bridgeToNext:
      "Biar definisi program Jika-Maka tadi langsung nempel, yuk lihat analogi sehari-harinya beserta studi kasus nyata Smart Contract.",
  },
  12: {
    slideId: 12,
    duration: "2,5 menit",
    analogy: "Mesin minuman otomatis + studi kasus nyata Uniswap & asuransi pesawat",
    opening:
      "Analogi Smart Contract paling gampang di dunia nyata adalah mesin minuman otomatis atau vending machine.",
    paragraphs: [
      "Begitu kamu masukkan uang pas Rp 10.000, minuman langsung keluar tanpa kasir, tanpa pilih kasih, dan tidak bisa diakali.",
      "Di dunia nyata, Smart Contract sudah berjalan setiap hari. Contoh pertamanya Uniswap sejak 2018: tempat tukar aset digital otomatis 24 jam tanpa kasir atau kantor cabang.",
      "Contoh kedua, asuransi keterlambatan pesawat otomatis seperti AXA Fizzy dan Etherisc: begitu data radar penerbangan mencatat pesawat telat, Smart Contract langsung transfer ganti rugi otomatis tanpa perlu isi formulir klaim ribet.",
    ],
    interactionCue:
      "Klik tombol 'Masukkan Rp 10.000' di mesin minuman. Tunjuk botol yang langsung muncul di kotak ambil secara otomatis.",
    bridgeToNext:
      "Sekarang kita sudah punya Blockchain dan Smart Contract. Terus wujud aplikasinya saat kita buka di browser kayak gimana? Yuk lihat definisi dan tampilan asli dApp.",
  },
  13: {
    slideId: 13,
    duration: "2,5 menit",
    analogy: "Definisi dApp + capture asli website Uniswap",
    opening:
      "Aplikasi yang berjalan di atas Blockchain disebut dApp atau Aplikasi Web3. Kabar baiknya, tampilan depannya tetap website biasa yang akrab di mata.",
    paragraphs: [
      "Di diagram arsitektur ini kalian bisa lihat bedanya: website Web2 masuk pakai Login Google ke server 1 perusahaan, sedangkan dApp masuk pakai tombol Hubungkan Dompet ke Blockchain dan Smart Contract.",
      "Biar kalian tidak cuma bayangin gambarnya, coba kita ganti tab ke kanan untuk lihat capture asli dari salah satu dApp terbesar di dunia, yaitu Uniswap.",
      "Lihat tampilannya di app.uniswap.org: rapi, modern, dan bersih banget seperti aplikasi finansial biasa. Bedanya tidak ada tombol daftar email atau KTP, cukup sambungkan dompet Web3 dan semuanya dieksekusi Smart Contract 24 jam.",
    ],
    interactionCue:
      "Klik tab 'Contoh Web Asli (Uniswap)' di pojok kanan atas slide supaya audiens melihat langsung capture asli app.uniswap.org.",
    bridgeToNext:
      "Biar makin kebayang perbedaan daleman Web2 dan dApp di kehidupan sehari-hari, coba lihat analogi dua restoran di slide berikutnya.",
  },
  14: {
    slideId: 14,
    duration: "1,5 menit",
    analogy: "Restoran dapur tertutup versus open kitchen (dapur transparan)",
    opening:
      "Analogi dunia nyata untuk dApp gampang banget: bandingkan restoran dapur tertutup dengan restoran open kitchen.",
    paragraphs: [
      "Ruang makannya di depan sama-sama nyaman dan gampang pesan menu. Itu ibarat tampilan website-nya.",
      "Bedanya ada di pembatas dapur: di Web2 ada tembok tertutup, jadi kita hanya bisa percaya ke server perusahaan. Di dApp atau Web3, pembatasnya dinding kaca transparan sehingga siapa pun bisa melihat aturan dan proses di belakangnya secara terbuka.",
    ],
    bridgeToNext:
      "Tadi di dApp tombol masuknya adalah Hubungkan Dompet. Nah, apa sih sebenarnya definisi Web3 Wallet itu?",
  },
  15: {
    slideId: 15,
    duration: "1,5 menit",
    analogy: "Definisi aslinya: aplikasi pengelola kunci akses menuju aset di Blockchain",
    opening:
      "Secara definisi, Web3 Wallet seperti MetaMask atau Rabby adalah aplikasi pengelola kunci digital untuk membuka akses aplikasi Web3 dan menyetujui transaksi.",
    paragraphs: [
      "Hal terpenting yang wajib dicatat dari diagram ini: aplikasi di HP atau browser kalian hanya memegang kunci aksesnya saja.",
      "Semua saldo, token, dan sertifikat digitalmu tetap tersimpan aman di jaringan Blockchain di sebelah kanan, bukan di dalam memori HP.",
    ],
    bridgeToNext:
      "Supaya tidak pernah tertukar sama dompet biasa atau GoPay, yuk lihat analoginya di dunia nyata di slide berikutnya.",
  },
  16: {
    slideId: 16,
    duration: "2 menit",
    analogy: "Dompet kulit di kantong vs gantungan kunci loker bank",
    opening:
      "Di dunia nyata, bedakan antara dompet kulit di kantong celana dengan gantungan kunci loker bank.",
    paragraphs: [
      "Kalau dompet kulit jatuh atau hilang, uang kertas di dalamnya ikut lenyap karena wadah dan uangnya menyatu.",
      "Web3 Wallet tidak begitu, tapi persis seperti kunci loker bank. Uang dan asetmu ada di gedung loker Blockchain. Jadi kalau HP kamu rusak atau hilang, kamu tinggal beli HP baru, masukkan kunci cadanganmu, dan seluruh asetmu tetap utuh 100 persen.",
    ],
    interactionCue:
      "Klik tombol 'Kalau HP rusak atau hilang?'. Tunjuk sisi kiri uang ikut lenyap versus sisi kanan loker Blockchain tetap utuh 100%.",
    bridgeToNext:
      "Karena segalanya bergantung pada kunci tadi, sebelum bikin dompet Web3 pertama kali, kenali dua benda penting di dalam dompetmu plus satu kisah nyata paling mahal di sejarah crypto.",
  },
  17: {
    slideId: 17,
    duration: "3 menit",
    analogy: "Nomor rekening vs kunci brankas + kasus nyata 8.000 BTC James Howells",
    opening:
      "Di dalam dompet Web3, cukup kenali dua hal ini dan jangan sampai tertukar.",
    paragraphs: [
      "Sebelah kiri adalah Alamat Dompet yang diawali 0x. Ini fungsinya persis seperti nomor rekening bank: aman dibagikan ke teman supaya bisa dikirimi aset, cuma ingat riwayatnya terbuka di jaringan.",
      "Sebelah kanan adalah 12 Kata Rahasia atau Seed Phrase. Ini kunci brankas utamamu. Karena di Web3 tidak ada kantor pusat, tidak ada tombol Lupa Password. Catat rapi di kertas, jangan pernah difoto atau dikirim ke siapa pun.",
      "Lihat studi kasus nyata di bagian bawah layar: James Howells, seorang insinyur IT di Inggris. Tahun 2013 hard disk berisi kunci 8.000 Bitcoin miliknya tak sengaja terbuang ke tempat pembuangan sampah di Newport.",
      "Sampai hari ini 8.000 Bitcoin senilai ratusan juta dolar itu masih terlihat utuh di Blockchain, tapi permanen tidak bisa dibuka karena tidak ada CS atau tombol Lupa Password. Bahkan gugatan hukumnya untuk menggali TPA resmi ditolak pengadilan Inggris bulan Januari 2025.",
    ],
    bridgeToNext:
      "Sekarang semua potongan materinya sudah lengkap dan nyata banget. Yuk kita lihat apa yang terjadi dari awal sampai akhir pas kamu klik tombol Kirim.",
  },
  18: {
    slideId: 18,
    duration: "2 menit",
    analogy: "Kirim paket lewat kurir sampai keluar nomor resi",
    opening:
      "Biar seluruh konsep tadi menyatu jadi satu gambaran utuh, ini empat langkah yang terjadi setiap kali kamu klik tombol Kirim di Web3, persis kayak kirim paket.",
    paragraphs: [
      "Langkah pertama, tempel alamat 0x temanmu dan nominalnya seperti menulis alamat penerima.",
      "Langkah kedua, dompet meminta persetujuan tanda tangan kunci plus sedikit ongkos kirim bernama Gas Fee.",
      "Langkah ketiga, transaksi dikirim ke ribuan komputer jaringan Blockchain untuk dicatat dan disegel ke Blok baru.",
      "Langkah keempat, terbit bukti struk permanen yang bisa dicek terbuka di Block Explorer, sama seperti mengecek nomor resi paket.",
    ],
    interactionCue:
      "Klik tombol 'Simulasi kirim 0.001 ETH' bertahap sampai Langkah 4 sambil menunjuk kotak yang menyala berurutan.",
    bridgeToNext:
      "Barusan kita ketemu kata Gas Fee dan Block Explorer, plus nanti kita bakal latihan pakai Testnet. Biar hafal di luar kepala, ini ringkasan tiga istilahnya.",
  },
  19: {
    slideId: 19,
    duration: "1,5 menit",
    analogy: "Ongkos kirim paket, uang Monopoli, dan cek nomor resi",
    opening:
      "Sebelum langsung praktik, cukup hafalkan tiga istilah yang pasti muncul di layar lewat padanan sehari-harinya.",
    paragraphs: [
      "Gas Fee ibarat ongkos kirim paket untuk membayar jaringan yang memproses transaksi kita.",
      "Testnet ibarat uang mainan Monopoli atau mode latihan di game: cara kerjanya sama persis dengan Blockchain asli tapi 100 persen gratis.",
      "Block Explorer seperti Etherscan persis kayak halaman cek resi paket untuk mengecek bukti pengirimanmu sudah resmi masuk.",
    ],
    bridgeToNext:
      "Sekarang semua teori, bukti web asli, sampai studi kasus nyatanya sudah beres. Tinggal satu langkah terakhir: coba sendiri dalam lima menit gratis.",
  },
  20: {
    slideId: 20,
    duration: "2 menit",
    analogy: "Praktik pakai uang mainan + uji langsung di Lab Aplikasi Kas",
    opening:
      "Supaya semua materi hari ini benar-benar nempel, yuk coba langsung dalam lima menit tanpa keluar uang sepeser pun.",
    paragraphs: [
      "Langkah pertama, pasang MetaMask atau Rabby di browser, buat dompet latihan baru, dan biasakan catat 12 kata rahasianya di kertas.",
      "Langkah kedua, aktifkan jaringan Testnet Sepolia yang gratis, minta saldo ETH mainan di grup WA UBIC, lalu coba hubungkan MetaMask langsung ke Lab Aplikasi Kas Web2 vs Web3 di tombol bawah untuk mencatat transaksi permanen ke Sepolia.",
      "Langkah ketiga, buka link bukti transaksinya di Sepolia Etherscan untuk melihat langsung catatan transaksi pertamamu di Blockchain.",
      "Kalau ada pertanyaan atau mau lanjut ngulik sisi teknis lebih dalam bareng komunitas, langsung gabung grup WA UBIC. Terima kasih semuanya.",
    ],
  },
};
