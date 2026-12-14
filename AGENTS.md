# Rumah BRIDA - Panduan Agent

Dokumen ini adalah titik awal untuk agent AI yang akan melanjutkan development.
Sebelum menambah, mengubah, atau menghapus kode apa pun, agent WAJIB membaca
ulang `AGENTS.md` sampai selesai, lalu memeriksa `git status`. Kewajiban ini
tetap berlaku ketika melanjutkan pekerjaan dari agent lain atau setelah project
menerima perubahan baru.

## 1. Tujuan Produk

Rumah BRIDA adalah portal Badan Riset dan Inovasi Daerah Sulawesi Tengah.
Fitur yang sudah tersedia:

- Beranda dengan hero, berita terbaru, navbar, dan footer. Beranda dibuka
  gerbang video sambutan (`IntroVideoGate`) sekali per tab: video berputar
  terus dengan tombol jeda/putar, dan di atasnya selalu tampil blok sambutan
  berisi logo BRIDA, judul, serta 6 kartu navigasi cepat.
- Berita dari database dan API publik, dengan kelola berita untuk admin.
- Login khusus administrator (`admin` dan `superadmin`) dengan token Sanctum;
  registrasi publik dinonaktifkan.
- Pengajuan proposal riset dan simpan draft (wajib login).
- Hasil Riset menggabungkan tabel proposal terkirim dan draft milik sendiri;
  draft dapat dilanjutkan, dibuka detail/PDF, atau dihapus.
- Detail, edit, lihat PDF, dan hapus proposal (hanya oleh pemilik). Hapus
  dikonfirmasi lewat dialog in-app, bukan `window.confirm()`.
- Info Publik berupa tabel inovasi dan tautan dokumen publik.
- Tampilan responsif desktop dan mobile.

Inovasi sudah memiliki form tambah/edit, daftar publik, dan API database.
Menu `Lomba` memiliki halaman pendaftaran publik dan kelola daftar lomba khusus
admin yang terhubung ke database serta upload Juknis privat. `Lapor!` membuka
SP4N LAPOR di tab baru, bukan formulir internal.
Navbar publik berisi Beranda, Info Publik, Lomba, dan Lapor. Submenu Lomba
menampilkan `Pendaftaran` untuk semua pengguna dan menambahkan `Daftar Lomba`
menuju `/admin/lomba` hanya untuk admin/superadmin. Setelah admin atau
superadmin masuk, navbar juga menampilkan menu operasional `Riset` dan `Inovasi` agar alur
kerja utama cepat dijangkau; keduanya wajib memakai `adminOnly` dan disaring
berdasarkan role. Panel `/admin` tetap menjadi titik masuk seluruh modul.
Pengunjung mengakses hasil melalui dua submenu `Info Publik`.

## 2. Teknologi

| Bagian | Teknologi |
|---|---|
| Frontend | React 19, Vite 8, Axios, lucide-react, react-icons, CSS biasa, font self-host @fontsource |
| Styling tambahan | Tailwind CSS v4 (`@tailwindcss/vite`, utilities tanpa preflight) dan Lightswind 3.2.5 (`@plugin`, `clsx` + `tailwind-merge`); lihat Bagian 9 sub-bagian "Tailwind CSS v4 dan Lightswind" |
| Backend | Laravel 13, PHP 8.3+ |
| Autentikasi | Laravel Sanctum 4, bearer token API |
| Database | MySQL, database `Rumah_brida` |
| File proposal | Laravel private storage, disajikan lewat URL bertanda tangan |
| Tema | Light/dark via `data-theme` di `<html>` dan CSS variables |

Frontend dan backend adalah dua aplikasi terpisah:

```text
Browser
  -> React/Vite frontend (localhost:5173)
      -> Axios /api
          -> Laravel backend (127.0.0.1:8000)
              -> MySQL Rumah_brida
              -> storage/app/private/research-proposals
```

## 3. Struktur Penting

```text
frontend/
  src/App.jsx                         Router sederhana berdasarkan pathname
  src/App.css                         Styling seluruh halaman
  src/components/Header.jsx           Navbar, submenu, dan status akun
  src/components/AnimatedChevron.jsx  Chevron submenu (bob + rotasi CSS, tanpa Lottie)
  src/components/Pagination.jsx       Kontrol halaman daftar proposal
  src/components/ConfirmModal.jsx     Satu-satunya dialog konfirmasi destruktif (fokus trap, scroll lock)
  src/components/DeleteProposalModal.jsx Dialog hapus proposal (wrapper ConfirmModal)
  src/components/DeleteNewsModal.jsx  Dialog hapus berita (wrapper ConfirmModal)
  src/components/DeleteCompetitionModal.jsx Dialog hapus lomba (wrapper ConfirmModal)
  src/components/IntroVideoGate.jsx   Gerbang video sambutan sekali per tab di beranda
  src/components/Footer.jsx           Footer global
  src/components/ThemeToggle.jsx      Tombol light/dark, cross-fade ikon Sun/Moon (tanpa View Transition)
  src/components/HeroSection.jsx      Hero beranda dan blok Akses Cepat
  src/components/QuickAccessCard.jsx  Kartu Akses Cepat: sorotan kursor lewat CSS var + rAF
  src/components/NewsSection.jsx      Berita editorial: satu utama dan dua pendamping
  src/components/ServicePageHeader.jsx Header layanan ringkas
  src/components/FilterSummary.jsx    Jumlah hasil, filter aktif, dan reset
  src/components/PdfPreviewLink.jsx   Pratinjau PDF, tab baru, dan unduhan blob
  src/components/ServiceDialog.jsx    Dialog native bersama untuk PDF/review
  src/components/SubmissionReview.jsx Ringkasan sebelum pengiriman
  src/components/PdfUploadField.jsx   Upload PDF bersama dan berkas tersimpan
  src/components/FormProgress.jsx    Kelengkapan tiap bagian form
  src/components/FieldRequirement.jsx Label wajib/opsional
  src/utils/submission.js            Validasi frontend sebelum ringkasan
  src/utils/auth.js                  Helper `isAdministrator()`/`isSuperAdmin()` untuk UI
  src/utils/fileUrl.js               `storageUrl()` dan `innovationPdfUrl()` dari path backend
  src/lib/utils.ts                   Helper `cn()` (clsx + tailwind-merge) untuk komponen Lightswind
  src/components/lightswind/button.tsx Komponen Button Lightswind (dipakai halaman login)
  src/ServiceDesign.css              Styling modern layanan dan beranda
  src/tailwind.css                   Fondasi Tailwind v4 + plugin Lightswind; diimpor terakhir
  src/hooks/useAuth.js                Hook sesi login (useSyncExternalStore)
  src/hooks/useTheme.js               Hook tema aktif (useSyncExternalStore)
  src/pages/LoginPage.jsx             Halaman login khusus administrator
  src/pages/AdminDashboardPage.jsx    Panel modul operasional admin
  src/pages/AdminAdministratorsPage.jsx Kelola akun admin, khusus superadmin
  src/pages/AdminNewsPage.jsx            Form dan daftar kelola berita admin
  src/pages/NewsArchivePage.jsx       Arsip berita publik, pencarian, dan pagination
  src/pages/NewsDetailPage.jsx        Detail berita
  src/pages/ResearchProposalPage.jsx  Form tambah dan edit proposal
  src/pages/ResearchResultsPage.jsx   Daftar proposal submitted
  src/pages/ResearchProposalDetailPage.jsx
  src/pages/InovasiInputPage.jsx      Form tambah dan edit inovasi
  src/pages/InovasiInfoPage.jsx       Daftar inovasi dengan aksi pemilik
  src/pages/PublicInformationPage.jsx Tabel publik inovasi dan dokumennya
  src/pages/PublicResearchResultsPage.jsx Tabel publik hasil riset read-only
  src/pages/CompetitionRegistrationPage.jsx Form peserta, daftar lomba, dan Juknis publik
  src/pages/AdminCompetitionsPage.jsx      CRUD daftar lomba khusus admin
  src/services/api.js                 Axios base URL dan interceptor token
  src/services/authStore.js           Penyimpanan token di sessionStorage
  src/services/themeStore.js          Tema light/dark: persistensi + listener
  src/assets/image/                   Semua gambar aplikasi
  public/media/                       Aset publik tanpa hash (video intro beranda)
  tests/                              Unit test Node statis (riset, inovasi, gerbang video, auth-nav, lomba, submission)

backend/
  routes/api.php
  app/Http/Controllers/AuthController.php
  app/Http/Controllers/AdministratorController.php
  app/Http/Middleware/EnsureUserIsActive.php
  app/Http/Middleware/EnsureUserIsAdmin.php
  app/Http/Middleware/EnsureUserIsSuperAdmin.php
  app/Console/Commands/CreateAdmin.php
  app/Console/Commands/CreateSuperAdmin.php
  app/Http/Controllers/NewsController.php
  app/Http/Controllers/ResearchProposalController.php
  app/Http/Controllers/CompetitionController.php
  app/Http/Controllers/CompetitionRegistrationController.php
  app/Http/Controllers/InnovationController.php     Inovasi: options/index/show/pdf + CRUD pemilik
  app/Policies/NewsPolicy.php
  app/Policies/ResearchProposalPolicy.php
  app/Policies/CompetitionPolicy.php
  app/Providers/AppServiceProvider.php   Definisi rate limiter
  app/Models/News.php
  app/Models/ResearchProposal.php
  app/Models/Competition.php
  app/Models/CompetitionRegistration.php
  app/Models/Innovation.php
  app/Models/User.php
  bootstrap/app.php                      throttleApi()
  database/factories/NewsFactory.php
  database/factories/UserFactory.php
  database/seeders/NewsSeeder.php
  database/migrations/2026_09_02_000000_create_research_proposals_table.php
  database/migrations/2026_09_05_075944_create_personal_access_tokens_table.php
  database/migrations/2026_09_06_000000_add_user_id_to_research_proposals_table.php
  database/migrations/2026_09_07_000000_add_role_to_users_table.php
  database/migrations/2026_09_08_000000_add_verification_fields_to_research_proposals_table.php
  database/migrations/2026_09_09_000000_create_news_table.php
  database/migrations/2026_09_15_000000_create_innovations_table.php
  database/migrations/2026_09_23_000000_add_registration_number_to_innovations_table.php
  database/migrations/2026_09_23_000001_add_regional_agency_to_innovations_table.php
  database/migrations/2026_09_27_000000_add_homepage_thumbnail_to_news_table.php
  database/migrations/2026_09_27_120000_add_is_active_to_users_table.php
  database/migrations/2026_09_29_000000_create_competitions_table.php
  database/migrations/2026_09_29_120000_create_competition_registrations_table.php
  tests/Feature/AdministratorApiTest.php
  tests/Feature/CreateSuperAdminCommandTest.php
  tests/Feature/AuthApiTest.php
  tests/Feature/NewsApiTest.php
  tests/Feature/ResearchProposalApiTest.php
  tests/Feature/CompetitionApiTest.php
  tests/Feature/InnovationApiTest.php
  tests/Feature/CreateAdminCommandTest.php
  config/auth.php                        Guard default `sanctum`
  config/cors.php
  config/sanctum.php
  .env.example
```

## 4. Route Halaman

| URL | Halaman |
|---|---|
| `/` | Beranda |
| `/berita` | Arsip seluruh berita terbit, dengan pencarian dan pagination |
| `/berita/{slug}` | Detail berita |
| `/masuk` | Redirect kompatibilitas ke `/admin/login` |
| `/admin/login` | Login khusus administrator |
| `/admin` | Panel modul operasional, khusus admin/superadmin |
| `/admin/administrators` | Kelola akun admin, khusus superadmin |
| `/riset/proposal` | Form proposal baru |
| `/riset/draft` | Redirect kompatibilitas ke bagian Draft Saya pada `/riset/hasil` |
| `/riset/hasil` | Tabel draft milik sendiri dan proposal terkirim |
| `/riset/hasil/{id}` | Detail proposal |
| `/riset/proposal/{id}/edit` | Edit proposal |
| `/admin/berita` | Kelola berita, khusus admin |
| `/inovasi/input` | Form inovasi baru, wajib login untuk mengirim |
| `/inovasi/info` | Daftar pengelolaan inovasi, khusus admin di frontend |
| `/inovasi/edit/{id}` | Form edit inovasi; API membatasi perubahan ke pemilik |
| `/info-publik` | Alias halaman Dokumen Inovasi |
| `/info-publik/peneliti` | Tabel publik inovasi, OPD, file profil, dan laporan |
| `/info-publik/hasil-riset` | Tabel publik hasil riset dan berkas pelaporan |
| `/lomba` | Alias halaman Pendaftaran lomba |
| `/lomba/pendaftaran` | Informasi dan status pendaftaran lomba untuk publik |
| `/admin/lomba` | Daftar/workspace lomba, khusus admin |

`/` menampilkan gerbang video sambutan (`IntroVideoGate`) sebelum beranda
dirender bila `sessionStorage['brida-intro-seen']` belum bernilai `1`. Flag
dibaca sekali saat inisialisasi state di `App.jsx` (fail-open bila
sessionStorage diblokir) agar beranda tidak berkedip, dan ditulis saat
pengunjung memilih salah satu kartu navigasi internal di gerbang. Gerbang hanya
berlaku untuk pathname `/` selama satu tab; route lain tidak terpengaruh. Video
berputar terus di latar; di atasnya selalu tampil blok sambutan dengan logo,
judul, dan 6 kartu navigasi cepat, sehingga pengunjung tidak perlu menunggu
video selesai untuk masuk.

Routing belum memakai React Router. `App.jsx` membaca `window.location.pathname`
dan mendengarkan event `popstate`. Jika menambah halaman, tambahkan kondisi di
`renderPage()`. Untuk deployment production, web server harus mengarahkan route
frontend kembali ke `frontend/index.html`.

Semua URL `/admin` dan `/admin/...` melewati satu guard role di `App.jsx`.
Tamu dan sesi non-administrator diarahkan ke `/admin/login`; admin/superadmin
yang membuka halaman login diarahkan ke `/admin`. Route operasional legacy
`/riset/...` dan `/inovasi/input|info|edit` juga menerima kedua role
administrator. `/admin/administrators` memiliki guard tambahan `superadmin`.
Guard frontend hanya untuk UX; endpoint tetap diamankan middleware backend.

## 5. Alur Proposal Riset

```text
Admin masuk melalui /admin/login
  -> token Sanctum disimpan di sessionStorage
  -> membuka Proposal Riset
  -> mengisi identitas, BAB I-III, koordinat, dan PDF
  -> Simpan Draft
       -> status `draft`
       -> boleh belum lengkap
       -> hanya terlihat oleh pemiliknya
       -> tersedia pada tabel Draft Saya di `/riset/hasil`
  -> Kirim Proposal
       -> semua field dan PDF wajib
       -> status `submitted`
       -> tampil di halaman Hasil Riset untuk semua orang
  -> pemilik dapat membuka Detail, Edit, PDF, atau Hapus
       -> Hapus selalu melewati dialog konfirmasi `DeleteProposalModal`
```

Alur proposal milik peneliti di atas adalah perilaku legacy yang sengaja tetap
dipertahankan pada model, controller, policy, endpoint pemilik, dan data lama.
Tidak ada lagi registrasi/login peneliti dari UI publik, sehingga akun peneliti
baru tidak dapat memperoleh token dan route form tidak lagi ditautkan dari
navbar. Token peneliti lama tetap tunduk pada policy kepemilikan sampai dicabut;
jangan menghapus struktur ini tanpa migrasi produk dan data tersendiri.

Saat edit, PDF lama tetap digunakan jika tidak ada file baru. Jika PDF diganti,
backend menghapus file lama. Saat proposal dihapus, record MySQL dan PDF ikut
dihapus. Update sebagian hanya menulis kolom yang benar-benar dikirim, jadi
menyimpan draft dengan sebagian field tidak mengosongkan data lain.

Tabel Draft Saya pada halaman `/riset/hasil` memanggil
`GET /api/research-proposals?status=draft`. Endpoint tersebut hanya
mengembalikan draft milik akun aktif. Route lama `/riset/draft` mengarahkan
pengguna ke bagian tabel draft yang sama.
Saat mengedit draft, tersedia tombol `Simpan Draft` dan `Kirim Proposal` terpisah;
menyimpan draft tidak mengubah status menjadi `submitted`.

Tombol `Hapus` di kedua tabel Hasil Riset dan Detail Proposal tidak lagi memakai
`window.confirm()`. Semuanya membuka `DeleteProposalModal` yang menampilkan judul
proposal, dan permintaan DELETE baru dikirim setelah tombol `Hapus Proposal` di
dialog ditekan. Logika hapus, endpoint, dan pesan error tidak berubah; yang
berubah hanya mekanisme konfirmasinya.

## 6. Autentikasi

Frontend dan backend berjalan di port berbeda, jadi autentikasi memakai bearer
token Sanctum, bukan cookie stateful. Konsekuensinya:

- `config/auth.php` memakai guard default `sanctum`. Ini wajib. Dengan guard
  `web`, route baca publik seperti `GET /api/research-proposals` tidak membaca
  bearer token sehingga `$request->user()` dan `Gate` selalu null, dan field
  `can_manage` selalu `false` walau pemiliknya sendiri yang membuka.
