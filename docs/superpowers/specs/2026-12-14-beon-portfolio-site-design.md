# Design: Website portofolio "Beon Animation Workflow"

Tanggal: 2026-12-14
Status: draf, menunggu ACC user

## 1. Maksud dan alasan

Website portofolio pribadi milik siswa PKL Beon Intermedia. Website ini memamerkan workflow produksi animasi berbasis AI (Claude Code + Remotion) yang ia bangun di Beon: 7 skill style animasi dan 3 skill brand.

- Pembaca: guru pembimbing (sidang PKL), tim Beon, publik (portofolio).
- Pemilik website menjelaskan proyeknya sendiri secara lisan. Karena itu teks di website **minimal**: hanya poin utama. Kesan dibangun lewat visual dan interaksi.
- Cerita: kemampuan baru yang pertama kali dibangun di Beon. Ini **bukan** perbandingan before/after.

## 2. Tujuan, non-tujuan, anti-tujuan

**Tujuan**
- Dalam beberapa detik pertama pengunjung melihat 7 style animasi yang bergerak, lalu bisa membuka satu style secara detail.
- Tampilan simpel, netral, dan interaktif, dengan motion sebagai daya tarik utama.
- Tiap bagian ringkas di permukaan, dengan detail muncul saat diklik.
- Nada website santai dan sedikit "pamer". Contoh: info render menyebut "MacBook Pro M1 Pro punya Qaysar".
- Dua bahasa (ID/EN) dengan tombol ganti bahasa, default ID.

**Non-tujuan**
- Tidak ada halaman Laporan PKL, timeline, atau penjelasan panjang. Semua itu disampaikan lisan.
- Tidak ada CMS, login, backend, atau form kontak.
- Tidak ada tema visual per style. Kerangka tetap netral, dan warna style hanya muncul lewat videonya.

**Anti-tujuan (dianggap gagal walau secara teknis jalan)**
- Halaman awal berat atau lambat karena langsung memuat video penuh.
- Teks berlebihan sampai terasa seperti dokumen atau laporan.
- Angka di panel detail berupa tebakan yang tidak bisa dipertanggungjawabkan saat sidang. Token dan lama render adalah perkiraan dari user dan diberi label "perkiraan".

## 3. Batasan

- Proyek ini terpisah dari repo animasi. Folder `/Users/qaesyaar/Documents/beon-animation-site`.
- Repo animasi (`/Users/qaesyaar/Documents/Beon Animation`) **hanya dibaca**. Tidak ada satu file pun yang diubah. Aset disalin dan dikonversi ke repo website.
- Website publik. Izin Beon untuk menampilkan video penuh tanpa watermark sudah ada, termasuk materi JH Enterprise dan Practiclass.
- Video final tidak ada di git repo animasi, hanya ada lokal di `contoh-style/0X/output/final/`. Totalnya ±540 MB, sehingga harus dikompres.
- Hosting gratis (Vercel Hobby, batas 100 GB bandwidth per bulan).

## 4. Pendekatan yang dipertimbangkan

| Opsi | Isi | Kelebihan / kekurangan | Keputusan |
|---|---|---|---|
| **A** | Vite + React + Tailwind + Motion, static, Vercel | Paling sederhana. Transisi halaman dengan `AnimatePresence` + `react-router` mulus. Tidak butuh server. | **Dipilih user** |
| B | Next.js + Motion, Vercel | Bisa punya OG image per halaman, tapi transisi halaman dengan Motion di App Router rewel dan banyak fitur server tidak terpakai | Ditolak |
| C | Video di YouTube/Vimeo, situs hanya embed | Repo ringan, tapi kartu video yang melayang dan berputar otomatis sulit dikontrol dan branding pemutar merusak tampilan | Ditolak |

Arah visual yang dipertimbangkan sebelumnya: A netral, B per style, C gabungan. **User memilih netral.**

Skill yang dipakai saat membangun: `ui-ux-pro-max` (arah visual, palet, tipografi, aturan UX/aksesibilitas) dan `framer-motion` (pola animasi).

## 5. Struktur dan isi (keputusan user)

Tiga halaman dengan navigasi berbentuk pil di atas: **Beranda · Brand · Dokumentasi**. Perpindahan halaman memakai transisi Motion.

Referensi suasana: https://dayeon.design/index.html. Yang diambil: latar gradasi lembut, avatar di tengah dengan balon kata, teks yang mengetik sendiri, item yang melayang tersebar di sekeliling, angka loading di awal, dan navigasi pil. Situs ini **disesuaikan, bukan disalin**.

### 5.1 Beranda

```
┌ [logo]  Beranda · Brand · Dokumentasi ─────────┐
│  [video 3D]                  [video Comic]      │
│        [video HUD]                              │
│               ╭ balon kata ╮                    │
│              [WAJAH PIXEL]        [video RPG]   │
│   [video Paper]  "teks hero mengetik…"|         │
│                         [video Blueprint]       │
│       [video Stickman]                          │
└─────────────────────────────────────────────────┘
```

