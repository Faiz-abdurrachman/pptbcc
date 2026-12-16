# Study Jam Web3 (UBIC x HIMA Informatika)

Deck presentasi web interaktif untuk rangkaian **Study Jam Web3** kolaborasi **UBIC (UNU Blockchain Innovation Club)** dan **HIMA Informatika UNU Yogyakarta**.

Dibangun menggunakan **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, dan **Lucide React** dengan sistem desain **Luminous Glacial Liquid Glass** agar tetap kontras di proyektor ruang kelas maupun responsif di perangkat seluler.

## Daftar Deck

- **Deck Kickoff (`/kickoff`, 9 Slide):** Perkenalan komunitas UBIC (University Community Partner DevWeb3 Jogja), profil mentor, simulasi Web2 vs Web3 (`Saat Normal` vs `1 Server Mati`), jalur belajar 5 tahap, persiapan alat, dan checklist interaktif.
- **Deck Tahap Pondasi (`/`, 15 Slide):** Disusun memakai kerangka **4MAT (Why -> What -> How -> What If)** dan pendekatan **3Blue1Brown** (merakit mesin blockchain dari nol lewat teka-teki Buku Kas Tongkrongan):
  - **Simulasi Teka-Teki Buku Kas & 5 Salinan Node** (Slide 3-4) untuk merasakan akar masalah kepercayaan dan menemukan konsep *Node* secara intuitif.
  - **Live SHA-256 Playground** (Slide 5) memakai Web Crypto API (`crypto.subtle.digest`) langsung di browser dengan visual diff karakter dan persentase *Avalanche Effect*.
  - **Simulasi Rantai Blok & Mine Ulang** (Slide 6) yang membuktikan efek domino `Prev Hash` sebelum lanjut live demo di Anders Brownworth (`Block`, `Blockchain`, `Distributed`).
  - **Peta Besar Sejarah + Analogi Jalan Tol** (Slide 8), **Database vs. Blockchain + Trilemma** (Slide 9), **Cek Fakta Netralitas, MUI & OJK/BI** (Slide 10), **Keamanan Wallet & Testnet** (Slide 11-13), serta **Inspektor Struk Block Explorer** (Slide 14).
- **Navigasi Lengkap:** Ikhtisar Slide (`G`), scrubbable progress bar, Fullscreen (`F`), URL deep-link (`#slide-N`), serta touch drag swipe untuk tablet dan ponsel.

## Pintasan Keyboard

| Tombol | Aksi |
| :--- | :--- |
| `ArrowRight` / `Space` | Slide berikutnya |
| `ArrowLeft` | Slide sebelumnya |
| `G` | Buka / tutup Ikhtisar Slide |
| `F` | Mode Layar Penuh (Fullscreen) |
| `1` - `9`, `0` | Lompat cepat ke Slide 1-10 |
| `Home` / `End` | Slide pertama / terakhir |
| `Esc` | Tutup ikhtisar slide |

## Pengembangan Lokal

```bash
npm install
npm run dev
```

Buka `http://localhost:3000` (Tahap Pondasi) atau `http://localhost:3000/kickoff` (Kickoff).

## Build & Deploy ke Vercel

Proyek berjalan 100% statis/client-side tanpa API eksternal atau backend.

```bash
npm run lint
npm run build
```

Hubungkan repositori `https://github.com/Faiz-abdurrachman/pptbcc.git` pada dashboard Vercel untuk deployment otomatis.