- `config/cors.php` memakai `supports_credentials => false`. Jangan diubah
  selama masih memakai token.

| Method | Endpoint | Fungsi |
|---|---|---|
| POST | `/api/auth/login` | Login admin/superadmin, mengembalikan user dan token |
| POST | `/api/auth/logout` | Hapus token yang sedang dipakai |
| GET | `/api/auth/me` | Data akun yang sedang masuk |

Endpoint `POST /api/auth/register` sudah dihapus dan harus tetap tidak tersedia.
Login hanya menerbitkan token jika password benar, role adalah `admin` atau
`superadmin`, dan `users.is_active === true`.
Kredensial researcher yang valid mendapat 403 dengan pesan `Akun ini tidak
memiliki akses administrator.` dan tidak menghasilkan token. Respons login
administrator berbentuk `data.user` dan `data.token`; objek user memuat `id`,
`name`, `email`, `role`, dan `is_active`. Akun nonaktif mendapat 403 dan tidak
menerima token.

Akun admin dibuat dari terminal backend dengan `php artisan admin:create`.
Command meminta nama, email, kata sandi, dan konfirmasi secara interaktif;
password memakai input tersembunyi, divalidasi minimal 8 karakter, disimpan
melalui `Hash`, dan tidak pernah dicetak. Opsi `--name` dan `--email` tersedia,
tetapi password sengaja tidak memiliki opsi CLI agar tidak bocor lewat process
list atau shell history.

Superadmin pertama dibuat melalui `php artisan admin:create-superadmin`.
Command ini memakai perlindungan password yang sama dan merupakan satu-satunya
jalur pembuatan superadmin; form web selalu memaksa akun baru menjadi `admin`.

Sisi frontend:

- `services/authStore.js` menyimpan token di `sessionStorage` dengan kunci
  `rumah-brida-auth` dan memberi tahu pelanggan lewat listener sederhana.
- `hooks/useAuth.js` membaca store itu dengan `useSyncExternalStore` dan
  menyediakan `isAdministrator` serta `isSuperAdmin`.
- `services/api.js` menyisipkan header `Authorization: Bearer <token>` dan
  membersihkan sesi otomatis saat respons 401.
- `App.jsx` memegang guard role terpusat untuk semua route admin dan operasional.
- `LoginPage.jsx` hanya memiliki field Email/Kata Sandi; tidak ada tab atau
  state register. Login berhasil selalu menuju `/admin`.
- Pengunjung hanya melihat `ThemeToggle` di sisi kanan navbar. Tidak ada tombol
  Masuk, avatar, atau tautan panel pada situs publik.
- Admin dan superadmin melihat `ThemeToggle`, avatar, dan chevron. Dropdown hanya berisi nama/
  email, `Buka Panel Admin`, dan `Keluar`. Navbar admin menambahkan Riset dan
  Inovasi, sedangkan item publik lainnya tetap sama.
- Footer menyediakan tautan teks kecil `Login Admin` ke `/admin/login`.
- `/admin` menampilkan modul Berita, Riset, Inovasi, dan Lomba. Superadmin juga
  melihat modul `Kelola Administrator`; admin biasa tidak melihatnya.

Middleware `EnsureUserIsActive`, `EnsureUserIsAdmin`, dan
`EnsureUserIsSuperAdmin` terdaftar sebagai alias `active`, `admin`, dan
`superadmin` di `bootstrap/app.php`. Seluruh API berawalan `/api/admin/...`
berada dalam group `auth:sanctum` + `active` + `admin`; endpoint pengelolaan
administrator menambah middleware `superadmin`. Policy controller tetap
dipertahankan sebagai lapisan otorisasi tambahan. Endpoint pemilik
proposal/inovasi legacy tidak dihapus agar
token lama dan relasi data tidak rusak, tetapi UI publik tidak lagi menyediakan
cara memperoleh sesi researcher baru.

`Lapor!` adalah item navigasi setelah `Lomba`, bukan tombol terpisah. Link
mengarah ke `https://sp4n.lapor.go.id/` dengan `target="_blank"` dan
`rel="noopener noreferrer"`. Klik link eksternal ini tidak mengubah menu aktif.

### Theme toggle (light/dark)

Navbar memuat `ThemeToggle.jsx` di dalam `.header-account`, tepat di kiri profil
admin bila ada, dengan gap 11px. Toggle 40x40px (radius 12px) di desktop dan
34x34px (radius 10px) di mobile; ikon `Sun`/`Moon` dari `lucide-react`
bercross-fade dengan rotate ±90deg dan scale saat tema berpindah (300ms).
Kontrol ini menjadi satu-satunya aksi akun yang terlihat untuk pengunjung.

Arsitektur tema:

- Tema global ditandai `<html data-theme="light|dark">`. Nilai awal disetel
  skrip inline di `index.html` SEBELUM React dirender (baca localStorage kunci
  `rumah-brida-theme`, fallback `prefers-color-scheme`) supaya tidak ada flash.
- `themeStore.js` memegang tema aktif, menyimpan pilihan ke localStorage, dan
  memberi tahu pelanggan; `useTheme.js` membacanya dengan `useSyncExternalStore`
  (pola sama dengan `useAuth`).
- Semua warna permukaan/teks di `App.css` memakai CSS variables yang didefinisi
  di `:root` (light) dan `[data-theme='dark']`. Nilai light HARUS tetap persis
  seperti desain lama; palet dark membalik peran: navy menjadi aksen terang,
  tombol primer (`.account-button`, `.primary-form-*`, `.result-action.primary`,
  avatar) memakai token `--btn-primary-*` yang di dark jadi terang dengan teks
  navy. Link aktif navbar memakai `var(--navy)` sehingga di dark otomatis
  terang. Warna `#fff` di hero/footer/modal-spinner memang teks putih di atas
  dasar gelap dan sengaja tidak ditokenisasi.
- Warna semantik (label kicker amber, status proposal, feedback form sukses/
  error, kotak peringatan, tombol logout/hapus, dsb.) memakai token khusus
  `--accent-amber*`, `--status-green`, `--success*`, `--danger*`, `--info*`,
  `--logout*`, `--amber-*`, `--text-soft`, ditambah token footer
  `--footer-bg/--footer-text/--footer-link/--footer-social/--footer-muted` dan
  heading form `--form-heading`. Footer TIDAK memakai `var(--navy)` sebagai
  latar karena token itu berperan terang di dark; latar footer punya token
  sendiri (light `#102a4e` persis desain lama, dark `#0d1729`). Nilai dark
  token di atas BUKAN warna light yang dipertahankan: teks dicerahkan
  (amber `#f0c05a`, hijau `#63d6a0`, merah `#ff8f84`) dan latar kotak di-tint
  gelap transparan agar kontras tetap >= 4.5. Aturan ini lahir dari laporan
  teks tidak terbaca saat mode gelap; jangan memakai warna status light
  langsung di CSS baru, tokenisasi dulu.
- Pergantian tema berlangsung INSTAN tanpa animasi halaman — efek ripple
  View Transition sempat dibangun lalu dihapus atas keputusan pemilik. Yang
  beranimasi hanya cross-fade ikon Sun/Moon (rotate ±90deg + scale, 300ms).
  `prefers-reduced-motion: reduce` mematikan cross-fade tersebut.

Verifikasi terakhir theme toggle: `npm run lint` bersih, `npm run build`
sukses; mode instant terverifikasi CDP (tema berpindah, localStorage tersimpan,
persisten lintas halaman dan reload, fallback `prefers-color-scheme`, layout
mobile 390px, reduced-motion). Keterbacaan dark mode diaudit CDP dengan rasio
kontras WCAG >= 4.5 pada beranda, hasil riset, form masuk, dan state kosong
draft — 11 asersi lulus termasuk nilai token semantik dark. Skrip uji
sementara sudah dihapus.

Audit kontras dark mode terbaru (usai fitur tipografi): 32 asersi CDP lulus
(dark 29 + light 3). Audit menemukan dan memperbaiki dua pelanggaran WCAG di
dark: footer bertumpuk `var(--navy)` terang dengan teks terang (1.18-1.69:1)
kini berlatar `--footer-bg` `#0d1729` (5.62-11.66:1), dan heading form
hardcoded `#111827` (1.04:1) kini memakai `--form-heading` `#dbe7f6` di dark
(13.63:1). Nilai light kedua token dipertahankan byte-per-byte. Kartu berita
dikecualikan dari audit statis karena butuh API backend.

Rate limiter didefinisikan di `AppServiceProvider::configureRateLimiting()`.
Laravel 13 tidak menyediakan limiter `api` bawaan, jadi tanpa definisi ini
`throttleApi()` di `bootstrap/app.php` akan melempar exception.

| Limiter | Batas | Dipakai di |
|---|---|---|
| `api` | 60 per menit per user/IP | Seluruh route API |
| `proposal-write` | 10 per menit per user/IP | POST/PUT/DELETE proposal |
| `news-write` | 20 per menit per user/IP | POST/PUT/DELETE berita admin |
| `competition-write` | 15 per menit per user/IP | POST/PUT/DELETE lomba admin |
| `competition-registration` | 5 per menit per IP | Pendaftaran peserta lomba publik |
| `administrator-write` | 10 per menit per user/IP | POST/PUT/PATCH administrator (khusus superadmin) |
| `auth` | 5 per menit per email dan 20 per menit per IP | Login (`/api/auth/login`); tidak ada register |

## 7. API Proposal

Base URL frontend diambil dari `VITE_API_URL`, dengan fallback:

```text
http://127.0.0.1:8000/api
```

| Method | Endpoint | Auth | Fungsi |
|---|---|---|---|
| GET | `/api/research-proposals?status=submitted&page=1&per_page=10&search=...` | publik | Daftar proposal terkirim, paginated; pencarian opsional |
| GET | `/api/research-proposals?status=draft&page=1` | wajib pemilik | Daftar draft milik sendiri, paginated |
| GET | `/api/research-proposals?status=all` | opsional | Submitted plus draft milik sendiri, paginated |
| GET | `/api/research-proposals/{id}` | opsional | Detail; draft hanya untuk pemilik |
| GET | `/api/research-proposals/{id}/pdf` | tanda tangan URL | Streaming PDF dari storage privat |
| POST | `/api/research-proposals` | wajib | Tambah draft/submitted |
| PUT | `/api/research-proposals/{id}` | wajib pemilik | Perbarui |
| DELETE | `/api/research-proposals/{id}` | wajib pemilik | Hapus data dan PDF |

Respons daftar selalu berbentuk `data` dan `pagination` (`current_page`,
`last_page`, `per_page`, `total`). Item daftar adalah ringkasan tanpa BAB I-III;
isi lengkap hanya tersedia di endpoint detail. Setiap objek juga memuat
`pdf_url` dan `can_manage`. Frontend memakai flag tersebut untuk
menentukan aksi agar UI tidak menampilkan tindakan yang akan ditolak backend.

### Akses file PDF

PDF proposal disimpan di disk `local` (`storage/app/private/research-proposals`),
bukan disk `public`, sehingga tidak pernah terekspos lewat symlink
`public/storage`. Konstanta `PDF_DISK` dan `PDF_URL_TTL_MINUTES` di
`ResearchProposalController` memegang nama disk dan masa berlaku URL.

- `pdf_url` bukan lagi URL storage permanen, melainkan URL bertanda tangan
  sementara ke `research-proposals.pdf` dengan masa berlaku 30 menit. URL itu
  hanya terbit di respons yang sudah lolos `Gate` (`show` dan `index`), jadi
  draft orang lain tidak pernah memberikan URL PDF.
- Route `GET /api/research-proposals/{id}/pdf` memakai middleware `signed`, bukan
  `Gate::authorize`. Alasannya: tab baru browser tidak mengirim header
  `Authorization`, sehingga otorisasi bearer token tidak bisa dipakai untuk link
  `<a href>`. Tanda tangan yang kedaluwarsa, hilang, atau diubah menghasilkan
  403; `pdf_path` kosong atau file yang tidak ada menghasilkan 404.
- Respons memakai `Storage::disk(...)->response()` sehingga PDF ditampilkan
  inline dengan nama asli, dan diberi header `Content-Security-Policy` yang
  membatasi isi file.
- Jika di masa depan PDF perlu dibuka tanpa link (mis. viewer di dalam aplikasi),
  gunakan endpoint ini dengan URL bertanda tangan baru, jangan memindahkan file
  kembali ke disk `public`.

Otorisasi berada di `ResearchProposalPolicy`:

- `view`: proposal `submitted` boleh dibaca siapa pun; draft hanya pemilik.
- `update` dan `delete`: hanya pemilik.
- Proposal lama dengan `user_id` NULL tidak dapat diubah atau dihapus lewat API
  oleh siapa pun.

Request tambah/edit memakai `multipart/form-data` dengan field:

```text
action: draft | submit
researcher_name
proposal_title
institution
research_coordinates
chapter_one
chapter_two
chapter_three
pdf
```

Frontend mengirim edit melalui `POST` dengan `_method=PUT` agar upload multipart
diproses konsisten oleh PHP/Laravel.

Validasi saat `submit`:

- Semua field wajib.
- Setiap BAB maksimal 300 kata.
- File harus PDF dan maksimal 5 MB.
- Saat update, PDF baru opsional.

## 7B. API Berita

| Method | Endpoint | Auth | Fungsi |
|---|---|---|---|
| GET | `/api/news?limit=3` | publik | Berita terbaru untuk layout editorial Beranda; `limit` dijepit 1-10 |
| GET | `/api/news?page=1&per_page=9&search=...` | publik | Arsip berita terbit, paginated dan dapat dicari |
| GET | `/api/news/{slug}` | publik | Detail berita terbit |
| GET | `/api/admin/news?page=1&status=draft&search=...` | wajib admin | Daftar berita paginated, filter status, pencarian, dan jumlah per status |
| POST | `/api/admin/news` | wajib admin | Tambah berita dengan gambar opsional |
| PUT | `/api/admin/news/{id}` | wajib admin | Edit berita; gambar lama dihapus saat diganti |
| DELETE | `/api/admin/news/{id}` | wajib admin | Hapus berita dan gambar terkait |

Tabel `news` memiliki `status` `draft|published`. Beranda dan halaman detail
selalu mengambil data dari API; file frontend `src/data/news.js` sudah dihapus.
Gambar berita disimpan pada disk `public` di `storage/app/public/news`; jalankan
`php artisan storage:link` untuk menampilkannya. Seeder `NewsSeeder` memindahkan
tiga data berita awal tanpa gambar; unggah gambar melalui `/admin/berita`.

Gambar yang diunggah dioptimalkan di `NewsController::optimizeImage()` memakai
GD: sisi terpanjang dibatasi 1600px (bicubic) lalu dienkode ulang sebagai WebP
kualitas 82. Hasil hanya dipakai bila lebih kecil dari asli. Jika GD/dukungan
WebP tidak tersedia atau gambar tidak dapat diproses (mis. berkas palsu di
test, SVG, GIF animasi), asli disimpan apa adanya sehingga endpoint tidak gagal
karena optimasi. Untuk mengaktifkan optimasi di XAMPP, aktifkan `extension=gd`
di `php.ini`, pastikan dukungan WebP tersedia, lalu restart Apache. Validasi
tetap `image|max:5120` sebelum optimasi. Gambar lama sebelum fitur ini tidak
diproses ulang. Batasan: rotasi EXIF foto ponsel belum ditangani (ekstensi
`exif` tidak aktif); aktifkan bila orientasi miring menjadi masalah.

Perilaku yang harus dipertahankan:

- `index` hanya mengembalikan `status = published`, diurutkan
  `latest('published_at')` lalu `latest('id')`, dan mengosongkan kolom `content`
  supaya respons daftar tetap ringan. Tanpa `page/search/per_page`, endpoint
  memakai mode Beranda dengan `limit` 1-10 dan default 3. Jika salah satu
  parameter arsip itu ada, respons memakai `data` dan `pagination`; `per_page`
  default 9 dan maksimal 20. Pencarian mencakup judul, judul kartu, kategori,
  dan ringkasan. Draft tidak pernah masuk kedua mode publik.
- `adminIndex` memakai pagination default 10/maksimal 50, pencarian judul,
  judul kartu, dan kategori, serta filter `status=draft|published`. Respons
  juga memiliki `counts.total`, `counts.published`, dan `counts.draft` yang
  selalu menghitung seluruh data, bukan hanya halaman/filter aktif.
- `show` memakai `firstOrFail()` dengan filter `published`, jadi draft
  menghasilkan 404 untuk publik, bukan 403.
- Slug dibuat dari `slug` bila dikirim, jika kosong dari `title`, lewat
  `Str::slug()` dan divalidasi unik dengan `Rule::unique(...)->ignore($news)`.
- `published_at` diisi `now()` saat status `published` dan dikosongkan saat
  `draft`. Saat edit, `published_at` lama dipertahankan supaya tanggal terbit
  tidak bergeser setiap kali berita disunting.
- Gambar opsional maksimal 5 MB per file. `image` adalah gambar/poster utama
  untuk halaman detail, `homepage_thumbnail` adalah thumbnail landscape khusus
  kartu Beranda, dan `secondary_image` adalah dokumentasi tambahan di isi
  detail. Saat diganti, file lama dihapus dari disk `public`; saat berita
  dihapus, ketiga gambar ikut dihapus.
