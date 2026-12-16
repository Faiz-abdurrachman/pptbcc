# Study Jam Web3 (UBIC x HIMA Informatika)

Deck presentasi web interaktif untuk rangkaian **Study Jam Web3** kolaborasi **UBIC (UNU Blockchain Innovation Club)** dan **HIMA Informatika UNU Yogyakarta**.

Dibangun menggunakan **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, dan **Lucide React** dengan sistem desain **Luminous Glacial Liquid Glass** agar tetap kontras di proyektor ruang kelas maupun responsif di perangkat seluler.

## Daftar Deck

- **Deck Kickoff (`/kickoff`, 9 Slide):** Perkenalan komunitas UBIC (University Community Partner DevWeb3 Jogja), profil mentor, simulasi Web2 vs Web3 (`Saat Normal` vs `1 Server Mati`), jalur belajar 5 tahap, persiapan alat, dan checklist interaktif.
- **Deck Tahap Pondasi (`/`, 14 Slide):** Alur sebab-akibat berbasis studi kasus kampus (`Kas Kelas` / `Voting BEM`):
  - **Live SHA-256 Playground** (Slide 7) memakai Web Crypto API (`crypto.subtle.digest`) langsung di browser dengan visual diff karakter dan persentase *Avalanche Effect*.
  - **Simulasi Rantai Blok & Mine Ulang** (Slide 8) yang membuktikan efek domino `Prev Hash` sebelum lanjut live demo di Anders Brownworth (`Block`, `Blockchain`, `Distributed`).
  - **Diagram Analogi Jalan Tol** (Slide 3), **Blockchain Trilemma Interaktif** (Slide 6), **Konsep Web3 Wallet & Keamanan Seed Phrase** (Slide 10-11), dan **Inspektor Struk Block Explorer** (Slide 13).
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