- **Tengah:** avatar wajah user dalam gaya pixel art, balon kata, dan teks hero interaktif (efek mengetik atau berganti).
- **Sekeliling:** 7 kartu video kecil dengan orientasi potret 9:16. Kartu berputar otomatis tanpa suara, loop, dan melayang acak pelan.
- **Klik kartu:** kartu membesar (shared layout animation) menjadi panel detail yang berisi:
  - video penuh 720p dengan suara dan kontrol
  - nama style
  - perkiraan token (dalam % kuota 5 jam)
  - perkiraan lama render untuk video ±60 detik: **8–10 menit di "MacBook Pro M1 Pro punya Qaysar"** (sama untuk semua style; nada santai/pamer, disengaja)
  - 1 baris ciri khas atau kegunaan
  - Panel bisa ditutup dengan klik di luar, tombol ×, atau tombol Esc.
- Angka loading muncul saat aset awal dimuat.

**Data per style:**

| # | Style | Kelompok | Token (perkiraan, % kuota 5 jam Claude Pro) | File sumber |
|---|---|---|---|---|
| 01 | 3D Ricks Clip | 3D | 15–20% | `01-3d-ricks-clip/output/final/jh-enterprise-final.mp4` |
| 02 | Flat HUD Explainer | 2D | 8–12% | `02-flat-hud-explainer/output/final/jh-enterprise-flat-final.mp4` |
| 03 | Cut-Paper Collage | 2D | 8–12% | `03-cut-paper-collage/output/final/jh-enterprise-paper-final.mp4` |
| 04 | Pop Comic Page | 2D | 8–12% | `04-pop-comic-page/output/final/jh-enterprise-comic-final.mp4` |
| 05 | Blueprint Simulator | 2D | 8–12% | `05-blueprint-simulator/output/final/jh-enterprise-blueprint-final.mp4` |
| 06 | Pixel RPG Quest | 2D | 8–12% | `06-pixel-rpg-quest/output/final/jh-enterprise-pixel-final.mp4` |
| 07 | Ricks Stickman | 2D | 8–12% | `07-ricks-stickman/output/final/Practiclass-Final-9x16.mp4` |

Semua sumber berukuran 1080×1920. Durasi 01–06 63,5 detik dan 07 57 detik. Untuk 07 dipakai versi 9:16 supaya seragam.
Ciri khas tiap style diambil satu baris dari `docs/STYLES.md` atau `.claude/skills/beon-*/SKILL.md`.

### 5.2 Brand ("jemuran")

```
  ─────●────────────●────────────●─────   ← tali
       │            │            │
   ┌───┴───┐    ┌───┴───┐    ┌───┴───┐
   │  JH   │    │Mebiso │    │Ngalup │    ← kartu tergantung, bergoyang
   └───────┘    └───────┘    └───────┘
```

- Tiga kartu tergantung di tali dengan jepitan. Kartu bergoyang dengan fisika spring dan bisa diseret. Tali ikut sedikit miring mengikuti kursor.
- Kartu diklik → kartu lepas dari jepitan dan membesar menjadi detail berisi:
  - logo
  - swatch palet
  - talent/karakter
  - 2–3 aturan konsep utama
  - 1 baris tentang brand
- Sumber data: `.claude/skills/beon-brand-{jh,mebiso,ngalup}/SKILL.md`.
- Sumber logo: `JH/brand/logo jagoan hosting.svg`, `MB/brand/logo mebiso.svg`, `NG/brand/logo ngalup.svg`.

### 5.3 Dokumentasi (langkah demi langkah)

- Sumber: `docs/PANDUAN.md`, diringkas menjadi 4 langkah dalam stepper vertikal:
  1. Siapkan folder tugas (contoh struktur folder)
  2. Beri perintah ke Claude Code (contoh perintah + tombol salin)
  3. Tahap 0–5 dengan ACC
  4. Render dan upload
- Langkah yang aktif terbuka dan menampilkan satu contoh nyata.
- Tahap 0–5 tampil sebagai garis waktu mini. Klik satu tahap → muncul "yang Claude kirim" dan "contoh balasan Anda".

## 6. Aset dan performa

- Untuk tiap style dibuat dua file dengan ffmpeg dari sumber lokal:
  - **loop**: 5–8 detik, tanpa audio, lebar ±360 px, ±1 MB, `autoplay muted loop playsinline`, ditambah poster JPG.
  - **full**: 720×1280, dengan audio, ±5–10 MB, `preload="none"`, baru dimuat saat panel dibuka.
- Total aset video ±50–80 MB, disimpan langsung di repo website (`public/`).
- Video loop di luar layar atau saat tab tersembunyi dijeda.
- Prinsip ringan: halaman awal hanya memuat poster dan loop.