- Frontend mengirim edit lewat `POST` dengan `_method=PUT`, sama seperti proposal.

Otorisasi berada di `NewsPolicy`. `viewAny`, `create`, `update`, dan `delete`
semuanya hanya untuk role `admin`; peneliti mendapat 403 dan tamu 401. Baca
publik tidak melewati policy.

Isi berita dirender sebagai teks biasa di React, bukan `dangerouslySetInnerHTML`.
Jangan mengubahnya menjadi HTML mentah tanpa sanitasi, karena kolom `content`
diisi lewat form admin dan akan menjadi celah XSS.

Hapus berita dari `/admin/berita` memakai dialog in-app `DeleteNewsModal`
(wrapper `ConfirmModal`), bukan `window.confirm()`. Tombol `Hapus` membuka
dialog yang menampilkan judul berita, dan DELETE dikirim setelah tombol
`Hapus Berita` ditekan. Halaman memakai guard `if (deletingId !== null) return`
agar klik ganda tidak mengirim DELETE dua kali.

## 7C. API Lomba

| Method | Endpoint | Auth | Fungsi |
|---|---|---|---|
| GET | `/api/competitions?page=1&per_page=9` | publik | Daftar lomba paginated; mendukung `search`, `status`, dan `type` |
| GET | `/api/competitions/options` | publik | Jenis lomba dan lomba yang status/periode pendaftarannya aktif |
| POST | `/api/competitions/{id}/registrations` | publik | Mengirim data pendaftaran peserta |
| GET | `/api/competitions/{id}/guideline` | publik | Menampilkan Juknis PDF dari storage privat |
| GET | `/api/admin/competitions` | wajib admin | Daftar pengelolaan, filter, pagination, dan jumlah per status |
| POST | `/api/admin/competitions` | wajib admin | Tambah lomba dan Juknis |
| PUT | `/api/admin/competitions/{id}` | wajib admin | Edit lomba; Juknis baru opsional |
| DELETE | `/api/admin/competitions/{id}` | wajib admin | Hapus lomba dan Juknis |

Payload lomba berisi `code`, `name`, `description`, `opening_date`,
`closing_date`, `status` (`open|closed`), `type` (`Lomba untuk ASN`, `Lomba
untuk OPD`, atau `Lomba untuk Masyarakat`), dan `guideline`. Kode wajib unik,
tanggal penutupan tidak boleh sebelum pembukaan, dan Juknis wajib berupa PDF
maksimal 10 MB saat create. Frontend mengirim edit multipart melalui `POST`
dengan `_method=PUT`, seperti modul upload lain.

Juknis disimpan di disk `local` pada
`storage/app/private/competition-guidelines`; jangan dipindahkan ke disk publik.
Endpoint file melakukan streaming dengan header CSP. Saat file diganti atau
record dihapus, file lama ikut dihapus. `CompetitionPolicy` membatasi seluruh
aksi admin kepada role `admin` dan `superadmin`; daftar serta Juknis tetap dapat
dibaca publik.

Form publik memakai dua dropdown berjenjang: `type` memilih jenis lomba dan
`competition_id` memilih nama lomba aktif pada jenis tersebut. Payload peserta
yang benar-benar disimpan hanya `name`, `nik`, `address`, dan `product_name`;
jenis serta nama lomba diambil dari relasi competition agar tidak dapat
dipalsukan oleh request. NIK wajib tepat 16 digit dan unik per lomba. Endpoint
menolak lomba berstatus tutup, belum memasuki tanggal pembukaan, atau telah
melewati tanggal penutupan. Endpoint publik ini dibatasi 5 request per menit
per IP.

## 8. Database

Tabel utama: `research_proposals`.

Kolom penting:

```text
id
user_id: nullable, foreign key ke users, nullOnDelete
researcher_name
proposal_title
institution
research_coordinates
chapter_one
chapter_two
chapter_three
pdf_path
pdf_original_name
status: draft | submitted
verification_status: pending | approved | rejected
review_note: nullable
reviewed_by_id: nullable, foreign key ke users, nullOnDelete
reviewed_at: nullable
submitted_at
created_at, updated_at
```

Empat kolom verifikasi di atas adalah struktur legacy dari migration lama.
Fitur verifikasi sudah dihapus dari frontend, route API, controller, policy,
dan respons proposal pada 27 September 2026. Kolom tidak di-drop agar migration
dan data lama tetap kompatibel; jangan menghidupkan workflow verifikasi hanya
karena kolom tersebut masih ada.

Tabel pendukung: `users` dan `personal_access_tokens` (Sanctum). Kolom
`users.role` memiliki default `researcher`; nilai yang digunakan adalah
`researcher` (legacy), `admin`, dan `superadmin`. Kolom boolean
`users.is_active` default `true` menentukan apakah administrator boleh login
dan menggunakan endpoint terlindungi. Factory menyediakan state `admin()`,
`superAdmin()`, dan `inactive()`. Helper model `isAdministrator()` menerima
admin/superadmin; `isSuperAdmin()` hanya menerima superadmin.

Tabel `news` menyimpan `user_id` (nullable, nullOnDelete), `title`, `card_title`,
`slug` unik, `category`, `summary`, `content`, `image_path`,
`homepage_thumbnail_path`, `secondary_image_path`, `status`
(`draft|published`, terindeks), `published_at`
(nullable, terindeks), dan timestamps. `NewsFactory` default menghasilkan berita
`published` dengan state `News::factory()->draft()` untuk berita draft.

Tabel `competitions` menyimpan `user_id` nullable, `code` unik, `name`,
`description`, `opening_date`, `closing_date`, `status`, `type`,
`guideline_path`, `guideline_original_name`, dan timestamps. Migration
`2026_09_29_000000_create_competitions_table.php` telah diterapkan pada database
development tanggal 29 September 2026.

Tabel `competition_registrations` menyimpan `competition_id` dengan
`cascadeOnDelete`, `name`, `nik`, `address`, `product_name`, dan timestamps.
Kombinasi `competition_id + nik` unik sehingga satu NIK tidak dapat mendaftar
dua kali pada lomba yang sama. Migration
`2026_09_29_120000_create_competition_registrations_table.php` sudah diterapkan
pada database development tanggal 29 September 2026.

`user_id` dibuat nullable supaya proposal yang dibuat sebelum autentikasi ada
tetap tersimpan. Proposal seperti itu hanya bisa dibaca lewat API.

`pdf_path` menyimpan path relatif terhadap disk `local`, contoh
`research-proposals/xxxx.pdf`. File fisiknya ada di
`backend/storage/app/private/research-proposals`. Kalau disk PDF diganti,
pastikan file lama ikut dipindahkan dengan path relatif yang sama supaya nilai
`pdf_path` di MySQL tetap cocok.

Jangan menghapus database, migration, proposal pengguna, atau file storage saat
melakukan pengujian. Gunakan record dengan judul unik dan bersihkan hanya record
uji yang dibuat sendiri.

## 9. Aset dan Tampilan

### Wajib membaca skill desain

Sebelum mengerjakan desain, redesign, atau perubahan visual frontend apa pun,
agent WAJIB membaca instruksi skill desain berikut dan menjalankan mesin
pencarinya ketika butuh panduan:

```text
.agents/skills/ui-ux-pro-max/SKILL.md
```

Skill desain utama proyek ini adalah `ui-ux-pro-max`; ia menggantikan skill
Codex `design-taste-frontend` yang dirujuk pada revisi AGENTS.md sebelumnya dan
yang tidak lagi tersedia di repo maupun diverifikasi di lingkungan Codex.
Aturan ini mencakup perubahan layout, komponen, warna, tipografi, spacing,
responsive behavior, animasi, navbar, halaman, form, tabel, dan elemen visual
lain. Gunakan hanya panduan skill yang relevan dengan konteks pekerjaan, lalu
tetap utamakan instruksi eksplisit pengguna, design system Rumah BRIDA,
aksesibilitas, dan pola codebase yang sudah ada. Perubahan backend murni yang
tidak memengaruhi tampilan tidak wajib membaca skill tersebut.

### Skill desain UI/UX Pro Max (Codebuff/Freebuff)

Untuk pekerjaan desain di sesi Codebuff/Freebuff, skill intensi UI/UX
`ui-ux-pro-max` (sumber https://github.com/nextlevelbuilder/ui-ux-pro-max-skill,
MIT, v2.13.0) terpasang lokal di `.agents/skills/ui-ux-pro-max/`. Isinya
`SKILL.md` dengan frontmatter yang dibaca Freebuff, data CSV (styles, colors,
typography, products, ux-guidelines, reasoning, dsb.), `scripts/search.py`,
`core.py`, `design_system.py` (Python 3 stdlib, tanpa dependency), serta
`references/quick-reference.md` dan `references/pro-rules.md`.

Jalankan mesin pencari dari project root:

```bash
python .agents/skills/ui-ux-pro-max/scripts/search.py "<query>" --design-system
python .agents/skills/ui-ux-pro-max/scripts/search.py "<query>" --domain style
python .agents/skills/ui-ux-pro-max/scripts/search.py "<query>" --stack react
```

Proyek ini dideteksi sebagai React 19 + Vite + CSS biasa, jadi pakai
`--stack react` dan terjemahkan rekomendasi Tailwind ke token/CSS variables yang
sudah ada. Aturan pemakaian pada proyek ini:

- Output skill (pattern, style, palet tips, chart, checklist) hanya panduan;
  identitas navy-putih-kuning, token light/dark, font self-host, ikon lucide,
  reduced-motion, kontras >= 4.5, dan komponen pola yang ada tetap utama.
  Jangan menambah dependency atau file font baru dari rekomendasi Google Fonts
  tanpa keputusan pengguna (situs wajib jalan offline).
- Jangan memodifikasi isi `.agents/skills/ui-ux-pro-max/` kecuali memperbarui
  SKILL.md agar path script tetap akurat untuk Freebuff.
- Checkout referensi lengkap repo upstream berada di `ui-ux-pro-max-skill/`
  (untracked, bukan bagian aplikasi); skill yang dipakai agent adalah salinan
  di `.agents/skills/`, bukan checkout itu.

Semua gambar berada di `frontend/src/assets/image/`:

- `Background.jpeg`: hero dan dekorasi beranda; dipakai ulang sebagai latar
  cadangan gerbang video (3840x2080, ~4,5 MB) sehingga tidak ada berkas gambar
  baru yang diunduh dan cache-nya sudah hangat saat beranda dirender.
- `logo-fix.webp`: logo navbar (320px, alpha; 11 KB, pengganti `logo_fix.png`
  207 KB). Wordmark-nya navy. Dipakai di navbar mode terang, halaman login, dan
  **gerbang video**, karena gerbang berlatar plat kertas terang sehingga justru
  wordmark navy inilah yang terbaca.
- `logo-fix-dark.png`: varian wordmark putih (234 KB). Hanya untuk latar gelap:
  navbar dark mode dan panel gelap di halaman login. Jangan dipakai di gerbang,
  karena wordmark putihnya hilang total di atas kertas `#fbf9f4`.
- `logo-rumah-brida.webp`: logo putih footer (384px, alpha; 15 KB, pengganti
  `logo_rumah brida.png` 579 KB). Ukuran ekspor sengaja 2x lebar tampil
  (navbar 154px, footer 128px) agar tajam di layar retina.
- `tenun-sulteng-light.jpg` dan `tenun-sulteng-dark.jpg`: motif kain tenun
  Sulawesi Tengah. Halaman wizard dan halaman daftar mengimpornya lalu
  menuliskannya ke custom property inline `--tenun-light`/`--tenun-dark`, yang
  dipakai `.tenun-bg`/`.tenun-page` di `App.css`. Jangan pindahkan ke
  `public/`: Vite perlu mem-hash berkas ini seperti aset lain.
- Aset berita statis (`berita 1.jpeg`, `berita 2.jpeg`) sudah dihapus; gambar
  berita kini diunggah admin ke disk `public` dan dioptimalkan backend.

Chevron submenu dibuat dengan CSS melalui `AnimatedChevron.jsx`; tidak memakai
Lottie atau dependency animasi. Tambahkan item ke array `submenu` di `Header.jsx`
agar chevron dan dropdown muncul otomatis.

Footer memakai `lucide-react` untuk ikon alamat, telepon, dan email, serta
`react-icons/fa6` untuk YouTube, Facebook, Instagram, dan TikTok. Jangan
mengganti ikon SVG ini dengan GIF. Animasi hanya aktif saat hover/focus:
ikon kontak naik sedikit, sedangkan ikon media sosial naik dan membesar ringan.
`prefers-reduced-motion: reduce` mematikan transform animasi tersebut.

Indikator aktif navbar memakai kelas `.is-active` pada link atau trigger menu.
Garis kuning `var(--yellow)` dibuat dengan pseudo-element `::after`, menggunakan
`transform: scaleX()` dan transition 240ms; garis tampil untuk menu aktif dan
juga muncul halus saat hover atau fokus keyboard pada menu lain. Status aktif
ditentukan `Header.jsx` dari `window.location.pathname` dan hash: Beranda untuk
`/` atau `#beranda`, Inovasi untuk `#inovasi`, Lomba untuk `/lomba/...` dan
`/admin/lomba`, serta Riset
untuk seluruh route `/riset/...`. Jangan gunakan selektor `li:first-child`
untuk indikator aktif, karena akan membuat Beranda selalu aktif.

`NewsSection.jsx` memakai layout editorial dari maksimal tiga berita terbit.
Item pertama menjadi berita utama, dua berikutnya pendamping; mobile disusun
vertikal. Carousel lama tidak lagi digunakan. Lihat bagian 12D di
`docs/agents/history/changelog-2026.md` untuk state loading/error, fallback
gambar, dan komponen layanan terbaru.

### Gerbang video sambutan beranda

`frontend/src/components/IntroVideoGate.jsx` menampilkan video sambutan satu
kali per tab sebelum beranda tampil. Video **berputar terus** (`loop`) dan blok
sambutan selalu terpampang di atasnya, jadi tidak ada fase, `onEnded`, atau
timer durasi apa pun. Detail yang harus dijaga:

- Video dimuat dari aset publik `frontend/public/media/intro-rumah-brida.mp4`
  via path absolut `/media/intro-rumah-brida.mp4`. **Jangan** pindahkan ke
  `src/assets`; Vite menyalin `public/` apa adanya ke `dist/media/` sehingga
  video tidak masuk bundel JS. Nama file tanpa hash, jadi mengganti video
  harus mempertahankan nama atau memperbarui konstanta `VIDEO_SRC`.
- **Video tidak punya track audio** (di-encode `-an`). Autoplay senyap karena
  itu satu-satunya jalur: `video.play()` lalu `.catch()` memanggil
  `setVideoFailed(true)` sehingga latar jatuh ke foto. Atribut `muted` pada
  `<video>` tetap wajib walau tanpa audio, karena Safari/iOS memblokir autoplay
  tanpa atribut itu. Tombol bisukan/nyalakan suara, state `muted`, dan ramp
  volume `requestAnimationFrame` sudah dihapus — jangan dihidupkan kembali
  selama video masih tanpa audio.
- Spesifikasi encode aset saat ini: H.264 (`libx264`), 1920x1080, 30 fps,
  `yuv420p` bt709, CRF 24 preset `slow`, tanpa audio, `-movflags +faststart`
  (moov di depan `mdat` agar video mulai tanpa mengunduh seluruh berkas).
  Ukuran turun dari 17,4 MB (1080p60 + audio AAC) menjadi ~8,4 MB. Perintah
  penggantian berikutnya:
  `ffmpeg -i sumber.mp4 -c:v libx264 -crf 24 -preset slow -r 30 -pix_fmt yuv420p -an -map_metadata -1 -movflags +faststart intro-rumah-brida.mp4`.
  Karena `loop` dipakai, durasi tidak lagi memengaruhi logika komponen: video
  boleh berapa pun panjangnya tanpa menyentuh JSX.
- **`loop` wajib dan `onEnded` dilarang.** Video tidak pernah "selesai", jadi
  tidak ada transisi state yang perlu ditunggu dan tidak ada
  `STALL_TIMEOUT_MS`/`setTimeout` jaring pengaman — keduanya dihapus bersama
  arsitektur fase. Bila `loop` dilepas, blok sambutan akan menutupi frame
  terakhir yang membeku.
- **Video tidak di-mount di mobile dan saat reduced-motion.**
  `showVideo = !narrow && !reducedMotion && !videoFailed` dengan
  `NARROW_QUERY = '(max-width: 767px)'`. Karena `<video>` baru dirender saat
  `showVideo` benar, browser **tidak pernah meminta** 8,4 MB di ponsel; latar
  memakai foto. Ini keputusan unduhan, bukan keputusan tampilan: gerbangnya
  tetap muncul di mobile.
- Aksesibilitas: fokus awal dipasang di gerbang (`tabIndex={-1}` plus
  `.intro-gate:focus { outline: none }`) agar Tab tidak menyasar halaman
  belakang, focus trap pada `FOCUSABLE_SELECTOR`, Escape memanggil
  `onEnter('/')`, gulir halaman dikunci dan dipulihkan (pola sama dengan
  `ConfirmModal`), serta `prefers-reduced-motion` mematikan animasi dan
  memakai foto sebagai latar.
