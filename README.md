# Study Jam Blockchain — Day 1 (Informatika Angkatan 2026)

Deck presentasi web interaktif untuk sesi **Study Jam Blockchain — Day 1**: *"Bongkar Mitos Crypto, Pondasi Web3, dan Mesin di Balik Blockchain"*.

Dibangun menggunakan **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, dan **Lucide React** dengan sistem desain **Luminous Glacial Liquid Glass** agar tetap kontras di proyektor ruang kelas maupun responsif di perangkat seluler.

## Fitur Utama

- **Deck Kickoff (`/kickoff`)** — 9 slide minimalis khusus presentasi online kolaborasi **UBIC × HIMA Informatika** & mentor **Faiz Abdurrachman**: perkenalan komunitas (partner **DevWeb3 Jogja**), profil mentor, Web2 vs Web3 interaktif, jalur belajar 5 tahap, alat praktek, dan checklist + grup WA/IG.
- **Deck Day 1 (`/`, 17 Slide Interaktif)** sesuai kurikulum `blueprint-day1.md` (120 menit), termasuk pengenalan Web3 Wallet dan Kamus Istilah Praktek sebelum sesi MetaMask.
- **Live SHA-256 Playground** (Slide 11) menggunakan Web Crypto API (`crypto.subtle.digest`) secara langsung di browser dengan visual diff karakter dan persentase *Avalanche Effect*.
- **Inspektor Block Explorer Interaktif** (Slide 16) yang menghubungkan setiap kolom struk transaksi Sepolia/Basescan ke teori Day 1.
- **Sakelar Perbandingan Database vs. Blockchain** (Slide 6), **Segitiga Blockchain Trilemma Interaktif** (Slide 9), **5 Konsep Inti Analogi Kampus** (Slide 10), **Pratinjau Efek Domino** (Slide 13), dan **Kamus Istilah Web3** (Slide 14).
- **Mentor Speaker Notes Drawer (`N`)** berisi naskah pegangan mentor, alokasi waktu, target pemahaman, dan tips panggung lengkap untuk setiap slide.
- **Ikhtisar 17 Slide (`G`)**, **Scrubbable Progress Bar**, **Fullscreen (`F`)**, serta **Touch Drag Swipe** responsif untuk tablet dan ponsel.

## Pintasan Keyboard

| Tombol | Aksi |
| :--- | :--- |
| `ArrowRight` / `Space` | Slide berikutnya |
| `ArrowLeft` | Slide sebelumnya |
| `G` | Buka / tutup Ikhtisar 17 Slide |
| `N` | Buka / tutup Catatan Mentor (Speaker Notes) |
| `F` | Mode Layar Penuh (Fullscreen) |
| `1` – `9`, `0` | Lompat cepat ke Slide 1–10 |
| `Home` / `End` | Slide pertama / terakhir |
| `Esc` | Tutup modal / drawer |

## Pengembangan Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` di browser.

## Build & Deploy ke Vercel

Proyek berjalan 100% statis/client-side tanpa API eksternal atau backend.

```bash
npm run lint
npm run build
```

Hubungkan repositori `https://github.com/Faiz-abdurrachman/pptbcc.git` pada dashboard Vercel untuk deployment otomatis tanpa konfigurasi tambahan.
