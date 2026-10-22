# Workflow Detail per Kategori Pekerjaan

> Dipindahkan dari AGENTS.md bagian 19.2-19.3 saat audit token 10 Oktober 2026. Isi VERBATIM.
> AGENTS.md bagian 19.1 tetap pintu masuk: klasifikasikan task dulu, baru baca sub-bagian di sini.

### 19.2 Workflow redesign UI/UX frontend

#### Fase 1 — Audit
- Pahami pengguna, halaman, navigasi, komponen, state, responsivitas,
  aksesibilitas, dan design system yang sudah ada.
- Periksa implementasi nyata (baca `frontend/src/App.jsx`, `App.css`,
  `ServiceDesign.css`, dan komponen terkait), bukan hanya nama file atau
  asumsi.
- Catat masalah beserta lokasi dan bukti (potongan CSS, struktur JSX,
  token yang dipakai).
- Identifikasi perilaku dan fitur yang **harus** dipertahankan
  (lihat Bagian 5, 9, 12A–12V, dan `frontend/src/components/Header.jsx`
  untuk status autentikasi/adminOnly).
- Jangan mengubah kode selama tahap audit.

#### Fase 2 — Klarifikasi dan spesifikasi
- Jika kebutuhan atau keputusan belum jelas dan `grill-with-docs` mendukung
  kasus tersebut, pakai skill itu untuk mempertajam rencana.
- Jika istilah atau aturan bisnis belum stabil, pakai `domain-modeling`
  untuk menjaga kosakata. Agent TIDAK membuat `GLOSSARY.md`/`docs/adr/...`
  secara diam-diam (lihat Bagian 15.4).
- Jika keputusan membutuhkan sumber eksternal (dokumentasi framework,
  best practice), pakai `research` dan catat sumbernya.
- Untuk pekerjaan yang skalanya cukup besar, pakai `to-spec` dan/atau
  `to-tickets` (lihat Bagian 15.1 untuk invocation).
- Tetapkan acceptance criteria dan perilaku yang dapat diuji **sebelum**
  implementasi. Acceptance criteria ditulis ke laporan Bagian 18, bukan
  sebagai dokumen terpisah (lihat 19.7).

#### Fase 3 — Eksplorasi desain
- Pakai `ui-ux-pro-max` (lihat Bagian 15.2) dan `prototype` bila relevan.
- Tetapkan hierarki visual, layout, warna, tipografi, spacing, state
  komponen, responsivitas, aksesibilitas, serta pola loading, empty,
  error, success, dan disabled.
- Pertahankan design system yang sudah ada (token light/dark, radius
  maksimal 8px, kontras ≥ 4.5, touch target ≥ 44px, font self-host
  `@fontsource`, `prefers-reduced-motion`) kecuali perubahan memang
  menjadi bagian spesifikasi yang disetujui.
- Jangan mengimplementasikan prototype sebagai produksi tanpa pemeriksaan.

#### Fase 4 — Implementasi
- Mulai dari fondasi bersama jika diperlukan: design token, layout, dan
  komponen reusable.
- Implementasikan per tiket atau unit perubahan kecil (lihat 19.6).
- Ikuti konvensi React + Vite + CSS biasa yang sudah ada (lihat Bagian 2
  dan struktur `frontend/src/` di Bagian 3). **Jangan menambah
  dependency** tanpa izin eksplisit user.
- Pertahankan routing (`App.jsx`), autentikasi (Bagian 6, 12L, 12M),
  API contract, validasi, permission, dan perilaku bisnis.
- Jangan mengubah backend atau database hanya untuk mempermudah desain.

#### Fase 5 — Verifikasi
- Jalankan `npm run lint` dan `npm run build` (lihat Bagian 11).
- Jalankan unit/regression test frontend (`node --test tests/...`).
- Periksa tampilan desktop, tablet, dan mobile sesuai cakupan
  (breakpoint di `App.css`/`ServiceDesign.css`).
- Verifikasi interaksi, aksesibilitas, state UI, konsistensi komponen,
  dan regresi fungsi.
- Jika browser automation atau visual testing tidak tersedia, nyatakan
  batas verifikasinya secara eksplisit di Bagian 18.

#### Fase 6 — Review
- Pakai `code-review` (lihat Bagian 15.1) untuk memeriksa kesesuaian
  terhadap spesifikasi dan standar proyek.