- **Kontrol tunggal adalah tombol Jeda/Putar**, bukan tombol lewati. Video
  berputar terus, jadi WCAG 2.2.2 (Pause, Stop, Hide) mewajibkan kontrol jeda.
  Tombolnya ikon-saja 44x44px (`border-radius: 50%`, `padding: 0`) di
  `.intro-gate-controls` (`role="group"` + `aria-label`), dengan `aria-label`
  dan `title` dinamis "Jeda video"/"Putar video". Jangan kembalikan ke pill
  berteks atau biarkan melebar penuh di mobile.
- **Scrim hanya memisahkan kontrol dari frame, bukan penanggung kontras.**
  `.intro-gate-scrim` adalah gradien hitam netral tanpa `transition`:
  `rgba(6,12,22,.30)` di atas → `.10` 30% → `.05` 55% → `.34` di bawah.
  Hitam murni, bukan navy, supaya warna video tidak bergeser ke biru.
  Kadarnya ringan karena teks sudah duduk di permukaan sendiri (panel kertas
  untuk judul, tile putih untuk label). Versi `.58/.28/.12/.42` membuat langit
  siang berubah jadi navy pekat dan membunuh saturasi video.
  Jangan kembalikan veil kertas rata `rgba(251, 249, 244, .4)` — itu memutihkan
  seluruh video. Jangan pula menaikkan kadar di atas `.40`: scrim tidak lagi
  memikul keterbacaan, jadi menggelapkannya hanya merusak video.
- **Foto gedung adalah latar cadangan, bukan latar fase.** `.intro-gate-photo`
  (dirender di antara `<video>` dan `.intro-gate-scrim`) memakai
  `Background.jpeg` dengan `center center / cover` dan `opacity: 1` sejak awal.
  Foto baru dilepas lewat `.intro-gate.is-video-live` setelah event `playing`
  benar-benar terjadi, supaya tidak ada kedipan latar kertas kosong antara
  decode dan paint frame pertama. Kelas itu **diturunkan** (`showVideo &&
  videoStarted`), bukan
  state sendiri, sehingga menyempitkan layar atau mematikan reduced-motion
  otomatis mengembalikan foto. Memakai ulang aset hero berarti tidak ada berkas
  gambar baru dan cache-nya sudah hangat untuk beranda. Jangan menambahkan
  `blur`, `contain`, atau aset baru tanpa keputusan pemilik.
- **Band judul adalah satu-satunya penanggung kontras judul.** Arah visualnya
  mengikuti `brida.jatengprov.go.id`: video penuh, lalu **hanya** crest logo +
  kicker + `<h1>` yang punya permukaan — `.intro-gate-headline` adalah band putih
  tembus pandang `rgba(255, 255, 255, .58)`, `border-radius: 0`,
  `max-width: 860px`, tanpa `box-shadow`, **tanpa `backdrop-filter`**. Crest
  logo duduk **di atas** band dan menempel 0px ke tepinya (menyatu jadi satu
  siluet rumah), tile navigasi di **bawahnya**.
  Ini pembeda dari desain lama yang ditolak: dulu satu plat `.96` membungkus
  **seluruh** gerbang termasuk tile, plus border rambut, garis atas kuning, dan
  radius 4px, sehingga terbaca sebagai kotak modal, bukan halaman sambutan.
  Jangan bungkus `.intro-gate-welcome` dengan background/border/box-shadow.
  Warna gerbang adalah **nilai tetap, bukan token tema**, supaya tampil identik
  di mode terang maupun gelap.
  **Ketiadaan blur adalah salinan stylesheet referensi, bukan selera.**
  `post-5651.css` milik Jateng menetapkan panel judulnya
  `background-color: #FFFFFF8C` (0x8C/255 = `.549`), `max-width: 568px`, tanpa
  radius/border/shadow. Alpha kita `.58` — sengaja sedikit di atas `.549` agar
  kicker navy punya margin AA; lihat catatan kontras di bawah. Seluruh CSS mereka memuat **nol** kemunculan
  `backdrop-filter` dan **nol** `blur`; yang tampak lumer di screenshot Jateng
  adalah motion blur yang sudah terbakar di berkas video mereka. Jangan
  menyimpulkan efek CSS dari screenshot video.
  Sejarah: `.82` terlalu pekat (deviasi standar luminans 0.05, energi tepi
  0.001 → bidang putih mati), lalu `.62` + `blur(12px)` membuat band terbaca
  **abu keruh** karena blur melumerkan kusen pintu gelap dan `saturate(1.1)`
  menambah keruh. Alpha band sekarang `.58` (bukan `.55`); rentang aman `.54–.58`
  — di bawah `.54` kicker navy gagal AA, di atas `.58` gedung di belakang band
  hilang dan panel kembali terbaca sebagai kartu modal.
  **Konsekuensi yang diterima sadar:** tulisan "Badan Riset Dan Inovasi Daerah
  BRIDA Sulawesi Tengah" yang terbakar di tengah video kini ikut terbaca di
  belakang judul. Itu dipilih karena paritas dengan referensi lebih penting dan
  teks itu bagian sah dari video. **Jangan pasang kembali blur** tanpa membuang
  caption dari berkas video lebih dulu — dan kalau itu dilakukan, perbarui
  catatan ini bersamaan.
  `prefers-reduced-transparency: reduce` mengubah band, crest, dan tile jadi
  `#ffffff` penuh dan tetap melepas `backdrop-filter`. Crest **wajib** ikut jadi
  putih penuh di mode ini; kalau hanya band yang diopakkan, tepi bawah crest
  tidak lagi menyatu dengan band dan siluet rumahnya terbelah dua.
  Kontras diukur di browser pada frame video terburuk (t=4.5, caption terbakar),
  bukan diasumsikan. Angka lama di sini (6.63:1 / 5.80:1) salah hitung dan sudah
  dibuang. Hasil probe pada alpha `.58`: judul `#0f172a` 8.16:1 dan kicker
  `#0b2347` 7.79:1 @1440px; 7.91:1 / 6.41:1 @768px; 6.03:1 / 7.88:1 @375px.
  Yang diukur adalah komposit di area band yang menimpa frame paling **gelap**,
  karena teksnya gelap — bukan frame paling terang seperti asumsi awal.
  **Titik rapuh gerbang ini adalah tile, bukan band.** Label tile 12px di atas
  komposit `255 × .49 = 125` hanya 3.79:1 (gagal AA), jadi alpha tile dinaikkan
  ke `.55` (4.66:1). Ambang lolos AA untuk label navy di atas permukaan putih
  tembus pandang adalah alpha `.540` — di bawah itu gagal. Ikon memakai ambang
  grafis 3:1 (WCAG 1.4.11), bukan 4.5:1; stroke tipis terukur 3.89–5.19:1 karena
  piksel yang tersampel adalah piksel anti-alias, jadi jangan membandingkannya
  dengan ambang teks.
- **Blok sambutan**: logo lockup `logo-fix.webp` (wordmark navy — varian putih
  `logo-fix-dark.png` hilang total di atas permukaan putih), kicker navy
  `#0b2347` "Selamat Datang", `<h1>` "BRIDA Provinsi Sulawesi Tengah", lalu
  `<nav aria-label="Navigasi cepat Rumah BRIDA">` berisi 6 tile dari `NAV_CARDS`:
  Website `/`, Info Publik `/info-publik`, Lomba `/lomba/pendaftaran`,
  SP4N-LAPOR, Instagram, YouTube.
  **Logo duduk di dalam crest atap `.intro-gate-crest`, dan crest itu duduk di
  luar `.intro-gate-headline`.** Ini pembalikan sadar dari aturan lama "logo
  mengapung langsung di atas video": logo sekarang punya permukaan sendiri
  berbentuk siluet rumah, bukan telanjang di atas frame. Yang **tidak** berubah
  adalah invariant intinya — crest beserta logonya tetap **di luar** band, tetap
  **sebelum** `.intro-gate-headline` dibuka, tetap `display: block` sehingga
  ter-center. Kalau crest masuk ke dalam band, band memanjang jadi kartu modal
  lagi; itu regresi yang sama seperti sebelumnya, hanya dengan nama elemen baru.
  Bentuk crest: satu `clip-path: polygon(...)` 8 titik pada satu elemen (ridge
  36%–64%, atap setinggi `--crest-roof`, badan di-inset 6% agar genting
  menjorok). Atap dan badan **tidak** boleh dipecah jadi dua div — sambungannya
  memunculkan garis gelap rambut di DPR fraksional. `width: fit-content` +
  `margin: 0 auto` (tanpa margin bawah) membuat lebar crest mengikuti logo dan
  tepi bawahnya menempel **0px** ke tepi atas band; terukur 0.0px di 1440, 1024,
  768, dan 375. Alpha `.58` **identik** dengan band, bukan angka bebas: tepi
  bawah crest lenyap ke dalam band sehingga terbaca satu siluet, dan seluruh
  penjaga kontras WCAG yang sudah ada tetap berlaku tanpa dilonggarkan.
  Kemiringan ~15° (atap 34px pada crest 254px), bukan 30–35°: atap 34° akan
  setinggi 72px — lebih tinggi dari logonya sendiri. Yang membuatnya terbaca
  "rumah" adalah genting yang menjorok, bukan kemiringannya.
  **Keterbatasan teknis:** `clip-path` tidak bisa diberi border, jadi siluet
  crest tidak punya garis tepi penolong. Ini **belum terbukti** merusak
  keterbacaan: screenshot CDP pada 1440, 1024, 768, dan 375 — termasuk frame
  tengah video (t=4.5) — menunjukkan crest terbaca. Jangan menambal dengan
  border (dipotong `clip-path`), `box-shadow` (mengembalikan kesan kartu
  melayang), atau isian navy tipis (mengubah warna siluet yang sudah disetujui)
  kecuali pemilik melaporkan sendiri bahwa crestnya tak terlihat.
  Tile berbentuk vertikal — ikon besar navy di atas label uppercase — dalam satu
  baris 6 kolom (`repeat(6, minmax(0, 1fr))`), lalu 3 kolom ≤1023px dan 2 kolom
  ≤767px. Permukaannya `rgba(255,255,255,.55)`, radius `15px`, `border: none`,
  ikon `#16305c`; label navy.
  **Tile lebih tipis dari band** (`.55` vs `.58`) seperti referensi, tapi `.49`
  milik referensi (`#FFFFFF7D`) **tidak** dipakai karena terbukti gagal AA saat
  diukur (3.79:1); lihat catatan kontras di atas. Jangan mengembalikannya demi
  "paritas angka" — paritas visual tetap terjaga, keterbacaan tidak boleh kalah.
  Kaca gelap berlabel putih membuat label nyaris tak terbaca di atas bagian
  video yang terang, dan tidak ada lagi tile "utama" bergaya navy solid.
  **`/riset` dan `/inovasi` sengaja tidak dipakai** karena keduanya `adminOnly`
  di `Header.jsx`, dan gerbang ini layar pertama pengunjung tanpa sesi.
- Semua jalan keluar menandai sesi: kartu internal memanggil `onEnter(href)`
  (yang menulis `brida-intro-seen` lalu `pushState` + `popstate`), kartu
  eksternal membuka tab baru dengan `target="_blank" rel="noopener noreferrer"`
  dan sengaja melewati `preventDefault` sehingga flag tidak tertulis.
- Urutan kemunculan lewat `animation-delay`, bukan `setTimeout` berantai: crest
  0ms, kicker 160ms, judul 300ms, lalu 6 kartu 520/600/680/760/840/920ms
  (`560ms cubic-bezier(.22, 1, .36, 1) both`). Animasi dipasang di
  `.intro-gate-crest`, **bukan** di `.intro-gate-logo`: crest adalah permukaan
  putih yang terlihat, jadi seluruh siluet naik sebagai satu bentuk. Kalau
  keduanya dianimasikan, opacity-nya berlipat (0.5 x 0.5) dan logonya tampak
  telat muncul dibanding atapnya.
- `.intro-gate` dan `.intro-gate-video` memakai latar navy tetap `#0b2347`,
  **bukan** `var(--navy-deep)` maupun token tema lain, karena token berubah
  menjadi biru terang di dark mode. Navy ini hanya terlihat sesaat sebelum
  video/foto ter-paint; ia bukan latar visual yang dituju.
- Kontrol video memakai kaca gelap tipis (`rgba(6,12,22,.38)` + `blur(6px)`),
  karena ia duduk di atas video gelap di tepi bawah. Panel identitas dan tile
  memakai permukaan terang alpha murni **tanpa** `backdrop-filter` (lihat di
  atas); tidak perlu fallback `@supports`: `prefers-reduced-transparency` sudah
  menangani kasus permukaan opak.
- Autoplay bersuara tidak dapat diuji di Chrome headless tanpa flag
  `--autoplay-policy=no-user-gesture-required`; sejak audio dihapus, autoplay
  senyap justru dapat diuji headless tanpa flag tambahan.
- Regresi dijaga `frontend/tests/intro-gate.test.mjs` (statis terhadap
  `IntroVideoGate.jsx` dan `App.css`), termasuk assertion yang mewajibkan
  `loop`, melarang `onEnded`, mewajibkan scrim **ber-gradien** hitam netral
  dengan stop teratas ≤ `.34`, mewajibkan panel `.intro-gate-headline`
  `rgba(255, 255, 255, .58)` **tanpa** `backdrop-filter`, mewajibkan tile
  `rgba(255, 255, 255, .55)` yang tetap lebih tipis dari band, berlabel navy,
  mewajibkan latar `#0b2347`, mewajibkan logo `logo-fix.webp` di dalam crest
  atap yang berdiri di luar band, mewajibkan crest memakai **satu** `clip-path`
  polygon 8 titik dengan alpha **sama** dengan band dan `margin: 0 auto`
  (sehingga tepi bawahnya menempel band), melarang rute admin di `NAV_CARDS`,
  dan melarang `var(--navy-deep)` pada gerbang. Tes juga menghitung rasio
  kontras WCAG untuk kasus terburuk
  (permukaan menimpa frame nyaris hitam), jadi menurunkan alpha di bawah `.540`
  akan menggagalkan tes — bukan sekadar mengubah angka yang dibandingkan.
- **Jangan ukur layout mobile lewat `--window-size` Chrome di Windows.** Chrome
  memaksa lebar window minimum sekitar 500px, lalu `--screenshot` memotong
  capture di lebar yang diminta; hasilnya tile terlihat meluber padahal layout
  benar. Pakai CDP (`Emulation.setDeviceMetricsOverride` +
  `Page.captureScreenshot`); `document.documentElement.scrollWidth` harus sama
  dengan `innerWidth` sebelum menyimpulkan ada overflow.

### Tipografi

Font dimuat self-host lewat npm (@fontsource), bukan Google Fonts CDN, supaya
tidak ada request pihak ketiga saat runtime dan tetap jalan offline:

- Dependency: `@fontsource-variable/inter` dan
  `@fontsource-variable/plus-jakarta-sans`. Import `wght.css` keduanya ada di
  `main.jsx`, SEBELUM `./index.css`. Jangan ganti ke `index.css` (ikut
  menyertakan subset italic yang tidak dipakai) dan jangan hapus import-nya —
  tanpa itu CSS memuat nama font yang tidak pernah diunduh dan seluruh situs
  kembali memakai font fallback OS (Segoe UI/Arial/Roboto) sehingga tampilan
  berbeda di tiap perangkat.
- Font body: `'Inter Variable', Inter, "Segoe UI", Arial, sans-serif` pada
  `:root` di `index.css`.
- Font display: token `--font-display` di `:root` App.css berisi
  `'Plus Jakarta Sans Variable', 'Plus Jakarta Sans', 'Inter Variable', ...`.
  Dipakai oleh `h1, h2, h3`, `.modal-target`, semua `button`, tombol yang
  dibuat dari link (`a.primary-button`, `.account-button`, `.result-action`,
  `.account-menu-link`, `.account-menu-logout`, `.mobile-account-actions a`,
  `.primary-form-link`, `.secondary-form-link`, `.results-header > a`,
  `.proposal-detail-actions a`), serta input/select/textarea pada
  `.research-form-card`, `.admin-news-form`, dan `.admin-result-item`. Aturan
  input dan daftar link-tombol ini wajib dipertahankan: form control tidak
  mewarisi `font-family`, dan banyak tombol di UI ini adalah `<a>` bukan
  `<button>`, jadi tanpa itu keduanya dirender font sistem default dan
  terlihat tak serasi.
- Weight 800 pada kicker/label kini asli (Plus Jakarta Sans variable punya
  rentang 200-800); sebelumnya fake-bold di Arial/Segoe UI yang hanya sampai
  700. `font-synthesis: none` di `index.css` mencegah bold palsu.
- Kedua font variable memakai `font-display: swap` bawaan fontsource dan
  dipecah per unicode-range; Vite hanya mengirim subset yang terpakai
  (latin + latin-ext, total ~75 KB).

