# Study Jam Web3 (UBIC x HIMA Informatika)

Deck presentasi web interaktif untuk rangkaian **Study Jam Web3** kolaborasi **UBIC (UNU Blockchain Innovation Club)** dan **HIMA Informatika UNU Yogyakarta**.

Dibangun menggunakan **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, **Framer Motion**, dan **Lucide React** dengan sistem desain **Luminous Glacial Liquid Glass** agar tetap kontras di proyektor ruang kelas maupun responsif di perangkat seluler.

## Daftar Deck

- **Deck Kickoff (`/kickoff`, 9 Slide):** Perkenalan komunitas UBIC (University Community Partner DevWeb3 Jogja), profil mentor, simulasi Web2 vs Web3 (`Saat Normal` vs `1 Server Mati`), jalur belajar 5 tahap, persiapan alat, dan checklist interaktif.
- **Deck Tahap Pondasi (`/`, 22 Slide Minimalis, 1 Slide = 1 Ide):** Alur storytelling berurutan **Mitos -> WHAT -> WHY -> HOW** agar tiap konsep dibahas satu per satu dengan lega tanpa bertumpuk:
  - **Pembukaan & Mitos (Slide 1-2):** Cover Web3 & Blockchain + Trader vs. Builder.
  - **01 WHAT (Slide 3-7):** Web1 & Web2 -> Web3 (Read-Write-Own) -> Blockchain vs. Crypto (Jalan Tol) -> Bitcoin ke Ethereum -> Anatomi Aplikasi Web3 (dApp).
  - **02 WHY (Slide 8-11):** Masalah 1 Admin Curang -> Database Biasa vs. Web3 -> Cek Fakta Netralitas, MUI & OJK/BI -> Peluang Anak Informatika.
  - **03 HOW (Slide 12-22):** Node (5 Buku) -> Live SHA-256 -> Rantai Blok & Anders Brownworth -> PoW vs. PoS -> Gas Fee -> Web3 Wallet -> Keamanan Seed Phrase -> Testnet & Faucet -> Praktek Kirim 0.001 ETH -> Bedah Block Explorer -> Penutup & `KasKelas.sol`.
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