## 7. Aksesibilitas dan responsif

- `prefers-reduced-motion`: gerak melayang dan goyangan jemuran dimatikan, dan kartu tampil diam dalam grid.
- Semua yang bisa diklik bisa dijangkau dengan keyboard. Panel detail berfungsi sebagai dialog (fokus terkunci, Esc untuk menutup).
- Di ponsel tetap memakai konsep berserakan, dalam versi orbit kecil (lihat bagian 8).

## 8. Yang masih harus diisi atau diukur

- Teks hero final dan satu baris per brand/style: draf dibuat builder, lalu di-ACC user.

### Keputusan builder (dari builder check, boleh dikoreksi user)

- **Avatar (keputusan user):** pixel art detail, dibuat dari referensi buatan user `assets-src/avatar-ref.webp` (kepala chibi, rambut hitam acak, mata lonjong, pipi merona). Referensi dikonversi ke **kode**: grid piksel (±40×36 sel) dengan palet terkuantisasi ±10 warna, dirapikan supaya semirip mungkin, lalu disimpan sebagai data (palet + baris string) dan dirender sebagai SVG `<rect>` dengan `shape-rendering="crispEdges"`. Karena berupa kode, avatar bisa dianimasikan: berkedip (ganti baris mata), mata melirik ke arah kursor (geser 1 sel), rambut bergoyang halus. Hasil konversi di-ACC user.
- **Tata letak Beranda:** konsep berserakan dipakai di semua ukuran layar (keputusan user). Desktop (≥1024 px): 7 kartu di slot jangkar tetap, melayang di sekitar slotnya, tidak menutupi avatar dan teks hero. Ponsel: 7 kartu lebih kecil (±64–72 px) mengorbit pelan di sekeliling avatar, tap untuk membuka detail, teks hero di bawah avatar. Dengan reduced motion, kartu diam di posisinya.
- **Isi Brand:** builder memilih swatch, talent, dan 2–3 aturan dari `SKILL.md`, lalu user ACC. Hanya logo utama (`logo *.svg`) yang dipakai.
- **Isi Dokumentasi:** contoh "yang Claude kirim" dan "contoh balasan" diambil dari tabel tahap di `PANDUAN.md`, dengan sedikit penyesuaian kata.
- **Hosting (dikonfirmasi user):** aset video hasil kompres (±50–80 MB) di-commit ke `public/`. Domain memakai bawaan `*.vercel.app`. Satu gambar OG untuk seluruh situs.

- **Navbar:** ada link ikon GitHub ke `github.com/Qaysaraeel/beon-animation`. Repo **tetap privat** (keputusan user), jadi link hanya bisa dibuka oleh yang punya akses. Pengunjung lain akan melihat 404, dan risiko ini diterima.

## 9. Diserahkan ke builder

- Palet netral, font, radius, dan bayangan, sesuai rekomendasi `ui-ux-pro-max` untuk portofolio kreatif yang minimalis.
- Pola gerak melayang (path acak, kecepatan), parameter spring, dan bentuk transisi halaman.
- Struktur komponen dan format data (misalnya `styles.ts` dan `brands.ts`).

## 10. Catatan keputusan (ringkasan brainstorming)

1. Website adalah proyek terpisah dari repo animasi. Izin aset Beon sudah ada.
2. Arah visual: **netral**. User ingin tampilan interaktif dan simpel, dengan info ringkas yang tetap bisa dipahami detail.
3. Rencana awal 6 halaman diringkas menjadi **3 halaman**: Beranda (7 video berserakan + hero di tengah), Brand (jemuran), Dokumentasi (langkah demi langkah).
4. Referensi tampilan: dayeon.design, disesuaikan. Avatar di tengah adalah wajah user dalam gaya pixel.
5. Token per video: perkiraan dari user. 2D 8–12%, 3D Ricks Clip 15–20% dari kuota 5 jam. Lama render: perkiraan 8–10 menit di MacBook Pro M1 Pro milik user, tanpa render ulang. Nada website boleh fun/pamer.
6. Posisi website: **portofolio pribadi** user yang memamerkan workflow yang ia kembangkan di Beon. Teks minimal karena user menjelaskan sendiri. Halaman Laporan PKL dihapus.
7. Stack: **Vite + React + Tailwind + Motion, di Vercel** (opsi A). Website publik.
8. Video di panel detail: **video penuh, tanpa watermark** (sudah diizinkan Beon).
9. Isi halaman Brand dan Dokumentasi mengikuti usulan pada bagian 5.2 dan 5.3. User menyatakan "sudah cukup".
10. Bahasa: **ID dan EN dengan tombol ganti bahasa** di navigasi. Default ID. Pilihan disimpan di `localStorage`. Semua teks UI dan data ada dalam dua bahasa.
11. Angka token mengacu ke **paket Claude Pro**. Catatan kecil di bawah angka: "perkiraan, kuota 5 jam Claude Pro".