Verifikasi terakhir tipografi: `npm run lint` bersih, `npm run build` sukses
dengan kedua font ter-bundle, dan diuji di Chrome headless (CDP) dengan 27
asersi lulus: font terunduh (document.fonts), penerapan Jakarta Sans pada
h1/CTA/input/tab dan Inter pada body/paragraf di desktop 1440px, seluruh
geometri navbar mengambang (puncak 76px/logo 58px, scroll fixed top 14px
82vw glass radius 30px blur, logo 48px, kembali ke sticky, reduced-motion
1ms tanpa gather), serta mobile 390px (header 68px, h1 36px via breakpoint
420px, scroll floating 60px radius 24px logo 44px, hamburger + panel akun
mobile + theme toggle 34px, submenu Riset via klik, tanpa overflow
horizontal). Skrip uji sementara sudah dihapus, bukan bagian repo.

### Submenu berbasis klik

Submenu hanya terbuka lewat klik, bukan hover atau focus.

`Header.jsx`:

- State `openMenu` menyimpan label menu yang aktif, jadi hanya satu submenu
  terbuka sekaligus. `toggleSubmenu(label)` membuka/menutup, `closeAll()`
  menutup submenu sekaligus menu mobile.
- Menu bersubmenu dirender sebagai `<button class="nav-trigger" type="button">`
  dengan `aria-expanded` dan `aria-controls` yang menunjuk id panel
  `submenu-<label>` (helper `submenuId()`, contoh `submenu-riset`). Menu tanpa
  submenu tetap `<a>` biasa dan memanggil `closeAll` saat diklik.
- Karena trigger kini tombol, klik `Riset` tidak lagi menavigasi ke
  `/riset/proposal`. Navigasi tetap tersedia lewat item submenu.
- `li` mendapat kelas `is-open` saat submenu aktif; `AnimatedChevron` menerima
  prop `open` yang menambah kelas `is-open` pada `.chevron-icon`.
- `useEffect` aktif saat submenu atau menu akun terbuka. Klik di luar header
  menutup keduanya, sedangkan klik di luar area akun menutup dropdown akun.
  Tombol Escape mengembalikan fokus ke trigger yang aktif. Tombol hamburger
  ikut mereset submenu dan dropdown akun.
- Saat masuk, area kanan setelah tombol `Lapor` menggunakan satu tombol profil
  `.profile-button` berisi avatar inisial dari nama pengguna dan chevron.
  Dropdown `.account-menu` menampilkan nama, email atau role, serta aksi logout
  dengan ikon `LogOut` dari `lucide-react`. Akses `Draft Saya` berada di
  dropdown ini memakai ikon `FileText`, sehingga submenu Riset hanya berisi
  `Proposal Riset` dan `Hasil Riset`; jangan mengubah fungsi `logout()`.
  Dropdown tertutup saat klik di luar area akun, Escape, membuka submenu Riset,
  atau membuka menu mobile. Pada Escape, fokus kembali ke tombol profil.
- `Header.jsx` menyimpan status `isScrolled` yang berubah ketika scroll melewati
  80px, berlaku di SEMUA route. Di puncak, header memakai style sticky terang
  standar (`.site-header`): latar `--header-bg` 97%, tinggi 76px, garis bawah
  tipis, logo 58px. Setelah discroll, `.is-scrolled` memorph header menjadi
  navbar kaca mengambang (glass `color-mix(var(--surface) 85%, transparent)`,
  blur 22px saturate 145%, radius 30px, width min(92%, 1200px),
  translateY(8px), shadow lembut) TANPA meninggalkan `position: sticky` — slot
  header tetap di alur dokumen sehingga tidak ada layout shift, tinggi tetap
  76px, logo menyusut ke 48px. Pembaruan desain 25 September menaikkan glass
  dari 55% ke 85% untuk keterbacaan, dengan transisi ukuran 320ms. Nilai
  lebar normal eksplisit 100% membuat penyusutan tetap berpusat. Pada tablet
  761-1100px, lebar floating menjadi calc(100% - 24px) dan jarak menu dipadatkan.
  Latar glass memakai
  `--surface` sehingga di
  dark mode otomatis menjadi kaca gelap; tinta nav TIDAK dioverride (warna
  standar header sudah terbaca di atas glass) — jangan menambahkan warna navy
  solid atau token tinta tergulir seperti versi sebelumnya. Panel submenu
  desktop saat tergulir memakai glass 94% agar tetap terbaca. Jangan mengganti
  mekanisme ini kembali ke `position: fixed` atau keyframe `navbar-gather`;
  keduanya sudah dihapus karena menyebabkan lompatan konten di halaman
  non-beranda.

`App.css`:

- `.nav-trigger` dipasangkan ke selektor `.main-nav li > a` agar tampil identik
  dengan link menu lain. Warna trigger berubah saat `[aria-expanded='true']`,
  sedangkan garis aktif ditentukan kelas `.is-active`.
- Animasi bob ada di wrapper `.chevron-icon` (`translateY(±1.5px)`), rotasi ada
  di `.chevron-icon::before`. Pemisahan ini wajib dipertahankan karena bob dan
  rotasi sama-sama memakai `transform`; jika digabung pada satu elemen, salah
  satu akan tertimpa. Tertutup `rotate(-45deg)` (menghadap kanan), terbuka
  `rotate(45deg)` (menghadap bawah), dengan
  `transition: transform 240ms cubic-bezier(.4, 0, .2, 1)`.
- `prefers-reduced-motion: reduce` mematikan bob dan memendekkan transition.
- Tampilan panel dikontrol `.has-submenu.is-open > .submenu`, bukan `:hover` atau
  `:focus-within`. Di breakpoint mobile (≤760px) `.submenu` default
  `display: none` dan menjadi `display: block` saat `is-open`.

Navbar tergulir pada mobile memakai width calc(100% - 24px) dan radius 24px;
navigasi tetap melalui hamburger, panel menu menempel di bawah header
(`top: 100%`) dengan surface standar. Di breakpoint mobile, area
akun desktop disembunyikan agar tidak ada kontrol yang keluar viewport.
Pengunjung hanya melihat kontrol tema di `.mobile-account-actions`; admin juga
melihat `Panel Admin` dan `Keluar`. Tidak ada Masuk, Draft Saya, atau menu
operasional di navbar. Tombol hamburger diposisikan absolut pada sisi kanan
header mobile agar tidak terdorong keluar oleh lebar konten. Hero Beranda
berada setelah navbar dalam alur dokumen. Tinggi minimum dibatasi 640px
(mobile 560px) atau sisa 100svh dikurangi tinggi navbar dan 112px agar awal
berita terlihat; konten dapat menambah tinggi bila diperlukan. Padding konten
64px vertikal pada desktop dan 48px pada mobile, sedangkan
`Background.jpeg` diberi overlay navy dari kiri ke kanan tanpa blur.
`prefers-reduced-motion` juga memendekkan transisi header.

Verifikasi navbar glass (audit CDP) dijalankan pada konfigurasi **glass 55%**,
yakni sebelum revisi 25 September menaikkan kadarnya menjadi **85%** seperti
yang berlaku sekarang. Hasilnya: `npm run lint` bersih, `npm run build` sukses,
dan 7 asersi CDP lulus (glass di beranda, subhalaman, dark otomatis kaca gelap
dari `--surface`, tanpa layout shift, reduced-motion 1ms, mobile 390px: glass
24px, tanpa overflow horizontal). Angka itu **tidak** diulang setelah kenaikan
ke 85%; jalankan ulang audit CDP bila kadar glass diubah lagi. Skrip uji
tersebut sementara dan sudah dihapus, bukan bagian repo.

### Desain halaman Lomba (Pendaftaran & Daftar Lomba)

Kedua halaman Lomba memakai bahasa visual yang sama dengan Riset dan Inovasi:
latar tenun Sulawesi Tengah, band judul glass, lalu satu kartu glass.

- `CompetitionRegistrationPage.jsx` (`/lomba/pendaftaran`) dan
  `AdminCompetitionsPage.jsx` (`/admin/lomba`) memakai `className="competition-page tenun-page"`
  dengan custom property inline `--tenun-light`/`--tenun-dark` dari
  `tenun-sulteng-light.jpg`/`tenun-sulteng-dark.jpg`.
- Header memakai pola `.wiz-head.tenun-list-head` (breadcrumb `.wiz-breadcrumb`,
  kicker `.wiz-kicker`, `h1`, `.tenun-list-head-desc`). Pengunjung melihat badge
  jumlah lomba `.competition-head-badge`; admin melihat tombol `Lomba Baru`
  berkelas `.primary-form-link` di sisi kanan band.
- Isi dibungkus `.competition-container` yang diberi gaya kartu glass.
  **Band dan kartu sengaja memakai lebar yang sama** (`min(1100px, calc(100% - 48px))`)
  supaya tepi kiri-kanan rata; jangan mengubah salah satunya tanpa yang lain.
  Di mobile keduanya memakai gutter 12px.
- Tahapan pendaftaran tampil sebagai tiga tile lembut, panel formulir menjadi
  satu kolom dengan header di atas (kicker + `h2` + deskripsi), dan kartu lomba
  memakai `.competition-public-grid` dengan radius 12px. Halaman admin
  mempertahankan workspace dua kolom (editor + daftar) di dalam kartu glass.
- Seluruh gaya baru berada di blok "Redesign halaman Lomba" pada akhir
  `frontend/src/ServiceDesign.css`. Warna memakai token tema yang sudah ada;
  tidak ada dependency, font, atau aset baru.
- Tombol aksi footer (`Kirim Pendaftaran`, `Reset`, `Simpan Lomba`/`Simpan
  Perubahan`) **wajib punya aturan ukuran sendiri** di blok itu: `min-height:
  44px`, `padding: 0 18px`, radius 8px, font display 13px. Alasannya, ukuran
  tombol di `App.css` terikat selektor `.form-actions` (dan `.wiz-footer` untuk
  wizard), sehingga tombol di footer Lomba hanya mewarisi warna dan tampil
  25px dengan padding `1px 6px`. Jangan menghapus aturan itu tanpa memeriksa
  kembali kedua halaman di 1440px dan 390px.
- Verifikasi tombol footer (Desember 2026): `npm run lint` bersih, `npm run
  build` sukses, 68 test lulus; audit CDP menunjukkan tinggi 44px, padding
  `0 18px`, radius 8px, font 13px di 1440px, 1024px, dan 390px, tanpa overflow
  horizontal. Tombol publik yang nonaktif (belum memilih lomba) tampil dengan
  `opacity: .62`; ini state disabled yang disengaja.
- **Jangan memakai selektor `.competition-page.tenun-page > *` untuk z-index.**
  `ConfirmModal` dirender inline sebagai anak langsung halaman, sehingga
  `position: relative` akan mengalahkan `position: fixed` milik `.modal-overlay`.
  Hanya `.wiz-head` dan `.competition-container` yang diberi `position: relative`
  + `z-index: 1`.
- Verifikasi: `npm run lint` bersih, `npm run build` sukses, `npm test` 67 test
  lulus. Audit CDP pada 1440px dan 390px menunjukkan band dan kartu sama lebar
  (1100px dan 366px), tanpa overflow horizontal, serta tampilan light/dark dan
  mobile sudah diperiksa. Skrip audit sementara sudah dihapus.

### Penyelarasan band & kartu, tahap Inovasi, dan skeleton draft

Tiga perbaikan visual lanjutan (Desember 2026), tanpa perubahan API:

- **Band dan kartu daftar memakai 1100px yang sama** di Hasil Riset
  (`.research-results-container`), Inovasi (`.if-container`), Info Publik
  (`.public-info-container`), dan Lomba (`.competition-container`). Aturan
  `max-width: 1100px` untuk dua container pertama ada di blok tenun `App.css`
  (`.research-results-page-modern.tenun-page .research-results-container` dan
  `.if-page.tenun-page .if-container`). Jangan mengembalikannya ke 1180px dari
  `.site-shell :is(...)`: selisih 80px itu membuat tepi kartu lebih lebar dari
  band judul. Info Publik sudah 1100px lewat selektor tiga kelas, dan Lomba
  memakai `min(1100px, calc(100% - 48px))`. Periksa keempat halaman bila lebar
  salah satunya diubah.
- **Wizard Inovasi**: tahap `Bentuk Inovasi` dan `Timeline` memakai grid
  `inovasi-grid2 is-wide-last`, sehingga field ketiga (Perangkat Daerah /
  Tanggal Pengembangan) mengisi baris penuh (`grid-column: 1 / -1`) dan tidak
  menggantung di kolom kiri. Panel wizard tidak lagi dipaksa
  `min-height: 380px` (`min-height: 0` di ServiceDesign.css), jadi tahap
  Berkas Pendukung tidak menyisakan ruang kosong besar. Kedua aturan berada di
  blok "Wizard Inovasi" pada `ServiceDesign.css`.
- **Skeleton `ResearchResultsPage`** (draft dan tabel submitted) kini tiga
  baris terpisah: gap 10px, border `--border-soft`, radius 10px, dua bar teks
  semu (`::before`/`::after`) dengan warna `--border-strong`, dan shimmer dari
  campuran `--surface-hover`/`--border-strong` supaya terlihat di light dan
  dark. Markup tetap `<span>`; jangan mengembalikan `gap: 1px` + latar
  `--border-soft` yang membuat tiga baris terbaca sebagai satu kotak kosong.
- Verifikasi: `npm run lint` bersih, `npm run build` sukses, `npm test` 68 test
  lulus (assertion `is-wide-last` baru di `tests/inovasi-wizard.test.mjs`).
  Audit CDP: band/kartu 1100px di Hasil Riset, Inovasi, Info Publik, dan Lomba
  pada 1440px; tahap 2 dan 4 wizard Inovasi lebih rapat tanpa baris kosong;
  skeleton tampil sebagai tiga baris; dark mode dan 390px tanpa overflow.
  Skrip audit sementara dihapus, bukan bagian repo.

### Dialog konfirmasi hapus

Seluruh logika dialog (fokus trap, scroll lock, klik overlay, Escape) tinggal
di `ConfirmModal.jsx`, satu-satunya dialog konfirmasi destruktif di aplikasi.
Komponen ini adalah hasil penggabungan dua sistem lama: `DeleteItemModal`
(rupa ikon amber `Trash2` yang dipakai lima halaman, sekarang jadi acuan) dan
`ConfirmModal` versi lama (kotak peringatan + target bergaya chip, yang belum
punya fokus trap). **`DeleteItemModal.jsx` sudah dihapus**; ketiga wrapper di
bawah `ConfirmModal` hanya berisi teks.

Props `ConfirmModal`: `open`, `title`, `description`, `target` (string judul
item, atau `null`), `warning`, `confirmLabel`, `deletingLabel`, `isProcessing`,
`onConfirm`, dan `onCancel`. Tidak ada lagi prop `isDeleting` (kini
`isProcessing`) maupun `itemTitle` (kini `target`); id aria dibuat sendiri
dengan `useId()`, jadi `labelIds` tidak dipakai lagi. Untuk kebutuhan hapus
baru, buat wrapper lain di atas `ConfirmModal`; jangan menyalin ulang logika
dialog, dan jangan menghidupkan kembali `DeleteItemModal`.

`DeleteProposalModal` dipakai bersama oleh `ResearchResultsPage.jsx` dan
`ResearchProposalDetailPage.jsx`; judul proposal wajib dinamis dan jika kosong
`target` bernilai `null` sehingga kalimat tanya tampil tanpa kutipan judul.
`DeleteNewsModal` dipakai `AdminNewsPage.jsx` untuk hapus berita, dan
`DeleteCompetitionModal` dipakai `AdminCompetitionsPage.jsx` untuk hapus lomba.

Kelasnya sengaja tetap `.modal-*` supaya aturan CSS, media query mobile, dan
`prefers-reduced-motion` yang sudah ada langsung berlaku. `.modal-title`
dulunya hanya dipakai tetapi tidak pernah didefinisikan; sekarang ada di
`App.css` (19px, `var(--navy-deep)`, margin `0 0 10px`).

Perilaku yang harus dipertahankan:

- Terbuka hanya lewat tombol `Hapus`; DELETE dikirim setelah `Hapus Proposal`.
- Tertutup lewat `Batal`, tombol X, klik overlay, dan Escape. Klik di dalam
  kartu tidak menutup karena overlay memeriksa
  `event.target === event.currentTarget` pada `mousedown`.
- Fokus awal ke `Batal`; Tab dan Shift+Tab terkurung di dalam dialog; setelah
  tertutup fokus kembali ke tombol `Hapus` pemicunya.
- `document.body` dikunci `overflow: hidden` dengan padding kanan sebesar lebar
  scrollbar, lalu dikembalikan ke nilai semula saat dialog ditutup.
- Selama `isProcessing`, ketiga tombol `disabled`, tombol destruktif
  menampilkan `.modal-spinner` dan teks dari prop `deletingLabel`
  (`Menghapus...`), serta Escape dan klik overlay diabaikan supaya proses hapus
  tidak terputus.
- Halaman pemanggil memakai guard `if (deletingId !== null) return` (detail:
  `if (isDeleting) return`, AdminNewsPage: pola yang sama) supaya klik ganda
  tidak mengirim DELETE dua kali.