- Perbaiki temuan yang relevan sebelum menyatakan selesai.
- Laporkan halaman dan komponen yang berubah, hasil tes, risiko, dan
  pekerjaan tersisa dengan struktur Bagian 18.


### 19.3 Workflow backend, database, API, dan integrasi

#### Audit dan pemahaman
- Periksa `backend/routes/api.php`, controller, model, middleware, policy
  (lihat Bagian 3, 6, 7, 7B, 7C), dan integrasi lain jika dipakai.
- Pahami alur data dan dependensi yang sudah ada. Jangan mengasumsikan
  nama lapisan (`Service`/`Action`/`Repository`/dll.) atau pola arsitektur
  tertentu sebelum membaca repository.
- Verifikasi autentikasi, otorisasi, permission, dan kepemilikan data
  (lihat Bagian 6, 12M, dan Policy terkait di `backend/app/Policies/`).
- Verifikasi rate limiter di `AppServiceProvider` (lihat Bagian 6 tabel
  rate limiter) untuk endpoint yang ditambah/diubah.

#### Domain dan spesifikasi
- Pakai `domain-modeling` untuk memahami entitas, relasi, invariants,
  status, dan aturan bisnis. Agent TIDAK membuat `GLOSSARY.md`/`docs/adr/...`
  secara diam-diam (lihat Bagian 15.4).
- Pakai `grill-with-docs` untuk menggali keputusan yang belum jelas.
- Pakai `research` untuk dokumentasi framework/library bila dibutuhkan.
- Pakai `to-spec`/`to-tickets` untuk perubahan lintas modul atau pekerjaan
  kompleks.

#### Implementasi backend
- Pakai `implement` dan `tdd` sesuai prasyarat skill dan ukuran pekerjaan.
- **Validasi input selalu di server.** Jangan mengandalkan validasi
  frontend.
- Jaga konsistensi response API, error handling, transaksi, dan
  penanganan kegagalan sesuai pola yang berlaku.
- Pertahankan **backward compatibility** bila API sudah dipakai frontend
  atau integrasi lain, kecuali breaking change disetujui dan direncanakan.
- Hindari N+1 query, query yang tidak efisien, akses data berlebihan, dan
  perubahan perilaku yang tidak tercakup spesifikasi.
- Jangan menyimpan secret, token, atau kredensial di source code atau log.
- **Jangan** menonaktifkan middleware, policy, validasi, atau kontrol
  keamanan untuk membuat tes lulus.

#### Database
- Periksa model, migration, constraint, index, relasi, dan penggunaan
  data sebelum mengubah skema (lihat Bagian 8, `backend/database/migrations/`).
- Jelaskan dampak migrasi, kompatibilitas data lama, strategi rollback,
  dan kemungkinan downtime bila relevan.
- **Jangan** menjalankan migrasi destruktif atau menghapus data tanpa
  persetujuan eksplisit user.
- **Jangan** mengedit migration lama yang sudah dipakai di lingkungan
  bersama tanpa memahami dampaknya. Tambah migration baru bila perlu
  (lihat Bagian 8 tentang migration legacy `verification_*`).
- Gunakan transaksi dan strategi data migration yang sesuai bila dibutuhkan.
- Verifikasi backward compatibility antara skema, backend, dan frontend.

#### API dan integrasi
- Dokumentasikan perubahan endpoint, method, payload, validasi, response,
  error code, authentication, dan authorization yang terdampak (lapor di
  Bagian 18).
- Periksa frontend dan consumer lain sebelum mengubah kontrak.
- Tambahkan atau perbarui tes pada batas integrasi yang sesuai.
- Verifikasi timeout, retry, error handling, dan penanganan data tidak
  valid bila relevan.
- **Jangan** mengklaim integrasi eksternal berhasil tanpa verifikasi
  nyata (lihat Bagian 12N untuk contoh endpoint yang dihapus).

#### Verifikasi backend
- Jalankan `php vendor/bin/pint --test`, `php artisan test`,
  `php artisan route:list --path=api` (yang relevan) — lihat Bagian 11.
- Uji kasus berhasil, input tidak valid, unauthenticated, unauthorized,
  not found, konflik, dan kegagalan relevan.
- Verifikasi transaksi, relasi, permission, dan regresi.
- **Jangan** menganggap backend aman hanya karena frontend menyembunyikan
  tombol atau halaman (lihat 19.4).

