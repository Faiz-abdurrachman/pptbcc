# Study Jam Web3 (UBIC x HIMA Informatika)

Deck presentasi web interaktif untuk rangkaian **Study Jam Web3** kolaborasi **UBIC (UNU Blockchain Innovation Club)** dan **HIMA Informatika UNU Yogyakarta**.

Dibangun menggunakan **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, dan **Lucide React** dengan sistem desain **Luminous Glacial Liquid Glass** agar tetap kontras di proyektor ruang kelas maupun responsif di perangkat seluler.

## Daftar Deck

- **Deck Kickoff (`/kickoff`, 9 Slide):** Perkenalan komunitas UBIC (University Community Partner DevWeb3 Jogja), profil mentor, simulasi Web2 vs Web3 (`Saat Normal` vs `1 Server Mati`), jalur belajar 5 tahap, persiapan alat, dan checklist interaktif.
- **Deck Tahap Pondasi (`/`, 13 Slide):** Alur seimbang Web3 dan Blockchain dengan kerangka **Mitos -> WHAT -> WHY -> HOW**:
  - **WHAT (Slide 3-5):** Evolusi Web1 -> Web2 -> Web3, Blockchain vs. Crypto (Analogi Jalan Tol + kasus kampus), dan anatomi aplikasi Web3 (dApp: Frontend + Wallet + Smart Contract).
  - **WHY (Slide 6-7):** Masalah kepercayaan 1 admin (simulasi interaktif), Aturan Emas Database vs. Blockchain, serta Cek Fakta Netralitas, MUI 2021, OJK/BI, dan peluang anak IT.
  - **HOW (Slide 8-13):** Live SHA-256 Playground, simulasi Rantai Blok + Mine Ulang + Anders Brownworth + Node/PoW/PoS/Gas, Web3 Wallet & Keamanan Seed Phrase, Praktek kirim 0.001 ETH Sepolia, Bedah Struk Block Explorer, dan jembatan ke `KasKelas.sol`.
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