Kelas CSS di `App.css`: `.modal-overlay`, `.modal-card`, `.modal-close`,
`.modal-icon`, `.modal-title`, `.modal-description`, `.modal-target`,
`.modal-warning`, `.modal-actions`, `.modal-button`, `.modal-button.is-danger`,
dan `.modal-spinner`. Keyframes `modal-fade`, `modal-pop`, dan `modal-spin`.
Modal memakai CSS biasa dengan token warna yang sudah ada dan **tidak** memakai
utility Tailwind, sekalipun Tailwind tersedia di proyek; merah hanya dipakai
untuk ikon sampah, tombol destruktif, dan kotak peringatan. Pada
lebar maksimal 760px `.modal-actions` menjadi `column-reverse` dan tombol
melebar penuh, sehingga `Hapus Proposal` berada di atas `Batal`.
`prefers-reduced-motion: reduce` mematikan animasi overlay/kartu dan
memperlambat spinner.

Verifikasi dialog berita setelah pemisahan komponen: `npm run lint` bersih,
`npm run build` sukses, dan alur diuji langsung di Chrome headless (CDP) dengan
39 asersi lulus: buka/tutup via empat cara (Hapus lalu Escape, Hapus lalu X,
Hapus lalu klik overlay, klik di dalam kartu tidak menutup), focus trap,
scroll lock, pengembalian fokus, state hapus berjalan (kini prop `isProcessing`,
dulu `isDeleting`; DELETE diperlambat lewat
intersepsi Fetch; Escape dan overlay diabaikan), dua penghapusan nyata lewat
dialog, serta tata letak 390px (column-reverse, tombol melebar penuh, tanpa
overflow horizontal). Verifikasi dialog proposal sebelumnya: alur serupa diuji
dari Draft Saya, Hasil Riset, dan halaman detail yang mengarahkan ke
`/riset/hasil`. Catatan untuk pengujian browser serupa: tunggu animasi
`modal-pop` selesai (`getAnimations().forEach((a) => a.finish())`) sebelum
mengukur geometri kartu, dan target tombol `Hapus` berdasarkan judul baris uji,
bukan indeks daftar. Akun dan berita uji sudah dihapus; baris asli hasil
seeder diverifikasi utuh. Skrip uji sementara sudah dihapus, bukan bagian repo.

### Kartu Akses Cepat (beranda)

`HeroSection.jsx` merender blok `#layanan-publik` tepat setelah hero, berisi
`QUICK_ACCESS_LINKS` (4 layanan) yang dipetakan menjadi `QuickAccessCard`. Ini
kartu **navigasi**, jadi setiap kartu tetap satu `<a>`; sorotan kursor ditumpuk
lewat pseudo-element, bukan clone isi kartu seperti komponen asli Lightswind
yang akan menggandakan anchor dan tab order.

- Tata letak sekarang **band penuh**, bukan kartu mengambang. Perubahan dari
desain lama: `.service-access` memakai `padding: 88px 0 0` dan latar `var(--bg)`
  (dulu `margin-top: -46px` sehingga menumpuk hero), `.service-access-shell`
  `display: block` (dulu grid `200px 1fr` berbingkai), dan `hero-content`
  memakai `padding-block: 94px 72px` (dulu `94px 112px`). Judul band naik ke
  28px (24px tablet, 21px mobile) dengan label kicker di baris sendiri.
- `.service-access-heading` memuat kicker `Akses Cepat`, `<h2>` unik, dan
  `.service-access-count` ("4 layanan") yang dihitung dari
  `QUICK_ACCESS_LINKS.length` — jangan menulis angkanya manual.
- Grid kartu: 4 kolom desktop, 2 kolom ≤1023px, 1 kolom ≤480px; tinggi minimum
  152px, 136px, 128px, lalu `0` di layar sempit.
- Sorotan mengikuti kursor: `QuickAccessCard` menulis `--glow-x`/`--glow-y` ke
  elemen lewat `requestAnimationFrame` (bukan `useState`), jadi pointer bergerak
tidak memicu re-render. Handler dilewati bila `event.pointerType === 'touch'`,
dan `@media (hover: none)` mematikan `::before`.
- Garis aksen amber 2px di tepi atas (`.service-access-card::after`, `scaleX`)
  muncul saat hover **dan** `:focus-visible`.
- Token khusus di `App.css`: `--card-glow`, `--card-glow-soft`, dan
  `--card-accent-fade`, dengan nilai dark yang dinaikkan agar tetap terlihat di
  atas surface gelap. Jangan menaruh nilai amber langsung di `ServiceDesign.css`.
- `prefers-reduced-motion: reduce` mematikan transform, menyembunyikan
  `::before`, dan menetapkan `::after` `scaleX(1)` supaya fokus tidak berkedip.

### Tailwind CSS v4 dan Lightswind

Tailwind dan Lightswind adalah **satu-satunya dependency UI yang disetujui**
selain pustaka yang sudah lama dipakai. Menambah dependency lain tetap butuh
izin eksplisit user (Bagian 16.2).

File yang membentuk integrasi ini:

| File | Peran |
|---|---|
| `frontend/vite.config.js` | Plugin `@tailwindcss/vite` dan alias `@` → `src` (dipakai import `@/lib/utils` di komponen Lightswind) |
| `frontend/src/tailwind.css` | Fondasi: `@layer theme, base, components, utilities`, import `tailwindcss/theme.css` (layered) + `tailwindcss/utilities.css` (unlayered), `@custom-variant dark`, `@plugin 'lightswind/plugin'`, jembatan token `@theme`, override `--lw-primary-color`, perbaikan `border-color` |
| `frontend/src/main.jsx` | Mengimpor `./tailwind.css` **terakhir**, setelah `./index.css` dan `App.jsx` |
| `frontend/src/lib/utils.ts` | `cn()` = `twMerge(clsx(...))` |
| `frontend/src/components/lightswind/button.tsx` | Komponen `Button`; saat ini hanya dipakai `LoginPage.jsx` |

Keputusan yang harus dipertahankan:

- **Jangan ganti ke `@import "tailwindcss"`.** Itu menarik preflight yang akan
  menggeser seluruh layout legacy di `App.css` / `ServiceDesign.css`. Yang
  diimpor hanya `theme.css` dan `utilities.css`.
- **`utilities.css` sengaja unlayered** agar utility Tailwind menang saat
  specificity seri terhadap CSS legacy. Konsekuensinya dibahas di sub-bagian
  berikutnya.
- **Token dark dijembatani dua penanda.** Lightswind menulis aturannya sebagai
  `.dark ...`, sedangkan proyek memakai `data-theme` di `<html>`. Inline script
  `frontend/index.html` dan `themeStore.applyTheme()` menulis keduanya
  (`dataset.theme` + `classList.toggle('dark', ...)`) supaya tidak ada kilatan
  token terang di paint pertama maupun saat toggle. Jangan membuat jalur ketiga.
- **`--border` dan `--muted` jangan dipetakan lewat `hsl(var(--...))`.** Nilai
  legacy keduanya HEX, sehingga `hsl(#e5e7eb)` invalid dan utility-nya mati
  diam-diam. `@theme` memetakan langsung ke variabel legacy.
- **Override `--lw-primary-color` wajib unlayered**, bukan di dalam `@theme`:
  plugin menulisnya di `@layer base` (menang atas `theme`), jadi versi `@theme`
  kalah dan tombol Lightswind kembali hitam.
- **Perbaikan border hanya untuk `.custom-card` dan `.btn-3d-outline`.**
  `.border` dan variannya sengaja tidak ditambal: Tailwind menulis border tanpa
  warna sehingga mewarisi `currentColor`, dan menambalnya unlayered akan
  mengalahkan utility warna seperti `border-red-500` di kemudian hari.
- **`Button` dipakai dengan `variant="unstyled"` dan `size="unstyled"`.** Perlu
  diketahui: "unstyled" **tidak** menghapus kelas dasar (`rounded-md`, `text-sm`,
  `font-medium`). Karena itu `LoginPage.jsx` menimpanya lewat `className`
  (`rounded-[8px] font-[750] text-[13.5px]`) dan `cn()`/`tailwind-merge` yang
  membuang konflik. Jangan hapus penimpaan itu tanpa memeriksa rupa tombol.
- **Kelas dasar `Button` juga membawa state (`focus-visible:outline-none`,
  `focus-visible:ring-2`, `disabled:opacity-50`).** Karena utility-nya unlayered
  dan specificity-nya seri dengan `.admin-login-submit:focus-visible` /
  `:disabled` di `ServiceDesign.css`, state legacy kalah: outline kuning mati,
  cincin fokus jadi ring bawaan (hitam terang 21:1 di mode terang, tetapi
  `#333` di atas kartu `#131c2c` hanya **1,35:1** di mode gelap sehingga nyaris
  tak terlihat), dan opacity disabled jadi `0.5`. Perbaikan yang dipakai:
  selector `.admin-login-page .admin-login-submit:focus-visible` dan
  `:disabled` (specificity lebih tinggi) dengan `outline: 2px solid
  var(--focus-ring)` + `box-shadow` shadow tombol, sehingga cincin fokus
  terukur **5,83:1** (terang) dan **6,20:1** (gelap) terhadap kartu. Jangan
  kembalikan ke `var(--yellow)`: kuning di atas kartu putih hanya 1,58:1 dan
  gagal ambang grafis 3:1. Verifikasi state hover/focus-visible/disabled pada
  1440×900 dan 390×844: hover tetap `--btn-primary-hover` + panah bergeser 3px,
  teks 10,74–13,98:1, disabled `opacity: .62`, tinggi 46px, tanpa overflow.

Keterbatasan yang sudah diketahui:

- **`lightswind` berada di `dependencies`, bukan `devDependencies`.** Paket ini
  dibawa oleh `@plugin 'lightswind/plugin'` sehingga harus tersedia saat build;
  dengan `--omit=dev` ia dulu hilang dan build gagal. Jangan pindahkan kembali.
  Catatan: `vite`, `tailwindcss`, dan `@tailwindcss/vite` tetap di
  `devDependencies` karena hanya dipakai toolchain build, jadi `npm ci --omit=dev`
  tetap tidak cukup untuk mem-build apa pun — mode production-only hanya
  menjamin paket runtime/plugin tidak hilang.
- `button.tsx` dan `lib/utils.ts` adalah TypeScript **tanpa `tsconfig`**, jadi
  hanya di-transpile esbuild tanpa type-checking. ESLint juga tidak memeriksa
  berkas `.ts(x)` dengan konfigurasi sekarang.
- Prop `asChild` pada `Button` Lightswind **bukan** Slot sungguhan: ia membungkus
  anak dengan `<span>` alih-alih meneruskan props/href. Jangan pakai pada tautan.

### Tabrakan nama kelas dengan utility Tailwind

`frontend/src/tailwind.css` mengimpor `tailwindcss/utilities.css` **unlayered**
dan dimuat terakhir di `main.jsx`, jadi utility Tailwind menang atas CSS legacy
di `App.css` / `ServiceDesign.css` saat specificity seri. Konsekuensinya: kelas
legacy yang **kebetulan sama** dengan nama utility akan tertimpa diam-diam.

Kasus nyata yang pernah terjadi: `.container` legacy (lebar 1120px) kalah oleh
utility `.container` bawaan Tailwind, sehingga `max-width` mengikuti breakpoint
Tailwind (768px di 640–1023px, 1024px di 1024–1279px, 1280px di ≥1280px).
Akibatnya seluruh situs menyempit — bukan hanya satu komponen — dan paling
kentara di 961–1023px tempat kartu "Akses Cepat" terjepit.

Aturan:

- Kelas layout milik proyek dinamai spesifik, bukan nama utility. Kontainer
  halaman memakai `.site-container` (didefinisikan di `App.css`), bukan
  `.container`.
- Sebelum memakai nama kelas baru di JSX, pastikan nama itu bukan utility
  Tailwind (mis. `container`, `flex`, `grid`, `rounded`, `shadow`, `border`,
  `block`, `hidden`, `static`, `fixed`, `relative`, `absolute`, `table`,
  `inline`, `contents`, `isolate`, `visible`, `truncate`, `uppercase`).
- Sapuan otomatis yang dipakai saat perbaikan ini: bandingkan himpunan kelas
  legacy (dari `.css` proyek) dengan himpunan nama utility di CSS hasil build,
  lalu cari irisannya. Saat itu hasilnya tepat satu nama: `container`.
- Jangan menyelesaikannya dengan membungkus seluruh `App.css` ke `@layer`,
  karena itu mengubah prioritas semua aturan legacy sekaligus (blast radius
  seluruh situs). Rename satu kelas jauh lebih terbatas dan mudah diverifikasi.
- Rename ke `.site-container` **sudah diterapkan menyeluruh**: `Header.jsx`,
  `Footer.jsx`, `HeroSection.jsx`, `NewsSection.jsx`, `NewsDetailPage.jsx`,
  `AdminDashboardPage.jsx`, `AdminNewsPage.jsx`, `AdminCompetitionsPage.jsx`,
  `ResearchProposalDetailPage.jsx`, dan `App.css` (termasuk media query ≤760px
  dan ≥1600px). Tidak boleh ada lagi token kelas `container` maupun rule
  `.container` di CSS proyek.
- Kelas layout lain yang **mengandung** kata container tetap aman karena itu
  nama kelas yang berbeda: `.competition-container`, `.news-admin-container`,
  `.administrator-container`, `.if-container`, `.news-archive-container`,
  `.public-info-container`, `.research-results-container`, dan
  `.proposal-detail-container`. Jangan ikut me-rename hanya demi keseragaman.

## 10. Menjalankan Lokal

Prasyarat: PHP 8.3+, Composer, MySQL, dan Node.js 22.13+. Ekstensi GD dengan
dukungan WebP diperlukan untuk optimasi gambar berita; jika tidak tersedia,
backend tetap menyimpan gambar asli tanpa optimasi.

Siapkan MySQL satu kali:

```sql
CREATE DATABASE Rumah_brida
CHARACTER SET utf8mb4
COLLATE utf8mb4_unicode_ci;
```

Backend, terminal pertama:

```powershell
cd backend
composer install
Copy-Item .env.example .env # hanya jika .env belum ada
php artisan key:generate    # hanya jika APP_KEY kosong
php artisan migrate
php artisan storage:link
php artisan serve --host=127.0.0.1 --port=8000
```

`storage:link` tidak dibutuhkan untuk PDF proposal riset yang privat, tetapi
dibutuhkan untuk gambar berita dan PDF inovasi yang berada di disk `public`.

Frontend, terminal kedua:

```powershell
cd frontend
npm install
npm run dev
```

Pada komputer development saat ini, Node/NPM tersedia di
`C:\nvm4w\nodejs`. Jika `npm` tidak ditemukan dari terminal, tambahkan folder
tersebut ke `PATH` atau jalankan `C:\nvm4w\nodejs\npm.cmd`.

## 11. Verifikasi Sebelum Selesai

Frontend:

```powershell
npm run lint
npm run build
```

Backend:

```powershell
php vendor/bin/pint --test
php artisan test
php artisan route:list --path=api
```

`phpunit.xml` memaksa `DB_CONNECTION=sqlite` dan `DB_DATABASE=:memory:`, jadi
test tidak pernah menyentuh MySQL `Rumah_brida`. Karena itu ekstensi PHP
`pdo_sqlite` dan `sqlite3` harus aktif di `php.ini`; tanpa itu `php artisan test`
gagal dengan "could not find driver".

Feature test yang tersedia: `tests/Feature/AuthApiTest.php`,
`tests/Feature/AdministratorApiTest.php`, `tests/Feature/NewsApiTest.php`,
`tests/Feature/ResearchProposalApiTest.php`, `tests/Feature/InnovationApiTest.php`,
`tests/Feature/CompetitionApiTest.php`, `tests/Feature/CreateAdminCommandTest.php`, dan
`tests/Feature/CreateSuperAdminCommandTest.php`.
Dua test di file proposal sengaja
memakai header `Authorization: Bearer` asli, bukan `Sanctum::actingAs`, karena
`actingAs` menyetel user pada guard default sehingga bug guard tidak terdeteksi.
Jangan mengganti keduanya menjadi `actingAs`.

Perubahan proposal harus diuji minimal untuk create, validation error, read,
update tanpa mengganti PDF, delete beserta file PDF, dan akses PDF lewat URL
bertanda tangan (valid, tanpa tanda tangan, kedaluwarsa, dan file hilang).
Test PDF memakai `Storage::fake('local')`, bukan `Storage::fake('public')`.

Perubahan berita harus diuji minimal untuk daftar publik (hanya `published`,
`content` kosong, `limit` dijepit), detail publik termasuk draft yang 404,
penolakan tamu dan peneliti, create dengan slug otomatis serta gambar, draft
tanpa `published_at`, validasi dan slug duplikat, update yang mempertahankan
gambar lama lalu menggantinya, delete beserta ketiga gambar, daftar admin
yang memuat draft, serta optimasi gambar (JPEG besar jadi WebP ≤1600px, gambar
kecil dienkode ulang tanpa resize, berkas tidak terproses tersimpan apa adanya).
Test optimasi melewatkan diri sendiri (`markTestSkipped`) bila ekstensi GD tidak
tersedia. Test berita memakai `Storage::fake('public')` karena gambar
berita ada di disk `public`, berbeda dengan PDF proposal.

