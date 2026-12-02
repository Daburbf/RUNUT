# Runut — Antarmuka Pemeriksaan Pola Tulisan

Vue 3 (Composition API) · Vue Router · Tailwind CSS · Font Awesome

Runut adalah situs web statis berbasis data dummy yang menampilkan antarmuka pemeriksaan pola tulisan berbahasa Indonesia dengan tata letak responsif untuk perangkat ponsel (HP), tablet, dan laptop.

## Struktur Folder

```
src/
 ├─ assets/      (data dummy naskah & kategori)
 ├─ components/  (9 komponen terpisah)
 ├─ pages/       (5 halaman utama)
 ├─ router/      (konfigurasi Vue Router)
 ├─ styles/      (konfigurasi Tailwind CSS & gaya Swiss)
 └─ App.vue
```

## 5 Halaman (Routes)

| Path | Halaman | File | Deskripsi |
|---|---|---|---|
| `/` | Beranda | `HomePage.vue` | Hero section, 6 aspek pemeriksaan, alur tampilan, dan CTA |
| `/tentang` | Tentang | `AboutPage.vue` | Profil, visi, prinsip, dan latar belakang Runut |
| `/analisis` | Analisis | `AnalyzePage.vue` | Tampilan formulir masukan dan hasil analisis berbasis data dummy |
| `/riwayat` | Riwayat | `HistoryPage.vue` | Daftar 3 riwayat dokumen dummy dengan pencarian |
| `/masuk` | Masuk / Daftar | `AuthPage.vue` | Tampilan tab Masuk dan Daftar tanpa autentikasi nyata |

## Komponen (9 Komponen)

- `AppHeader.vue` — Navbar responsif untuk HP, tablet, dan laptop
- `AppFooter.vue` — Footer dengan tautan halaman dan informasi kontak
- `BaseButton.vue` — Tombol seragam dengan variasi gaya
- `BaseCard.vue` — Kontainer kartu bergaya Swiss
- `FormInput.vue` — Input formulir dengan ikon dan pesan validasi
- `SectionHeading.vue` — Penanda judul seksi bernomor
- `ScoreRing.vue` — Tampilan visual skor keterbacaan
- `SuggestionCard.vue` — Kartu catatan perbaikan pola kalimat
- `DetailModal.vue` — Modal interaktif untuk pratinjau cepat dan konfirmasi formulir

## Menjalankan Proyek

```bash
npm install
npm run dev
```

Buka `http://localhost:5173`.