Test regresi frontend Node (statis, tanpa browser) berjalan lewat `npm test`
di `frontend/` dan mencakup enam berkas: `tests/riset-wizard.test.mjs`,
`tests/inovasi-wizard.test.mjs`, `tests/intro-gate.test.mjs`,
`tests/auth-navigation.test.mjs`, `tests/competition-management.test.mjs`, dan
`tests/submission.test.mjs`. Perubahan
visual gerbang video wajib tetap menjaga seluruh assertion di
`tests/intro-gate.test.mjs`; bila markup/CSS gerbang memang berubah sesuai
spesifikasi, perbarui assertion-nya, bukan menghapusnya.

## 12. Batasan dan Prioritas Lanjutan

Autentikasi, otorisasi, rate limiting, akses PDF privat, tabel Draft Saya di
Hasil Riset, dialog konfirmasi hapus proposal dan berita, serta
berita dari database dengan kelola berita admin sudah tersedia. Sisa prioritas, diurutkan
dari yang paling murah dan paling mendesak:

1. Cakupan integrasi tambah/edit/hapus dan penggantian upload PDF Inovasi pada
   backend SUDAH LENGKAP (26 September): test baru di `InnovationApiTest`
   mencakup create dengan kedua PDF (`Storage::fake('public')`), validasi error
   (field wajib dan file non-PDF), update tanpa mengganti PDF (file lama dan
   nama asli bertahan), update mengganti PDF via `POST` + `_method=PUT` (file
   lama dihapus), delete beserta kedua PDF, penolakan tamu (401) dan user lain
   (403), serta kepemilikan record. Verifikasi: Pint 53 file lulus, backend
   57 test/329 assertion lulus, `npm run lint` bersih, build Vite sukses
   (1925 modul). Catatan: `pint` juga memperbaiki gaya lama pada migration
   `2026_09_15_000000_create_innovations_table` (line ending/braces, tanpa
   perubahan isi).

2. Modul lomba dan formulir pendaftaran peserta publik sudah tersedia.
   Pengembangan lanjutan yang belum ada adalah halaman admin untuk melihat,
   mencari, atau mengekspor data peserta.
3. Lapor sudah diarahkan ke SP4N LAPOR; formulir internal bukan fitur yang
   tersedia saat ini. Pertimbangkan React Router untuk navigasi internal.

## 12. Batasan dan Prioritas Lanjutan (Ringkasan)

Riwayat penuh 12B-12Z dipindahkan ke docs/agents/history/changelog-2026.md saat audit
token 10 Oktober 2026; isi tidak diubah. Aturan yang MASIH berlaku diringkas di bawah,
sedangkan detail per tanggal dibaca hanya saat mengerjakan modul yang sama.

- Identitas visual (semua halaman): navy-putih-kuning, token light/dark via data-theme,
  radius maks 8px, kontras teks >= 4.5, target sentuh >= 44px, prefers-reduced-motion
  mematikan motion non-esensial, font self-host @fontsource (Inter + Plus Jakarta Sans),
  ikon SVG lucide/react-icons (bukan emoji).
- Wizard Riset dan Inovasi (/riset/proposal, /inovasi/input): wizard 4 tahap, satu tahap
  aktif, indikator .wiz-steps/.wiz-progress, feedback .wiz-feedback full-width, dialog
  hapus in-app lewat modal (bukan window.confirm()), payload dan endpoint tidak berubah.
- Latar tenun Sulteng (tenun-sulteng-light/dark.jpg): pola tenun-bg (wizard) dan tenun-page
  (halaman daftar + Info Publik) ada di blok CSS akhir App.css (12Y/12Z/12AA). Kartu glass
  = color-mix(var(--surface) 55%, transparent) + backdrop-filter blur(18px) saturate(1.4),
  dengan fallback @supports not dan prefers-reduced-transparency. Baca blok itu di App.css
  sebelum mengubah tampilan halaman terkait.
- Halaman daftar + Info Publik memakai band judul .wiz-head .tenun-list-head dan satu kartu
  glass; ServicePageHeader tidak dipakai lagi di halaman itu (masih dipakai halaman lain).
- Berita, Lomba, Login Admin, Superadmin, dan Draft (12B-12R): perilaku ada di bagian 1,
  7B, 7C, dan 9; detail historis ada di changelog.

## 13. Git, Branch, dan Rilis

Catatan: heading ini ditambahkan saat audit token 10 Oktober 2026; sebelumnya blok ini
tanpa judul di akhir bagian 12. Isinya tidak diubah.

Remote: `https://github.com/EsarFauzan/Rumah_Brida.git`.

- Jangan commit langsung ke `main`. Buat branch fitur seperti
  `feat/nama-fitur`, lalu push dengan `git push -u origin <branch>`.
- Selesaikan verifikasi bagian 11 sebelum merge.
- Merge memakai `git merge --no-ff <branch>` agar riwayat satu fitur tetap
  terbaca sebagai satu kelompok.
- `gh` (GitHub CLI) belum terpasang di komputer development ini, jadi merge
  dijalankan lewat git biasa atau lewat halaman pull request GitHub.
- `backend/.env` sudah masuk `.gitignore` dan tidak boleh ikut di-commit.
- Branch fitur dihapus setelah merge, di lokal dengan `git branch -d` dan di
  remote dengan `git push origin --delete <branch>`; jangan pakai `-D`.
- Saat ini hanya `main` yang tersisa di lokal dan remote. Branch fitur
  `feat/floating-hero-navbar` (navbar beranda mengambang saat scroll) dan
  `feat/typografi` (font self-host, dibuat bertumpuk di atas branch navbar
  sehingga di-merge berurutan setelahnya) sudah di-merge ke main dan dihapus.
  Branch fitur lain yang juga sudah di-merge dan dihapus: `feat/api-auth-rate-limit` (Sanctum, policy
  proposal, rate limiting, halaman `/masuk`), `feat/pdf-akses-privat` (storage
  privat dan URL bertanda tangan), `feat/draft-saya` (halaman Draft Saya,
  pagination dan `DeleteProposalModal`), dan
  `feat/news-admin-api` (berita berbasis database dan kelola berita admin,
  masuk lewat pull request #1), `feat/dialog-hapus-berita` (dialog hapus
  berita in-app lewat `DeleteItemModal`/`DeleteNewsModal` — komponen generiknya
  kini bernama `ConfirmModal`), dan
  `feat/optimasi-gambar` (logo WebP dan optimasi upload gambar berita dengan
  GD; dibuat bertumpuk di atas branch dialog, sehingga merge harus berurutan),
  dan `feat/theme-toggle` (toggle light/dark dengan tema global `data-theme`,
  CSS variables, anti-flash `index.html`, persistence localStorage; ripple
  View Transition sempat dibuat lalu dihapus, dan keterbacaan dark diaudit
  kontras WCAG >= 4.5).
  Riwayatnya
  tetap terbaca di `main` lewat merge commit masing-masing.


## 14. Aturan Kerja Agent

- Pertahankan desain navy, putih, dan aksen kuning yang sudah digunakan.
- Gunakan komponen dan pola yang sudah ada sebelum menambah dependency baru.
- Jangan mengubah nama/path aset tanpa memperbarui semua import dan CSS URL.
- Jangan menimpa `.env` yang sudah ada atau memasukkan credential ke Git.
- Jangan menghapus perubahan pengguna yang tidak terkait.
- Untuk perubahan API, sinkronkan controller, route, frontend service, dan UI.
- `frontend/src/App.css` pernah bercampur CRLF dan LF sehingga edit exact-match
  sering gagal. Jika terjadi lagi, edit dalam potongan kecil lalu normalkan
  seluruh file ke satu jenis line ending.
- Selalu jalankan build/lint frontend dan test/formatter backend sesuai scope.
- Setiap selesai mengubah kode, perbarui juga AGENTS.md agar dokumentasi
  selalu sinkron dengan implementasi.
- AGENTS.md ini adalah sumber kebenaran tunggal yang berlaku untuk semua agent
  AI (Cline, Codex, atau yang lain) dan semua engineer manusia yang bekerja
  pada proyek Rumah BRIDA. Tidak ada perilaku default di luar aturan di sini;
  agent yang berpindah dari Cline ke environment lain wajib membaca Bagian 1
  sampai 18 terlebih dahulu, dan bila menemukan konflik antara aturan
  AGENTS.md dengan perilaku bawaan environment-nya, AGENTS.md yang menang.

## 15. Peta Skill (Lintas Agent)

Bagian ini mendaftarkan skill engineering dan skill UI/UX yang terpasang pada
lingkungan agent. Agent WAJIB merujuk ke nama skill (dan bila perlu path
SKILL.md di `.agents/skills/<nama>/SKILL.md`) bukan mengandalkan deskripsi
yang dikenang dari memori. Frontmatter `disable-model-invocation: true`
berarti skill hanya berjalan bila dipanggil eksplisit oleh user atau agent
lain; tanpa flag itu, agent boleh memicu sendiri saat konteksnya cocok.

Status invocation di bawah ini diverifikasi dari frontmatter SKILL.md aktual
yang terpasang di repo (commit saat revisi ini ditulis). Bila SKILL.md
diperbarui kemudian, Bagian 15.3 di bawah yang menang.

### 15.1 Skill engineering Matt Pocock di `.agents/skills/`

| Skill | Invocation | Sumber |
|---|---|---|
| `setup-matt-pocock-skills` | eksplisit | `.agents/skills/setup-matt-pocock-skills/SKILL.md` |
| `to-spec` | eksplisit | `.agents/skills/to-spec/SKILL.md` |
| `to-tickets` | eksplisit | `.agents/skills/to-tickets/SKILL.md` |
| `research` | auto | `.agents/skills/research/SKILL.md` |
| `grill-with-docs` | eksplisit | `.agents/skills/grill-with-docs/SKILL.md` |
| `domain-modeling` | auto | `.agents/skills/domain-modeling/SKILL.md` |
| `codebase-design` | auto | `.agents/skills/codebase-design/SKILL.md` |
| `improve-codebase-architecture` | eksplisit | `.agents/skills/improve-codebase-architecture/SKILL.md` |
| `prototype` | auto | `.agents/skills/prototype/SKILL.md` |
| `implement` | eksplisit | `.agents/skills/implement/SKILL.md` |
| `tdd` | auto | `.agents/skills/tdd/SKILL.md` |
| `diagnosing-bugs` | auto | `.agents/skills/diagnosing-bugs/SKILL.md` |
| `code-review` | auto | `.agents/skills/code-review/SKILL.md` |
| `retro` | eksplisit | `.agents/skills/retro/SKILL.md` |

Kolom "Invocation" adalah fakta dari frontmatter (`disable-model-invocation`).
Tujuan, prasyarat, input, output, dan fase terkait TIDAK diringkas di sini
untuk menghindari drift: agent WAJIB membaca SKILL.md target sebelum
memanggil skill yang belum pernah dipakai di sesi ini (lihat Bagian 17).

### 15.2 Skill UI/UX lokal

| Skill | Lokasi | Catatan |
|---|---|---|
| `ui-ux-pro-max` | `.agents/skills/ui-ux-pro-max/SKILL.md` (lihat juga `references/quick-reference.md` dan `references/pro-rules.md`) | Skill desain UTAMA; WAJIB sebelum perubahan visual/redesign apa pun. Output skill hanya saran; identitas navy–putih–kuning dan token light/dark Rumah BRIDA tetap utama. Jangan menambah dependency atau font dari rekomendasi skill tanpa keputusan user. |

### 15.2A Aturan pemilihan, pemakaian, dan verifikasi skill

Aturan berikut mengikat semua agent dan melengkapi §2 workflow Cline serta
Bagian 15 di atas. Ia tidak menggantikan tahap workflow mana pun.

**Pemilihan (selection).**
- Inventaris skill WAJIB dicek dari `.agents/skills/` yang benar-benar ada di
  disk, bukan dari nama yang diingat atau dianggap terpasang.
- Skill desain/UI/UX hanya `ui-ux-pro-max` (Bagian 15.2). Skill Codex
  `design-taste-frontend` tidak lagi dirujuk AGENTS.md; ia tidak ada di repo
  dan belum diverifikasi di lingkungan Codex agent mana pun, sehingga tidak
  boleh dijadikan prasyarat tugas. Jangan menambahkannya kembali ke Bagian 9,
  15, atau 17 tanpa skill itu benar-benar dipasang dan diverifikasi.
- Untuk desain/redesign: pakai `ui-ux-pro-max`. Untuk implementasi React/Vite:
  nilai tambah skill engineering yang relevan (`code-review`, `tdd`, `implement`,
  `diagnosing-bugs`). Untuk debugging, testing, atau spec: pakai skill kategori
  itu. Jangan memanggil semua skill sekaligus; pilih yang relevan konteks.
- Skill dengan `disable-model-invocation: true` hanya boleh berjalan bila agent
  sendiri memilihnya secara sadar atau user meminta eksplisit.

**Pemakaian (usage).**
- Baca `SKILL.md` skill terpilih sebelum menerapkannya, kecuali mekanisme agent
  sudah memuat instruksinya otomatis.
- Isi `AGENTS.md` menang bila ada konflik dengan instruksi skill (Bagian 15.3).
- Jangan mengarang bahwa skill sudah dibaca/dipakai. Jangan menyimpulkan
  "skill X wajib" hanya karena namanya muncul di dokumen lain.
- Untuk `ui-ux-pro-max`: pakai `--stack react` karena proyek ini React 19 +
  Vite + CSS biasa, dan terjemahkan rekomendasi Tailwind ke token/CSS variables
  yang sudah ada. `--persist` hanya boleh dipakai bila tidak menulis di luar
  direktori kerja sah, dan `--force` WAJIB ada izin user.

**Verifikasi sebelum dan sesudah pakai.**
- Sebelum membuat skill menjadi prasyarat dalam AGENTS.md, agent WAJIB
  membuktikan: direktori skill ada di disk, `SKILL.md` ada dan bisa dibaca,
  script/mesin carinya bisa dijalankan bila skill bergantung padanya, dan lock
  file (`skills-lock.json`) konsisten.
- Verifikasi WAJIB dicatat di laporan Bagian 18: skill apa yang dicek, apa yang
  dibaca, apa yang benar-benar diterapkan, dan perintah verifikasi yang dijalankan
  beserta hasilnya. Klaim tanpa bukti = pelanggaran.
- Bila skill relevan tidak dapat diakses atau dijalankan, jelaskan
  keterbatasannya di laporan lalu lanjut dengan instruksi proyek. Jangan
  menghentikan pekerjaan tanpa alasan, dan jangan mengarang skill pengganti.

### 15.3 Pembagian peran skill vs AGENTS.md

- **AGENTS.md** = sumber kebenaran perilaku: stack, workflow, batasan, standar.
- **SKILL.md** = sumber kebenaran cara pakai skill: kapan, input, output.
- **Bagian 15 hanya direktori + status invocation.** Deskripsi panjang
  tidak ditulis di sini agar tidak drift dari SKILL.md. Bila ada perbedaan
  antara Bagian 15 dan isi SKILL.md asli, SKILL.md yang menang. Agent wajib
  membaca SKILL.md target sebelum memanggil skill yang belum pernah dipakai.
- Status `disable-model-invocation` di Bagian 15.1 diverifikasi dari
  frontmatter per commit revisi ini. Bila SKILL.md berubah, agent yang
  berikutnya harus memperbarui Bagian 15.1 saat memverifikasi ulang.

### 15.4 Prasyarat domain doc

Tracker isu, label triage, layout `GLOSSARY.md`/`GLOSSARY-MAP.md`/`docs/adr/`
saat ini **belum diputuskan final** sampai Section A `setup-matt-pocock-skills`
dijalankan. Sampai keputusan itu diambil:

- Agent yang membutuhkan tiket/spec/glossary mengikuti konvensi Bagian 15.1
  untuk skill yang dipanggil, dan bila ragu bertanya ke user.
- Agent yang membutuhkan domain doc **tidak boleh membuatnya secara diam-diam**.
  Wajib mengusulkan path dan alasan ke user terlebih dahulu.
- Pengecualian (sudah ada di repo sejak audit token 10 Oktober 2026, jadi
  bukan struktur baru): `docs/agents/history/changelog-2026.md` (riwayat
  implementasi 12B–12Z, verbatim dari AGENTS.md) dan `docs/agents/workflows.md`
  (workflow detail 19.2–19.3). Keduanya created by audit, tidak dimuat
  otomatis, dan dibaca hanya sesuai pemicu di Bagian 19.1.
- Konvensi path di Bagian 18 (Template Perubahan) memakai `docs/agents/...`
  sebagai contoh, bukan direktori yang pasti ada. Agent yang menulis laporan
  akhir harus memverifikasi path aktual (atau menandai "belum tersedia")
  sebelum commit.

## 16. Standar Kualitas (Lintas Agent)

Standar ini menegakkan Bagian 11 dan Bagian 13, dan berlaku di semua tugas.

### 16.1 Verifikasi sebelum selesai

Sesuai Bagian 11. Agent tidak boleh menyatakan tugas selesai tanpa
menjalankan perintah yang relevan dengan scope perubahan:

- Frontend berubah → `npm run lint` dan `npm run build` harus bersih/sukses.
- Backend berubah → `php vendor/bin/pint --test`, `php artisan test`,
  `php artisan route:list --path=api` (yang relevan) harus lulus.
- Perubahan terhadap wizard/form → unit/regression test frontend Node harus
  ditambah dan lulus; lihat Bagian 12T–12V di
  `docs/agents/history/changelog-2026.md` untuk referensi pola pengujian.
- Perubahan visual → audit Chrome headless dengan CDP untuk kontras,
  overflow, dan reduced-motion (lihat Bagian 9 dan sub-bagian "Wajib
  membaca skill desain").

### 16.2 Batasan yang tidak boleh dilanggar

- Autentikasi: `config/auth.php` harus `sanctum`; `config/cors.php`
  `supports_credentials => false` (Bagian 6).
- File proposal/Inovasi/Juknis privat di disk `local`; file berita/Inovasi
  publik di disk `public` + `php artisan storage:link` (Bagian 7, 7B, 7C).
- Identitas visual: navy–putih–kuning, token light/dark, radius panel/kontrol
  maks 8px, kontras teks ≥ 4.5, target sentuh ≥ 44px, `prefers-reduced-motion`
  mematikan motion yang tidak esensial (Bagian 9; changelog 12C–12K).
- Konfirmasi hapus: pakai `ConfirmModal` (atau wrapper
  `DeleteProposalModal`/`DeleteNewsModal`/`DeleteCompetitionModal`), JANGAN
  `window.confirm()` (Bagian 5, 7B, 7C; changelog 12L). `DeleteItemModal` sudah
  dihapus dan tidak boleh dihidupkan kembali.
- Font: self-host via `@fontsource`; JANGAN ganti ke Google Fonts CDN
  (Bagian 9 sub-bagian "Tipografi").
- Tidak menambah dependency tanpa izin eksplisit user. Tidak mengarang
  stack/command/endpoint/library/schema yang tidak diverifikasi dari repo.

### 16.3 Anti-pattern

- `window.confirm()` atau modal native browser untuk konfirmasi destruktif.
- Hardcode `role === 'admin'` di modul lain; pakai `User::isAdministrator()`
  atau `isAdministrator()` di `frontend/src/utils/auth.js` (changelog 12M).
- Branching langsung ke `main`, atau `git commit -m "..."` tanpa pesan yang
  menjelaskan ruang lingkup dan verifikasi (Bagian 13).
- Menyimpan `backend/.env`, token Sanctum, atau credential lain ke Git.
- Menyalin ulang logika `ConfirmModal` ke komponen baru — buat wrapper.
- Mengganti token `var(--navy)` di komponen footer/CTA yang seharusnya tetap
  di dark untuk kontras (Bagian 9 "Theme toggle").

## 17. Sumber Kebenaran Tambahan

Sebelum mengerjakan tugas apa pun, agent WAJIB membaca sumber-sumber berikut
sesuai konteks. Path ditulis relatif terhadap root repo kecuali disebut lain.

| Sumber | Kapan wajib dibaca |
|---|---|
| `AGENTS.md` (dokumen ini) | Selalu. |
| `.gitignore` | Sebelum menyentuh file konfigurasi/env. |
| Bagian 9 sub-bagian "Wajib membaca skill desain" | Setiap perubahan visual/redesign. |
| `.agents/skills/<nama>/SKILL.md` | Sebelum memanggil skill engineering atau UI/UX yang belum pernah dipakai pada sesi ini. |
| `frontend/src/App.css` dan `frontend/src/ServiceDesign.css` | Setiap perubahan styling; cek `data-theme` light/dark token. |
| `docs/agents/workflows.md` | Hanya bila task masuk kategori 19.2/19.3 (redesign UI/UX besar atau backend/API/DB). |
| `docs/agents/history/changelog-2026.md` | Hanya bila mengerjakan modul 12B–12Z (wizard, tenun, beranda, berita, lomba, auth). |
| `docs/agents/ui-reference-libraries.md` | Hanya bila pekerjaan UI/UX mempertimbangkan komponen atau animasi pihak ketiga: mengevaluasi/mengadopsi komponen Lightswind, React Bits, Animata, atau Hover.dev, atau menimbang dependency animasi baru (Framer Motion, GSAP, Three.js). Bukan untuk styling rutin yang cukup memakai pola internal proyek. |

| `backend/.env.example` | Setiap perubahan konfigurasi backend (jangan tulis ke `.env`). |
| `backend/database/migrations/` | Setiap perubahan skema database; jangan hapus migration lama. |

Tracker isu, label triage, dan layout domain doc saat ini dideklarasikan
sebagai **belum diputuskan final** sampai Section A `setup-matt-pocock-skills`
dijalankan. Sampai keputusan itu diambil, agent yang membutuhkan tiket/spec
mengikuti konvensi yang dideklarasikan pada Bagian 15.1 untuk skill yang
dipanggil, dan bila ragu, bertanya ke user.

## 18. Template Perubahan (Wajib Diisi Saat Tugas Selesai)

Setiap agent yang menyelesaikan perubahan pada proyek WAJIB menyampaikan laporan
akhir dengan struktur berikut, baik untuk commit/PR maupun untuk closing
percakapan. Bagian yang kosong = tugas belum selesai.

1. **Ringkasan singkat.** Apa yang berubah, dalam satu paragraf.
2. **Referensi.** Isu/spec/file yang menjadi acuan (mis. `docs/agents/...`,
   `GLOSSARY.md`, atau rujukan Bagian AGENTS.md yang relevan).
3. **File atau modul yang terdampak.** Daftar path absolut atau relatif
   terhadap root repo.
4. **Risiko dan hal yang sengaja tidak diubah.** Termasuk kompatibilitas
   data lama, token Sanctum yang masih berlaku, dan migration yang belum di-drop.
5. **Perubahan yang dikerjakan.** Daftar action (create/modify/delete) per file.
6. **Tes dan pemeriksaan yang dijalankan beserta hasilnya.** Tulis perintah
   persis yang dijalankan dan ringkasan hasilnya. Untuk audit/perencanaan,
   JANGAN menulis perubahan kode yang belum terjadi.
7. **Hasil review, keterbatasan, dan tindak lanjut.** Termasuk konflik
   AGENTS.md yang belum terselesaikan dan rencana tindak lanjut.

Agent yang memulai tugas berikutnya membaca laporan ini terlebih dahulu untuk
memperoleh konteks tanpa harus menggali ulang dari nol.

## 19. Router dan Workflow Lintas Agent

Bagian ini melengkapi Bagian 14 (Aturan Kerja Agent) dengan router kategori
pekerjaan, workflow frontend, workflow backend, aturan keamanan, TDD,
tingkat ukuran pekerjaan, kolaborasi lintas sesi, refactoring/diagnosis, dan
review/retro. Konten Bagian 1–18 tidak diubah oleh bagian ini. Bagian ini
adalah panduan operasional, bukan spesifikasi produk; aturan produk tetap
mengacu pada Bagian 1–14.

### 19.1 Router kategori pekerjaan

Sebelum menulis kode, agent WAJIB mengklasifikasikan pekerjaan ke satu atau
lebih kategori di bawah ini dan mengikuti seluruh pemeriksaan yang relevan
bila menyentuh lebih dari satu. Untuk setiap kategori, lihat sub-bagian
workflow terkait (19.2 untuk frontend, 19.3 untuk backend, 19.4 untuk
keamanan, 19.5 untuk TDD, 19.6 untuk tingkat ukuran, 19.7 untuk
kolaborasi, 19.8 untuk refactoring/diagnosis, 19.9 untuk review/retro).

Detail langkah 19.2 dan 19.3 dipindahkan ke `docs/agents/workflows.md` saat
audit token 10 Oktober 2026 (isi verbatim). Baca file itu HANYA bila kategori
pekerjaan adalah 19.2 atau 19.3; untuk task kecil (19.6) cukup ringkasan fase
di tabel ini.

| # | Kategori | Workflow rujukan |
|---|---|---|
| 1 | Redesign UI/UX frontend | 19.2 (Audit → Klarifikasi → Eksplorasi → Implementasi → Verifikasi → Review) |
| 2 | Implementasi fitur frontend | 19.2 Fase 4–6 |
| 3 | Implementasi atau perubahan backend | 19.3 (Audit → Domain & Spec → Implementasi → Database → API & Integrasi → Verifikasi) |
| 4 | Perubahan database atau skema data | 19.3 sub-bagian "Database" + Bagian 8, 12 (legacy columns) |
| 5 | Perubahan kontrak atau integrasi API | 19.3 sub-bagian "API dan integrasi" + Bagian 6, 7, 7B, 7C |
| 6 | Bug fixing | 19.8 (diagnosing-bugs) + 19.5 (TDD) |
| 7 | Refactoring arsitektur | 19.8 (improve-codebase-architecture, codebase-design) |
| 8 | Security, auth, authorization, permission | 19.4 (seluruhnya) + Bagian 6 |
| 9 | Testing dan QA | 19.5 (TDD) + Bagian 11 |
| 10 | Dokumentasi atau pekerjaan lintas-modul | 19.7 (kolaborasi), 19.9 (review/retro) |

Bila pekerjaan menyentuh lebih dari satu kategori, agent mengikuti seluruh
pemeriksaan kategori yang relevan, bukan hanya kategori utamanya. Contoh:
menambah endpoint admin baru yang menulis ke database = kategori 3 + 4 + 5 + 8.

### 19.2 Workflow redesign UI/UX frontend

Detail fase 19.2 dan 19.3 dipindahkan (verbatim) ke `docs/agents/workflows.md` saat
audit token 10 Oktober 2026. Ringkasan fase:

- 19.2 Redesign UI/UX: Audit -> Klarifikasi/spesifikasi -> Eksplorasi desain ->
  Implementasi -> Verifikasi -> Review. Wajib pakai skill `ui-ux-pro-max` dan
  pertahankan design system (token light/dark, radius maks 8px, kontras >= 4.5,
  target sentuh >= 44px, font self-host, prefers-reduced-motion).
- 19.3 Backend/DB/API: Audit -> Domain & spesifikasi -> Implementasi -> Database ->
  API & integrasi -> Verifikasi. Validasi selalu di server; jangan menonaktifkan
  middleware/policy/validasi agar test lulus; jangan migrasi destruktif tanpa izin.

Langkah lengkap per fase: `docs/agents/workflows.md`.

### 19.3 Workflow backend, database, API, dan integrasi

Lihat `docs/agents/workflows.md` bagian 19.3.

### 19.4 Aturan keamanan dan pelestarian fungsi

- **Authorization ditegakkan di server** pada setiap jalur akses yang
  relevan. Frontend guard hanya untuk UX (lihat Bagian 6; changelog 12L).
- **Jangan** menurunkan atau melewati permission admin/superadmin yang
  sudah ada (lihat Bagian 6; changelog 12M, `EnsureUserIsAdmin`,
  `EnsureUserIsSuperAdmin`, dan Policy terkait).
- **Jangan** mengekspos secret, token, kredensial, atau data pribadi
  melalui UI, response, log, maupun dokumentasi.
- **Jangan** mengubah autentikasi, session/token handling, CSRF, CORS,
  atau middleware keamanan tanpa kebutuhan yang jelas dan verifikasi
  dampaknya. Khusus CORS: `config/cors.php` `supports_credentials => false`
  wajib selama masih memakai token Sanctum (lihat Bagian 6).
- **Jangan** menghapus fitur, route, endpoint, kolom database, validasi,
  tes, atau komponen hanya karena terlihat tidak diperlukan. Legacy
  dependencies sengaja dipertahankan — lihat changelog 12L catatan historis.
- **Jangan** melakukan perubahan di luar scope.
- **Jangan** menutupi kegagalan tes dengan menonaktifkan tes atau
  melonggarkan assertion tanpa alasan yang disetujui user.
- **Jangan** mengklaim tes lulus jika belum dijalankan atau hasilnya
  tidak tersedia.


### 19.5 Standar TDD dan testing

- Untuk perilaku baru atau perubahan perilaku, tentukan **seam atau batas
  perilaku yang dapat diamati** dan acceptance criteria **sebelum**
  implementasi.
- Gunakan `tdd` untuk siklus red → green → refactor bila sesuai
  (lihat Bagian 15.1).
- Utamakan tes pada batas perilaku dan integrasi yang stabil. Untuk
  proyek ini, itu berarti feature test Laravel (lihat `tests/Feature/`
  di Bagian 3) dan unit/regression test Node (`node --test tests/...`).
- Jalankan tes terfokus saat implementasi berlangsung, lalu pemeriksaan
  yang lebih lengkap di akhir (`php artisan test`, `npm run lint`,
  `npm run build`).
- Perbarui tes yang sudah ada jika perilaku memang berubah sesuai
  spesifikasi — bukan karena menyesuaikan dengan implementasi baru.
- Jika tes tidak dapat dijalankan, jelaskan alasannya dan langkah
  verifikasi alternatif di Bagian 18.
- **Jangan** mengklaim keberhasilan tanpa output yang mendukungnya.

### 19.6 Ukuran pekerjaan dan penggunaan workflow

Bedakan tiga tingkat:

1. **Tugas kecil dan terisolasi** (mis. memperbaiki satu aturan CSS,
   satu fungsi kecil, satu baris validasi). Pahami kode, buat perubahan
   minimal, jalankan tes relevan, review singkat. Workflow penuh tidak
   wajib.
2. **Fitur menengah** (mis. satu endpoint baru, satu halaman, satu
   komponen dengan state). Klarifikasi kebutuhan, spesifikasi ringkas,
   acceptance criteria, implementasi, tes, review.
3. **Pekerjaan besar atau lintas frontend/backend/database** (mis. modul
   baru, migrasi skema yang memengaruhi banyak record, redesign besar).
   Audit, `to-spec`, `to-tickets`, implementasi per tiket, integrasi,
   verifikasi penuh, `code-review`, dan `retro`.

**Jangan** memaksakan workflow penuh untuk perubahan kecil. Sebaliknya,
**Jangan** langsung coding untuk pekerjaan besar yang belum memiliki
spesifikasi memadai.

**Jangan** mengasumsikan issue tracker, subagent, worktree, atau
otomatisasi tersedia. Periksa kemampuan dan konfigurasi aktual. Jika
tidak tersedia (saat ini `gh` CLI absen dan `setup-matt-pocock-skills`
belum dijalankan, lihat Bagian 15.4), gunakan file Markdown atau
mekanisme lokal yang sesuai dan **jelaskan keterbatasannya** di laporan
Bagian 18.

### 19.7 Kolaborasi dan perpindahan agent

Pekerjaan harus bisa dilanjutkan oleh agent lain tanpa bergantung pada
riwayat chat. Untuk pekerjaan yang berlangsung lintas sesi, simpan hasil
yang penting dalam dokumentasi atau artefak proyek yang sesuai, misalnya:

- spesifikasi dan acceptance criteria,
- tiket dan dependensi,
- keputusan arsitektur yang telah disetujui,
- hasil riset beserta sumber,
- status implementasi,
- tes yang telah dijalankan dan hasilnya,
- masalah terbuka dan langkah berikutnya.

**Jangan** membuat banyak dokumen duplikat atau menyimpan catatan
sementara tanpa kebutuhan. Gunakan lokasi dokumentasi yang sudah berlaku
di repo. **Jika belum ada lokasi yang tepat, usulkan lokasi sebelum
membuat struktur baru** (lihat Bagian 15.4: `docs/agents/...` dan
`GLOSSARY.md` saat ini absen).

Setiap agent yang melanjutkan pekerjaan harus membaca spesifikasi,
tiket, keputusan, dan status perubahan yang relevan, lalu memverifikasi
keadaan repository (`git status`, `git diff`, struktur direktori) sebelum
melanjutkan.


### 19.8 Refactoring arsitektur dan diagnosis

- Pakai `improve-codebase-architecture` untuk mengevaluasi peluang
  perbaikan struktur, bukan untuk melakukan refactor tanpa batas.
- Pakai `codebase-design` untuk merancang batas dan struktur kode yang
  tepat (deep module vocabulary).
- Pakai `diagnosing-bugs` untuk masalah yang perlu direproduksi dan
  ditelusuri penyebabnya.
- **Pisahkan refactor dari perubahan perilaku** apabila memungkinkan.
- Utamakan perubahan yang terukur dan dapat diverifikasi (diff kecil,
  tes eksplisit, satu PR/satu branch).
- Refactor besar harus memiliki alasan, scope, dan kriteria keberhasilan
  yang jelas — ditulis di Bagian 18 sebelum mulai.

### 19.9 Review dan retrospective

Sebelum menyatakan pekerjaan selesai (lihat Bagian 11, 16.1, dan
template Bagian 18):

- Periksa `git diff` dan pastikan tidak ada perubahan tidak terkait.
- Cocokkan hasil dengan acceptance criteria.
- Jalankan tes dan pemeriksaan yang relevan.
- Pakai `code-review` sesuai kemampuan skill (lihat Bagian 15.1).
- Catat risiko, keterbatasan pengujian, dan pekerjaan tersisa.
- Pakai `retro` setelah pekerjaan besar atau ketika workflow
  menghasilkan masalah berulang (lihat Bagian 15.1: `retro` adalah
  eksplisit).
- **Jangan** menyatakan pekerjaan selesai jika ada temuan penting yang
  belum diselesaikan atau dijelaskan.


