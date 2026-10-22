# Riwayat Implementasi Rumah BRIDA (Changelog 2026)

> Dipindahkan dari AGENTS.md saat audit token 10 Oktober 2026. Isi VERBATIM.
> Tidak dimuat otomatis. Baca hanya bila mengerjakan modul terkait: wizard riset/inovasi,
> header wizard, latar tenun (12S-12Z), atau beranda, berita, lomba, login admin, auth (12B-12R).
> Aturan yang tetap berlaku sudah diringkas di AGENTS.md bagian 12.

## 12B. Pembaruan Pull 23 September 2026

Halaman Hasil Riset (`/riset/hasil`) kini mengikuti visual Info Inovasi: hero
navy dengan breadcrumb dan kartu total, toolbar pencarian serta tombol Ajukan
Proposal, loading skeleton, state kosong, dan tabel empat kolom (No, Judul
Proposal, Peneliti & Institusi, Action). Pencarian server-side dengan debounce
300ms mencakup judul, peneliti, dan institusi. Nomor baris mengikuti posisi
global pagination. Tombol Detail telah dihapus. Action berisi tombol PDF,
sedangkan Edit dan Hapus hanya tampil untuk pemilik (`can_manage`) sebagai
tombol ikon 30px dengan tooltip. Hapus tetap memakai `DeleteProposalModal` dan
memuat ulang daftar agar total serta pagination tetap akurat. PDF tanpa berkas
tetap terlihat dalam keadaan disabled. Tabel dapat digeser horizontal pada
viewport sempit; halaman Draft Saya dan dashboard Admin tidak diubah menjadi
tabel.

Menu Info Publik kini berupa submenu berbasis klik: Info Peneliti mengarah ke
`/info-publik/peneliti`, sedangkan Hasil Riset mengarah ke
`/info-publik/hasil-riset`. Route kedua merender
`PublicResearchResultsPage.jsx`, halaman publik read-only dengan visual yang
sama seperti Info Peneliti: hero navy, kicker Rumah BRIDA, kartu total, toolbar
pencarian, tabel putih, loading/state kosong, pagination, dark mode, dan
horizontal scroll di mobile. Pencarian ditunda 300ms dan dikirim ke server,
mencakup judul proposal, nama peneliti, serta institusi; mengganti kata pencarian
mereset daftar ke halaman pertama. Tabelnya berisi No, Judul Proposal, Peneliti
& Institusi, dan Berkas Pelaporan. Tidak ada tombol Ajukan Proposal, Detail,
Edit, atau Hapus. Satu-satunya aksi adalah membuka `pdf_url` proposal melalui
tombol Lihat berkas; bila PDF tidak tersedia, sel menampilkan Belum tersedia.
`pdf_url` merupakan URL bertanda tangan yang sudah absolut, sedangkan file
inovasi merupakan path storage relatif, sehingga `PublicFileLink` menangani
kedua format tersebut. `/info-publik` tetap menjadi alias Info Peneliti.
`PublicInformationPage.jsx` mengambil endpoint
publik `GET /api/innovations` dan menampilkan tabel lima kolom: No, Judul
Inovasi, OPD, File Publik, dan File Laporan. File Publik memetakan
`profile_pdf_path`, sedangkan File Laporan memetakan `report_pdf_path`; tautan
dibentuk oleh `storageUrl()` dan dibuka di tab baru. File yang tidak ada
menampilkan "Belum tersedia", sedangkan OPD kosong menampilkan "Belum diisi".
Nomor baris mengikuti posisi global pagination. Halaman menyediakan pencarian
judul, filter tahun, pagination 10 data, loading skeleton, state kosong/error,
tema light/dark, dan horizontal scroll untuk tabel pada layar sempit. Halaman
ini hanya membaca data publik dan tidak menyediakan edit/hapus.

Halaman Info Inovasi kini menampilkan hasil Input Inovasi sebagai tabel empat
kolom: NO, Judul, OPD, dan Action. NO mengikuti posisi global pagination (bukan
dimulai ulang dari 1 pada setiap halaman). OPD membaca `regional_agency`; record
lama yang belum memiliki nilai menampilkan "Belum diisi". Action memuat tautan
Profil dan Laporan pada setiap baris, termasuk saat PDF belum diunggah. Tombol
file yang tersedia dapat dibuka dan memakai gaya netral saat diam; gradasi
kuning hanya muncul saat hover atau fokus keyboard. Tombol tanpa file tetap
netral tanpa efek kuning, memakai `aria-disabled`, dan tidak dapat diklik.
Tombol Edit/Hapus tetap hanya tersedia untuk pemilik.
Tabel memiliki header semantik, hover baris, loading skeleton berbentuk baris,
dan horizontal scroll pada layar sempit. Pagination, pencarian, filter tahun,
otorisasi edit/hapus, serta dialog konfirmasi tetap digunakan.

Form tambah/edit Proposal Riset juga memakai header bagian rata tengah:
Informasi Peneliti, Institusi & Lokasi, Isi Proposal, dan Berkas Proposal.
Aturan `.riset-section-head` menyamakan alignment nomor dan judul dengan header
bagian Input Inovasi. Empat teks deskripsi di bawah judul bagian
Proposal Riset sudah dihapus sehingga header hanya memuat nomor dan judul.
Susunan field dan logika form tetap sama.
Build frontend berhasil setelah perubahan CSS ini.

Judul bagian form Input/Edit Inovasi (Informasi Utama, Bentuk Inovasi,
Timeline, Berkas Pendukung) beserta nomor bagian kini rata tengah dalam
masing-masing section. Aturan `.inovasi-section-head` di `App.css` memakai
`justify-content: center`, `align-items: center`, dan `text-align: center`.
Label/input dan navigasi samping tetap mengikuti tata letak yang sudah ada.

Pembaruan Bentuk Inovasi: judul bagian kedua dan navigasi samping yang semula
Klasifikasi kini menjadi Bentuk Inovasi (id internal `klasifikasi` tetap).
Input Perangkat Daerah ditambahkan setelah dua pilihan yang sudah ada.
Field API/database `regional_agency` berupa teks opsional maksimal 255 karakter,
ditampilkan kembali saat edit dan dapat dikosongkan menjadi NULL. Field ikut
dalam metadata kelengkapan bagian. Tidak memakai daftar instansi hardcoded.
Migration `2026_09_23_000001_add_regional_agency_to_innovations_table` sudah
diterapkan di MySQL lokal tanpa mengubah data lama. Verifikasi: build frontend,
Pint file terkait, dan 49 test backend/234 asersi lulus. Test mencakup tambah,
baca, edit, kosongkan, field opsional, dan batas panjang Perangkat Daerah.
Lint form masih menemukan masalah lama (unused variable, effect, komponen
dalam render); belum ada verifikasi visual browser untuk penambahan ini.

Pembaruan form Input/Edit Inovasi: bagian Informasi Utama kini berisi Judul,
Inovator, Nomor Registrasi, dan Tahun Pelaporan. Tahun Pelaporan dipindahkan
dari Timeline; metadata navigasi bagian dan perhitungan kelengkapan mengikuti
susunan baru. Grid yang sudah ada tetap dua kolom desktop dan satu kolom mobile.
Nomor Registrasi memakai `registration_number`, teks opsional maksimal 255
karakter (bukan angka/nomor otomatis dan belum dibatasi unik), sehingga huruf,
garis miring, serta nol di depan tetap tersimpan. Nilai dimuat kembali saat
edit; frontend mengirim string kosong jika dikosongkan agar backend menyimpan
NULL, bukan mempertahankan nilai lama. Ikon input baru memakai lucide-react.
Model dan validasi API sudah mendukung field ini. Migration
`2026_09_23_000000_add_registration_number_to_innovations_table` menambah kolom
nullable tanpa mengubah record lama dan sudah diterapkan pada MySQL lokal.
Verifikasi: build frontend dan Pint file terkait lulus; 48 test backend dengan
221 asersi lulus, termasuk simpan/baca/edit/kosongkan nomor, nomor opsional,
dan batas panjang. Lint form masih melaporkan masalah lama yang tercatat pada
bagian 12; pengujian visual browser belum dilakukan untuk perubahan ini.

Pembaruan lokal setelah pull: daftar Inovasi kini memakai `Pagination.jsx`
dengan 10 record per halaman. API menerima `search` (judul atau inovator),
`year`, dan `page`; filter diterapkan sebelum pagination di database. Urutan
terbaru memakai `created_at` lalu `id` agar stabil. Respons mempertahankan
paginator di `data`, serta menambah `total` seluruh record dan `years` seluruh
tahun yang tersedia. `data.total` adalah jumlah hasil setelah filter.
Frontend menunda request 300ms, membatalkan request lama, mereset halaman saat
filter berubah, dan memuat ulang data setelah hapus. Jika halaman terakhir
menjadi kosong, frontend kembali ke halaman terakhir yang masih tersedia.
Toolbar tetap tersedia ketika hasil kosong.

Verifikasi pembaruan pagination: 47 test backend/207 asersi lulus, termasuk
`InnovationApiTest` (2 test/32 asersi untuk pagination, pencarian judul/inovator,
filter gabungan, metadata global, data kosong, dan validasi parameter).
Pint file backend yang diubah dan lint `InovasiInfoPage.jsx` lulus; build
frontend berhasil. Lint keseluruhan masih gagal pada `InovasiInputPage.jsx`
yang belum diubah. Pengujian browser belum dilakukan.
Setelah MySQL lokal diaktifkan, `php artisan migrate` berhasil menerapkan
`2026_09_15_000000_create_innovations_table` pada 23 September 2026 (batch 6).
Pemeriksaan ulang `php artisan migrate:status` menunjukkan seluruh migration
berstatus Ran, tanpa pending. Tidak menjalankan reset/fresh atau menghapus
data lama. Test otomatis tetap memakai SQLite memory, bukan database pengguna.

Catatan ini berdasarkan pembacaan diff `02ff476..6238d36` (17 file berubah).
Pembaruan dokumentasi ini tidak menjalankan build, test, atau migration dan
tidak membuktikan fitur baru sudah teruji di browser. Catatan verifikasi lama
di atas berlaku untuk versi sebelum commit ini.

### Inovasi: file dan alur

- Frontend baru: `src/pages/InovasiInputPage.jsx`,
  `src/pages/InovasiInfoPage.jsx`, `src/components/ConfirmModal.jsx`, dan
  `src/utils/fileUrl.js`. Route didaftarkan di `src/App.jsx`.
- Backend baru: `app/Http/Controllers/InnovationController.php`,
  `app/Models/Innovation.php`, serta migration
  `database/migrations/2026_09_15_000000_create_innovations_table.php`.
- Tabel `innovations` memuat pemilik `user_id`, `title`, `innovator_name`,
  `innovation_type`, `government_affair`, `trial_date`, `implementation_date`,
  `ratification_date`, `reporting_year`, path/nama asli PDF profil dan laporan,
  serta timestamps. Foreign key user memakai `cascadeOnDelete`.
- Form dibagi menjadi informasi utama, klasifikasi, tanggal/tahun, dan berkas.
  Ada navigasi bagian, indikator kelengkapan, serta upload drag-and-drop.
  Judul, inovator, klasifikasi, dan tahun wajib; tanggal dan PDF opsional.
  Tahun divalidasi 2000-2100, setiap PDF maksimal 10 MB.
- Daftar publik menampilkan kartu inovasi, pencarian judul/nama inovator,
  filter tahun, dan link PDF. Pemilik mendapat tombol edit/hapus; hapus memakai
  `ConfirmModal` baru yang terpisah dari `DeleteItemModal` lama.
- Belum ada status draft maupun alur verifikasi admin untuk Inovasi.
  Teks halaman menyebut "terverifikasi", tetapi tidak ada kolom atau proses
  verifikasi di model, migration, dan controller saat ini.

| Method | Endpoint | Akses dan fungsi |
|---|---|---|
| GET | `/api/innovations/options` | Publik, opsi klasifikasi |
| GET | `/api/innovations` | Publik, daftar terbaru, 10 record per halaman |
| GET | `/api/innovations/{id}` | Publik, detail |
| GET | `/api/innovations/{id}/pdf/{profile\|report}` | Publik, streaming PDF dengan header CORS |
| POST | `/api/innovations` | Login, tambah milik akun aktif |
| PUT | `/api/innovations/{id}` | Pemilik, edit |
| DELETE | `/api/innovations/{id}` | Pemilik, hapus record dan kedua PDF |

Respons daftar memiliki paginator Laravel di `data`; array record dibaca
frontend melalui `response.data.data.data`. Edit mengirim POST multipart dengan
`_method=PUT`. Pemeriksaan pemilik berada langsung di controller, belum memakai
policy khusus Inovasi. Route tulis memakai `auth:sanctum`; belum ada limiter
tulis khusus Inovasi selain limiter API global.

PDF inovasi disimpan di disk `public`, folder `innovations/profile` dan
`innovations/report`; berbeda dari PDF proposal riset yang privat. Berkas lama
dihapus saat diganti. `storageUrl()` masih menyusun URL `/storage/...` memakai
origin backend dari `VITE_API_URL` (fallback `http://127.0.0.1:8000/api`) untuk
file umum. UI PDF inovasi memakai endpoint streaming berdasarkan ID record agar
preview lintas origin mendapat header CORS. File tetap publik dan symlink
`php artisan storage:link` masih diperlukan bila URL `/storage` dipakai.
Jalankan `php artisan migrate` bila migration baru belum diterapkan.
`backend/.env.example` kini memakai `DB_DATABASE=rumah_brida` (huruf kecil);
file `.env` lokal tidak diubah otomatis oleh pull.

### Perubahan tampilan

- Navbar: Inovasi memiliki submenu Input Inovasi dan Info. Submenu Riset,
  Inovasi, dan Info Publik menampilkan judul serta deskripsi tanpa kotak ikon
  atau garis aksen dekoratif. Sebagian style submenu
  ditulis dalam `submenuStyles` di `Header.jsx`, selain aturan di `App.css`.
  Menu aktif mengenali route `/inovasi/...` dan `/info-publik`.
- Dark mode: navbar memakai aset baru `src/assets/image/logo-fix-dark.png`
  saat tema gelap, sedangkan light tetap memakai `logo-fix.webp`.
- Hero: judul menjadi "Selamat Datang" lalu "di Rumah Brida". Paragraf lama
  diganti garis kuning dan tagline "Rumah Berani Riset dan Inovasi Daerah".
- Berita: kartu memiliki badge kategori pada gambar, label Berita & Publikasi,
  ikon Newspaper, tombol baca dengan ArrowRight, zoom gambar saat hover,
  radius 20px, dan tombol slider bulat glass. Pratinjau samping tetap ada.
  Desain ini tidak memiliki panel tanggal diagonal dari pekerjaan lokal lama.
- Login/registrasi: layout baru dengan panel pengantar, ikon input, serta
  tombol tampil/sembunyikan password dan konfirmasi password.
- Proposal riset: form dibagi menjadi empat bagian bernomor (peneliti,
  institusi/lokasi, isi proposal, berkas), dengan ikon, penghitung kata,
  drag-and-drop PDF, dan tampilan file terpilih. Ajakan login juga didesain ulang.
- `App.css` menambah aturan responsif, termasuk breakpoint >=1600px untuk
  container, heading hero, logo, dan tinggi header.

## 12C. Perapian Desain 25 September 2026

Pembaruan ini menerapkan rekomendasi audit taste-skill dengan mempertahankan
identitas navy, putih, kuning, font self-host, dan aset asli. Bagian 12B di atas
merupakan riwayat; detail visual terbaru mengikuti bagian ini.

- Hero beranda lebih pendek, padding atas/bawah seimbang, ukuran heading
  mengikuti breakpoint tetap (bukan vw), dan awal berita terlihat di viewport
  pertama. Floating navbar memakai glass 85% dan transisi 320ms, tetap sticky.
- Token `--page-banner-start` dan `--page-banner-end` memisahkan warna latar
  header layanan dari token teks navy yang menjadi terang di dark mode.
  Dipakai pada form riset/inovasi, daftar riset/inovasi, dan Info Publik.
- Tabel Hasil Riset, Info Inovasi, Dokumen Inovasi, dan Hasil Riset Publik
  memakai kelas `responsive-records`. Pada <=760px, baris disusun vertikal
  dengan label OPD/peneliti/berkas tanpa menduplikasi data atau aksi. Header
  tabel tetap tersedia bagi pembaca layar; role tabel/baris/sel dipertahankan.
  Desktop tetap memakai tabel, pagination dan pencarian API tetap sama.
- Teks isi tabel 14px, institusi 13px, tombol file 12px desktop/13px mobile.
  Tombol edit/hapus 36px desktop dan area sentuh aksi minimal 44px mobile.
  Efek kuning tetap hanya untuk hover/focus berkas tersedia, dengan tinta
  `--on-yellow` gelap di kedua tema. Fokus keyboard mendapat outline jelas.
- Form riset/inovasi memakai radius kontrol/panel 8px dan shadow ringan.
  Bingkai tambahan BAB riset dihilangkan; judul bagian tetap di tengah.
  Input 15px desktop/16px mobile. Navigasi bagian inovasi pada mobile memakai
  grid dua kolom; posisi sticky desktop memperhitungkan tinggi navbar.
- Submenu dan judul `Info Peneliti` menjadi `Dokumen Inovasi` karena isinya
  inovasi/OPD dan PDF profil/laporan. Route `/info-publik/peneliti` dan alias
  `/info-publik` tetap berlaku. Deskripsi Info Inovasi tidak lagi mengklaim
  data sudah terverifikasi karena alur verifikasi inovasi belum tersedia.
- Aturan visual bersama berada di akhir `App.css` agar ukuran dan state tetap
  konsisten dengan CSS halaman yang masih dirender melalui elemen style.

Verifikasi historis pada tahap 12C: build frontend dan lint komponen yang
disentuh berhasil. Error lint lama `InovasiInputPage.jsx` yang saat itu masih
tersisa sudah diselesaikan pada modernisasi bagian 12D.
Pemeriksaan Chrome headless/CDP memakai respons API fixture tanpa menulis
database: beranda, empat daftar, dan kedua form diuji pada 1440px, 390px,
dan 320px dalam light/dark. Hero/CTA dan awal berita terlihat, logo termuat,
tidak ada overflow halaman, baris mobile tersusun vertikal, dan area sentuh
aksi 44px. Pemeriksaan tambahan pada 768/1024/1920px memastikan navbar tamu
tetap muat dengan label satu baris. Pencarian kosong, pagination ke baris 11,
buka/batal dialog hapus, submenu mobile, tinta gelap saat hover kuning pada
dark mode, dan reduced-motion juga lulus. Screenshot diperiksa secara visual.
Ini verifikasi frontend dengan data uji, bukan pengujian ulang penyimpanan API.
Dev server yang sudah berjalan tersedia di `http://localhost:5173`.

## 12D. Modernisasi Layanan 26 September 2026

Bagian ini menggantikan rincian visual historis 12B/12C yang berbeda.
Identitas navy-putih-kuning, font, aset asli, navbar, auth, dan izin pemilik
dipertahankan. Tidak ada dependency atau migration baru.

- Hero memakai judul Rumah BRIDA, pengantar pendek, Ajukan Proposal dan
  Jelajahi Inovasi. Setelah hero ada akses Riset Daerah, Daftarkan Inovasi,
  dan Dokumen Publik, bukan kartu promosi terpisah.
- Berita terbaru tetap dari API database, tetapi carousel diganti layout
  editorial satu berita utama + dua pendamping. Ada state loading, kosong,
  retry saat gagal, serta placeholder jujur untuk berita tanpa gambar.
- Empat halaman daftar dan kedua form memakai ServicePageHeader: breadcrumb,
  judul ringkas, deskripsi, total bila tersedia, dan aksi utama yang relevan.
  Header memakai surface tema, bukan banner navy besar.
- FilterSummary menampilkan jumlah hasil, filter pencarian/tahun yang dapat
  dihapus satu per satu, dan reset. Pencarian tetap server-side dengan
  debounce; perubahan filter kembali ke halaman pertama.
- Tombol PDF pada empat daftar dan berkas lama di form membuka dialog
  pratinjau. Ada nama berkas, tautan tab baru, unduh blob PDF, loading/error,
  retry, dan pesan URL kedaluwarsa. URL signed riset tetap dipakai apa adanya.
  Viewer mengikuti kemampuan PDF browser; tombol tab baru tetap tersedia.
  Escape dari kontrol dialog menutup dan mengembalikan fokus. Viewer PDF
  native dapat menangani tombol keyboard sendiri saat fokus berada di dalamnya.
- PDF inovasi kini dibaca lewat GET /api/innovations/{id}/pdf/{profile|report}
  untuk mendapatkan CORS Laravel. File tetap publik; path diambil hanya dari
  record, bukan input path pengguna, dengan 404 untuk file kosong/hilang.
  Ini diperlukan karena file statis /storage melewati middleware CORS pada
  server development PHP. storageUrl tetap dipertahankan untuk pemakaian lain.
- Form riset dan inovasi menampilkan wajib/opsional, kelengkapan per bagian,
  validasi sebelum review, serta ringkasan dengan tombol kembali mengedit.
  POST hanya dilakukan setelah konfirmasi; ada guard klik ganda. Simpan Draft
  riset tetap dapat dilakukan tanpa semua kolom terisi.
- PDF baru tidak diwajibkan saat edit jika berkas lama masih ada. Inovasi
  tetap mengizinkan registrasi, OPD, tanggal, dan dokumen kosong. Progress
  utama inovasi menghitung lima kolom wajib, bukan seluruh kolom opsional.
- Ikon form inovasi memakai lucide; upload bersama menggantikan komponen
  bersarang yang sebelumnya dibuat ulang pada setiap render. Tombol hapus
  upload kini native button dan tidak mengakses input yang sudah di-unmount.
- Footer menjadi tiga kelompok: identitas, tautan layanan, dan kontak.
- CSS baru di ServiceDesign.css diimpor setelah App.css. Semua permukaan
  memakai token tema; mobile mempertahankan tabel stacked dari 12C.
- ESLint mengabaikan folder *.local (profil browser/artifak audit lokal,
  juga diabaikan Git), bukan mengabaikan kode aplikasi.

Verifikasi frontend: build/lint, unit test validasi
(`node --test tests/submission.test.mjs`), dan audit Chrome headless/CDP.
Audit memakai fixture pada desktop/mobile dalam light/dark, termasuk
pencarian/reset, pagination, pratinjau PDF, URL kedaluwarsa, kembali mengedit,
konfirmasi sekali, dan error validasi server tanpa kehilangan isian.
Tidak ada pengiriman data uji ke database pengguna. Endpoint PDF diuji dengan
SQLite in-memory dan fake storage pada InnovationApiTest.
Dev server: http://localhost:5173.

## 12E. Arsip dan Kelola Berita 26 September 2026

- Beranda sengaja tetap menampilkan tiga berita terbaru agar ritme editorial
  ringkas. Tautan `Lihat semua berita` menuju `/berita`; berita baru berstatus
  `published` otomatis masuk arsip, jadi tidak hilang walau bukan tiga terbaru.
- `NewsArchivePage.jsx` menampilkan seluruh berita terbit dalam grid responsif,
  pencarian server-side debounce 300ms, total hasil, state loading/kosong/error,
  dan pagination 9 item per halaman. Kartu memakai gambar unggahan bila ada dan
  placeholder jujur bila tidak ada. Detail berita kembali ke `/berita` melalui
  breadcrumb, dan footer juga menyediakan tautan ke arsip.
- `/admin/berita` menjadi workspace dua area: editor terstruktur dan daftar
  operasional. Semua input memiliki label dan penanda wajib/opsional, ringkasan
  memiliki penghitung karakter, gambar memiliki pratinjau, serta status draft
  menjelaskan bahwa konten belum publik.
- Daftar admin menampilkan jumlah total/terbit/draft, pencarian, filter status,
  pagination, thumbnail, status, kategori, dan aksi ikon lihat/edit/hapus.
  Menghapus tetap memakai `DeleteNewsModal`; edit multipart tetap dikirim lewat
  POST dengan `_method=PUT`. Tidak ada dependency atau migration baru.
- CSS arsip dan admin berada di `ServiceDesign.css`, memakai token light/dark,
  radius maksimal 8px, fokus keyboard, target sentuh 44px pada mobile, dan
  reduced-motion untuk animasi gambar/skeleton.

Verifikasi perubahan berita: Pint lulus; backend 53 test/287 assertion lulus;
`npm run lint` bersih; build Vite sukses (1923 modul); unit test frontend 4/4
lulus. Endpoint nyata mengembalikan 5 berita pada arsip saat diverifikasi.
Tampilan `/berita` diperiksa melalui screenshot Chrome headless desktop dan
breakpoint kecil; grid, gambar/placeholder, total, dan state hasil tampil.

## 12F. Pemisahan Navigasi Publik dan Admin 26 September 2026

Catatan historis: perilaku `adminOnly` pada navbar di bagian ini telah
digantikan sepenuhnya oleh 12L.

- Copy hero dikembalikan ke versi `Portal Resmi`, `Selamat Datang di Rumah
  Brida`, serta deskripsi pusat informasi dan layanan BRIDA. Layout, gambar,
  warna, dan tipografi hero tidak dirombak.
- Dua CTA hero kini bersifat publik: `Lihat Hasil Riset` menuju
  `/info-publik/hasil-riset` dan `Jelajahi Inovasi` menuju
  `/info-publik/peneliti`.
- Tiga akses cepat di bawah hero juga tidak lagi membuka form operasional:
  masing-masing menuju Hasil Riset publik, Dokumen Inovasi, dan arsip Berita.
  Tautan layanan footer diselaraskan ke route publik yang sama.
- `Header.jsx` menandai menu `Riset` dan `Inovasi` sebagai `adminOnly`, lalu
  menyaringnya melalui helper `isAdministrator(user)`. Pengunjung dan akun non-
  administrator hanya melihat Beranda, Info Publik, Lomba, dan Lapor pada navigasi.
- Tautan `Dashboard Admin` dihapus dari menu akun desktop dan mobile.
  `Kelola Berita` tetap berada di menu akun admin.
- Perubahan ini mengatur navigasi frontend. Kontrak API dan policy pemilik
  lama tidak diubah; endpoint publik tetap publik dan endpoint tulis tetap
  mengikuti autentikasi/policy yang sudah terdokumentasi pada bagian API.

Verifikasi: `npm run lint` bersih dan `npm run build` sukses dengan 1923 modul.
Beranda tamu diperiksa melalui Chrome headless pada 1440x900: copy hero, kedua
CTA, tiga akses publik, dan navbar tanpa Riset/Inovasi tampil sesuai tujuan.

## 12G. Perapian Beranda 26 September 2026

Audit `ui-ux-pro-max` membaca Beranda sebagai portal layanan publik
dengan variance 3, motion 2, dan density 5. Struktur, copy, aset hero, route,
data berita, auth, dan theme tidak diubah; perbaikan berfokus pada hierarki dan
ritme visual.

- Copy hero dibungkus `.hero-copy` dengan lebar baca stabil. Heading desktop
  turun dari 72px menjadi 58px, intro dari 18px menjadi 16px, tinggi hero dari
  maksimum 580px menjadi 520px, dan padding dipadatkan secara proporsional.
  Mobile memakai heading 36px (34px pada <=360px), intro 15px, serta hero
  maksimum 480px. Ukuran tidak memakai skala font berbasis viewport.
- Kicker diberi garis kuning pendek sebagai jangkar visual. CTA tetap dua,
  tetapi tinggi 46px, tipografi 13px, gap lebih rapat, dan tombol sekunder
  memakai border/transparansi lebih tenang agar hierarki tombol jelas.
- Akses layanan tetap berupa full-width band, bukan kumpulan kartu. Setiap ikon
  kini berada pada alas 38px, padding baris dipadatkan, deskripsi diperkecil,
  dan divider tetap memisahkan tiga tujuan. Mobile menyusun baris 44px+ dengan
  divider horizontal dan tidak menambah card bersarang.
- Layout berita tetap editorial satu utama + dua pendamping. Kolom menjadi
  1.15/0.85, gambar utama lebih pendek (`16 / 8.5`), item pendamping memakai
  thumbnail 116px, ringkasan dua baris, dan hanya berita pendamping kedua yang
  mendapat divider. Pada mobile grid kembali satu kolom dan `grid-row` utama
  direset agar tidak menghasilkan ruang kosong.
- Fokus keyboard pada CTA dan akses layanan memakai outline kuning. Transisi
  tetap sederhana dan aturan reduced-motion yang sudah ada dipertahankan.

Verifikasi: `npm run lint` bersih dan `npm run build` sukses (1923 modul).
Screenshot Chrome headless 1440x1200 dan viewport kecil 500x1000 diperiksa:
hero, tombol, akses layanan, heading berita, gambar utama, serta dua berita
pendamping tidak tumpang tindih dan tidak memotong teks.

## 12H. Redesign Modern Beranda 26 September 2026

Bagian ini menggantikan detail hero dan akses layanan pada 12F/12G. Audit
`ui-ux-pro-max` memakai arah civic-editorial dengan variance 5,
motion 4, dan density 4. Tidak ada dependency, route data, atau perubahan API.

- Duplikasi empat CTA publik dihapus. Hero hanya memiliki satu CTA orientasi,
  `Jelajahi Layanan`, yang menuju anchor `#layanan-publik`. Tujuan sebenarnya
  hanya muncul sekali pada bagian Informasi Publik: Hasil Riset, Dokumen
  Inovasi, dan Berita & Kegiatan.
- Hero memakai foto gedung yang sama sebagai pseudo-element full-bleed. Gambar
  bergerak sangat lambat dengan scale/pan 18 detik, sedangkan kicker, heading,
  intro, dan CTA masuk bertahap 650ms. Overlay navy tetap menjaga kontras teks;
  hero tidak memakai card, blur, atau dekorasi gradient tanpa gambar.
- Bagian akses publik memakai grid 220px + tiga tujuan pada desktop. Heading
  `Akses Cepat / Informasi publik` bukan tautan. Tujuan dipisahkan divider,
  memiliki ikon 40px, underline kuning saat hover/focus, dan panah bergerak
  ringan ke kanan atas. Pada <=960px heading pindah ke atas; <=760px tujuan
  menjadi tiga baris penuh tanpa card bersarang.
- CTA hero memiliki hover naik 2px dan ikon turun ringan. Thumbnail berita
  memakai zoom 1.035 pada hover. Anchor menggunakan smooth scroll dengan
  `scroll-margin-top` agar tidak tertutup navbar.
- `prefers-reduced-motion: reduce` mematikan background drift, entrance,
  smooth scroll, hover transform, dan transition baru. Konten langsung tampak
  tanpa opacity awal pada mode tersebut.

Verifikasi: `npm run lint` bersih dan `npm run build` sukses (1923 modul).
Screenshot Chrome headless diperiksa pada 1440x1200, 1024x1000, dan 500x1000;
hero, satu CTA, grid akses publik, navbar, serta awal berita tampil tanpa
overlap atau clipping. Audit tambahan 1440x900 pada dark mode dengan
forced reduced-motion memastikan konten langsung terlihat, motion berhenti,
dan kontras surface layanan tetap terbaca.

## 12I. Beranda Civic Editorial 26 September 2026

Bagian ini menggantikan struktur Beranda pada 12H. Arah visual mengikuti
`ui-ux-pro-max`: institusi riset pemerintah yang modern, formal, dan
editorial (variance 5, motion 3, density 4), tanpa glassmorphism berlebihan,
warna neon, dependency baru, atau perubahan API/backend.
Pembaruan copy hero 26 September 2026 (setelah 12I): kicker `Portal Resmi`,
heading `Selamat Datang di Rumah Brida` (dengan `<br>` dan span), lalu
`.hero-tagline` berisi garis kuning + teks uppercase `Rumah Berani Riset dan
Inovasi Daerah`. Aturan `.hero-intro` dihapus dan digantikan `.hero-tagline`
(garis kuning 56px desktop/36px mobile). CTA dan data portal tetap. Verifikasi:
`npm run lint` bersih dan build Vite sukses (1925 modul).

- Hero memakai heading `Selamat Datang di Rumah BRIDA` dan tagline institusi.
  Overlay terdiri dari gradient navy berlapis
  di atas foto gedung asli, bukan warna rata. CTA memiliki dua fungsi berbeda:
  `Jelajahi Rumah BRIDA` menggulir ke akses layanan, sedangkan `Berita terbaru`
  menuju berita; keduanya bukan duplikasi tautan Info Publik.
- Ringkasan data di sisi hero memanggil endpoint yang sudah ada:
  `/research-proposals?status=submitted&per_page=1` memakai
  `pagination.total`, sedangkan `/innovations` memakai `total`. Saat request
  gagal atau masih dimuat, UI menampilkan em dash dan tidak mengarang angka.
- Akses cepat menjadi surface mengambang berisi tiga tujuan publik yang unik:
  Hasil Riset, Dokumen Inovasi, dan Berita & Kegiatan. Desktop memakai intro
  210px dan tiga kartu ringkas; mobile menjadi daftar vertikal. Hover naik 3px,
  ikon berubah kuning, dan panah bergerak ke kanan atas.
- Section `Pengetahuan yang bergerak menjadi dampak` menjelaskan peran Rumah
  BRIDA dan alur Riset, Kolaborasi, Implementasi. Ketiga langkah bersifat
  informatif, bukan CTA tambahan, sehingga Beranda tidak mengulang tautan yang
  sama di banyak tempat.
- Berita tetap mengambil tepat tiga publikasi terbaru untuk preview, sedangkan
  arsip lengkap tetap ada di `/berita`. Artikel pertama menjadi featured story
  bergambar penuh dengan overlay; dua artikel lain menjadi pendamping ringkas.
  Konten uji tidak di-hardcode oleh frontend dan tetap berasal dari database.
- CTA penutup hanya untuk SP4N LAPOR dan berada sebelum footer. Footer tetap
  ringkas tiga kolom; copyright menjadi `BRIDA Provinsi Sulawesi Tengah`.
- Breakpoint 960px dan 760px mengubah hero, data, akses cepat, alur riset, berita,
  serta CTA menjadi susunan yang sesuai layar kecil. `prefers-reduced-motion`
  mematikan drift, entrance, smooth scroll, zoom, dan transform hover baru.

Verifikasi: `npm run lint` bersih dan `npm run build` sukses (1923 modul).
Chrome headless memeriksa halaman penuh 1440x3000 serta state light/dark setelah
animasi selesai; tidak ada overlap pada hero, akses cepat, section editorial,
berita, CTA penutup, atau footer.

## 12J. Submenu dan Route Lomba 26 September 2026

Catatan historis: penghapusan item `Daftar Lomba` saat refactor 12L tidak lagi
berlaku. Sejak 29 September 2026, item kembali tampil khusus admin/superadmin
dan halaman sudah terhubung ke backend lomba.

- Menu `Lomba` sekarang selalu berupa trigger submenu. Publik melihat
  `Pendaftaran` menuju `/lomba/pendaftaran`; admin juga melihat `Daftar Lomba`
  menuju `/admin/lomba`. Filter dilakukan pada level `subitem.adminOnly`, bukan
  menyembunyikan seluruh menu Lomba.
- `getActiveMenu()` mengaktifkan indikator Lomba untuk `/lomba`, seluruh
  `/lomba/...`, dan `/admin/lomba`. Perilaku klik, Escape, menu mobile, dan
  penutupan submenu tetap memakai mekanisme bersama di `Header.jsx`.
- `CompetitionRegistrationPage.jsx` menampilkan lomba dari API publik beserta
  periode, jenis peserta, status, dan tautan Juknis. `AdminCompetitionsPage.jsx`
  menyediakan form tambah/edit, pencarian, filter status, pagination, serta
  dialog hapus; tamu atau non-admin tidak dapat membuka workspace.

Verifikasi: `npm run lint` bersih dan `npm run build` sukses (1925 modul).
Chrome headless memeriksa `/lomba/pendaftaran` pada 1440x1000 dan guard tamu
`/admin/lomba` pada 1440x700; layout, indikator aktif, dan pesan akses tampil
tanpa overlap.

### Penyesuaian akses Lomba di Beranda

Setelah route pendaftaran publik ditambahkan, area Akses Cepat Beranda berisi
empat tujuan: Hasil Riset, Dokumen Inovasi, Pendaftaran Lomba, serta Berita &
Kegiatan. `Pendaftaran Lomba` memakai ikon `Trophy` dan menuju langsung ke
`/lomba/pendaftaran`; tidak ditambahkan sebagai CTA ketiga di hero supaya
hierarki aksi utama tetap ringkas. Footer bagian Layanan juga memuat tautan ini.

Grid akses memakai empat kolom pada desktop dan dua kolom pada <=960px,
termasuk susunan 2x2 pada mobile 390px. Hanya layar <=360px yang kembali satu
kolom. Ukuran ikon 38-40px dan tipografi kartu sedikit dipadatkan agar empat
tujuan tetap terbaca tanpa overflow. Verifikasi `npm run lint` dan
`npm run build` sukses (1925 modul); screenshot Chrome headless 1440x1000 dan
900x1000 menunjukkan susunan 4 kolom dan 2x2 tanpa overlap.

### Perbaikan teks submenu mobile

Aturan lama pada breakpoint <=760px pernah memakai `.submenu span { display:
none; }`. Setelah submenu memakai struktur rich berisi `.subm-text`,
`.subm-title`, dan `.subm-desc`, selector tersebut menyembunyikan seluruh teks
dan hanya menyisakan baris tautan kosong. Selector desktop/mobile sekarang
dibatasi menjadi `.submenu > span`, sehingga hanya span langsung dari markup
submenu lama yang terpengaruh. Jangan mengembalikannya ke selector descendant;
semua submenu rich Riset, Inovasi, Info Publik, dan Lomba bergantung pada span
bersarang. `npm run lint` dan `npm run build` sukses (1925 modul).

## 12K. Refinement Beranda 27 September 2026

Refinement ini mempertahankan struktur civic-editorial 12I dan hanya
meningkatkan hierarki, ritme, motion, serta ketahanan responsifnya.

- Hero memakai heading dua baris `Selamat Datang` / `di Rumah BRIDA` dengan
  lebar maksimal 620px dan line-height 1.04. Tagline tetap uppercase tetapi
  tracking diringankan. Overlay mendapat radial light statis di kanan atas;
  drift background dan entrance fade dihapus supaya motion hanya muncul pada
  interaksi yang memiliki fungsi.
- `Data portal` tetap mengambil total dinamis dari API, disusun sebagai satu
  komponen dengan divider putih transparan. Jangan mengganti nilai API dengan
  angka contoh atau hardcode.
- Token radius `--radius-sm/md/lg`, shadow `--shadow-sm/md/floating`, dan token
  permukaan Beranda memiliki pasangan light/dark di `App.css`. Akses Cepat
  memakai radius 16px untuk shell, radius 12px untuk item, hover naik 2px, dan
  panah bergerak horizontal 3px tanpa glow atau perubahan warna kuning penuh.
- Copy pengantar dibatasi 580px dengan line-height 1.75. Nomor alur 01/02/03
  memakai `--home-sequence` agar sedikit lebih terlihat di kedua tema.
- Area berita memakai `--home-muted-bg`; featured story radius 10px, overlay
  transparan-ke-navy, dan zoom gambar hanya 1.015 selama 600ms. Berita tanpa
  gambar menampilkan placeholder brand Rumah BRIDA, bukan ilustrasi atau foto
  palsu. Gambar utama eager/high priority, gambar pendamping lazy.
- Link teks Berita memakai underline yang tumbuh dari kiri dan perpindahan
  panah 3px. CTA SP4N LAPOR mendapat radial blue statis yang sangat tipis;
  aksen kuning tetap dibatasi untuk kicker, garis kecil, dan tindakan utama.
- Mobile 390px mempertahankan urutan hero: kicker, heading, tagline, dua CTA,
  lalu Data Portal dua kolom. Akses Cepat menjadi 2x2; <=360px menjadi satu
  kolom. Tidak ada horizontal overflow pada seluruh viewport audit.

Verifikasi: lint bersih dan build Vite sukses (1925 modul). Chrome headless
memeriksa halaman penuh pada 1440x1000 light/dark, 1024x768, 768x1024,
820x1180, serta 390x844 light/dark. `scrollWidth` sama dengan lebar viewport
di semua ukuran dan tidak ditemukan overlap atau clipping.

### Featured news aman untuk poster

Featured news tidak lagi menempatkan metadata, judul, ringkasan, dan tautan di
atas gambar. Gambar berada di bagian atas dengan `object-fit: contain`, lalu
seluruh informasi tampil di bawahnya. Keputusan ini disengaja karena admin
dapat mengunggah poster yang sudah berisi teks; jangan mengembalikan overlay
tanpa mekanisme klasifikasi foto/poster yang dapat diandalkan.

Kolom berita memakai rasio sekitar 56/44 agar headline pendamping tidak terlalu
cepat wrap. Berita tanpa gambar memakai placeholder editorial `Rumah BRIDA /
Publikasi` dengan pola grid tipis. Error pemuatan gambar juga berpindah ke
placeholder yang sama melalui `onError`, sehingga URL gambar yang rusak tidak
meninggalkan bidang kosong. Verifikasi light/dark pada 1440px dan 390px tidak
menemukan horizontal overflow; lint dan build Vite tetap lulus.

### Thumbnail landscape homepage

Berita mendukung `homepage_thumbnail` opsional yang terpisah dari `image` dan
`secondary_image`. Form `/admin/berita` menyarankan rasio 16:9 minimal
1200x675px. API mengembalikan `homepage_thumbnail_url`; `NewsSection.jsx`
memakainya lebih dulu dengan `object-fit: cover`, lalu fallback ke `image_url`
dengan `object-fit: contain` agar poster portrait lama tetap utuh. Bila kedua
URL gagal atau kosong, placeholder editorial digunakan.

Migration `2026_09_27_000000_add_homepage_thumbnail_to_news_table.php` menambah
kolom nullable dan sudah diterapkan pada database development. Angka Data
Portal dinaikkan menjadi 38px desktop/31px mobile dan separator menjadi sedikit
lebih tegas tanpa mengubah sumber total API. Verifikasi: 18 feature test berita
(101 assertion), lint, dan build Vite lulus; visual 1440px light serta 390px
dark tidak memiliki horizontal overflow.

### Motion hero dan penghitung statistik

Keputusan terbaru pemilik mengembalikan entrance animation hanya untuk konten
hero. Kicker, heading, tagline, CTA, lalu Data Portal memakai fade-up 12px
sekali saat halaman dimuat, durasi 560ms dengan stagger 60-70ms. Background
hero tetap statis: jangan mengembalikan drift, parallax, atau animasi berulang.

Angka Hasil Riset dan Inovasi Daerah dihitung dari 0 menuju total API selama
800ms memakai easing keluar. Nilai akhir tidak di-hardcode. Komponen
`AnimatedStat` langsung menampilkan nilai akhir dan CSS meniadakan entrance
saat `prefers-reduced-motion: reduce`. Audit Playwright dengan total simulasi
148/36 memastikan nilai akhir tepat dan transform hero selesai pada posisi
normal.

## 12L. Autentikasi Admin dan Navigasi Publik 27 September 2026

Bagian ini menggantikan perilaku autentikasi/navigasi lama pada 12F. Situs
publik tidak lagi mempunyai tombol Masuk, registrasi, avatar tamu, atau menu
operasional Riset/Inovasi. Navbar admin menambahkan dua menu `adminOnly`:
Riset (Proposal Riset dan Hasil Riset) serta Inovasi (Input Inovasi dan Info
Inovasi). Identitas admin muncul sebagai avatar di samping Theme Toggle, dengan
dropdown identitas, `Buka Panel Admin`, dan `Keluar`. Mobile memakai filter role
yang sama. Footer memiliki tautan `Login Admin` yang sengaja dibuat subtle.

Route baru `/admin/login` adalah satu-satunya halaman login dan route `/masuk`
hanya redirect kompatibilitas. `/admin` menyediakan panel sederhana menuju
Kelola Berita, Kelola Inovasi, dan Kelola Lomba. Semua `/admin/...`
dijaga terpusat di `App.jsx`; tamu/non-admin menuju login dan admin yang sudah
masuk tidak dapat kembali ke form login. Backend menghapus route register,
menolak login role non-admin sebelum token dibuat, dan melindungi group API
admin dengan middleware `EnsureUserIsAdmin` selain policy yang sudah ada.

Dependency legacy yang sengaja tetap ada:

- role `researcher`, record user lama, `research_proposals.user_id`, status
  draft/submitted, relasi inovasi ke pemilik, dan personal access token tidak
  dimigrasikan atau dihapus;
- policy view/update/delete pemilik, endpoint proposal/inovasi lama, tabel
  Draft Saya yang kini berada di halaman Hasil Riset, serta komponen form/detail
  tetap berada di codebase;
- token researcher yang pernah diterbitkan tetap dibatasi policy lama sampai
  token tersebut dicabut. Tidak ada UI atau endpoint register/login baru untuk
  menerbitkan sesi researcher;
- akibat refactor, pengajuan proposal, tabel Draft Saya, input/edit inovasi, dan
  halaman pengelolaan terkait tidak lagi dapat dimulai oleh peneliti dari situs
  publik. Produk perlu keputusan migrasi terpisah jika alur peneliti akan
  diaktifkan kembali;
- `/admin/lomba` tetap dijaga sebagai route legacy, tetapi tidak ditampilkan di
  panel karena modul data/API lomba belum tersedia.

Akun admin dibuat aman melalui `php artisan admin:create`. Verifikasi akhir:
Pint lulus; seluruh backend 59 test/344 assertion lulus; `route:list --path=api`
menampilkan 24 route tanpa register; frontend lint dan build Vite (1926 modul)
lulus; 8 unit/regression test frontend lulus. Audit Chrome headless memeriksa
login 1440px dan 390px dalam light/dark, redirect tamu, navbar/footer publik,
dashboard admin, menu mobile, dan horizontal overflow; seluruh pemeriksaan
lulus.

Catatan historis: batas role tunggal `admin` pada bagian 12L ini telah
digantikan oleh implementasi superadmin pada 12M. Ketentuan situs publik dan
penonaktifan registrasi tetap berlaku.

## 12M. Superadmin dan Kelola Administrator 27 September 2026

Sistem memiliki tiga nilai role: `superadmin`, `admin`, dan `researcher`
legacy. `superadmin` mewarisi seluruh akses operasional admin. Helper bersama
`User::isAdministrator()` di backend dan `isAdministrator()` di
`frontend/src/utils/auth.js` wajib dipakai untuk akses operasional; jangan
mengulang pemeriksaan `role === 'admin'` di modul lain. Pemeriksaan role tepat
`admin` hanya digunakan saat memastikan target akun boleh dikelola.

Route `/admin/administrators` dan API berikut khusus superadmin:

| Method | Endpoint | Fungsi |
|---|---|---|
| GET | `/api/admin/administrators` | Daftar admin dan superadmin; researcher tidak disertakan |
| POST | `/api/admin/administrators` | Membuat akun dengan role admin |
| PUT | `/api/admin/administrators/{id}` | Mengubah nama dan email admin |
| PATCH | `/api/admin/administrators/{id}/password` | Reset password dan mencabut seluruh token admin |
| PATCH | `/api/admin/administrators/{id}/status` | Mengaktifkan/nonaktifkan admin; nonaktif mencabut token |

UI menampilkan tabel nama, email, role, status, tanggal dibuat, dan aksi.
Superadmin ditampilkan read-only dan tidak dapat diedit, di-reset, atau
dinonaktifkan dari web. Form web tidak mempunyai pemilih role dan backend selalu
memaksa akun baru menjadi `admin`. Superadmin pertama/berikutnya hanya dibuat
melalui `php artisan admin:create-superadmin`. Perlindungan backend tetap wajib
meski tombol/route sudah disembunyikan dari admin biasa.

Migration `2026_09_27_120000_add_is_active_to_users_table.php` menambah
`users.is_active` secara non-destruktif dengan default `true`. Middleware
`active` menolak token akun nonaktif. Login juga menolak akun tersebut; logout
tetap boleh dipanggil agar sesi lokal dapat dibersihkan. Rate limiter
`administrator-write` membatasi API pengelolaan akun menjadi 10 request per
menit per user/IP.

Verifikasi implementasi awal superadmin: migrasi sudah diterapkan pada database
development; seluruh test, lint, dan build pada saat itu lulus. Angka verifikasi
terkini dicatat pada bagian perubahan terbaru setelah bagian ini.

## 12N. Penghapusan Verifikasi Proposal 27 September 2026

Fitur verifikasi proposal telah dihapus sepenuhnya dari permukaan aplikasi.
Kartu `Verifikasi Proposal` tidak ada di panel admin, route frontend
`/admin/proposal` tidak tersedia, dan file `AdminResearchProposalsPage.jsx`
dihapus. Detail proposal hanya menampilkan status `Draft` atau `Terkirim` serta
tidak lagi menampilkan status verifikasi maupun catatan admin.

Endpoint `GET /api/admin/research-proposals` dan
`PATCH /api/admin/research-proposals/{id}/verification` juga telah dihapus;
keduanya harus menghasilkan 404. Method controller, policy `review`, dan flag
respons `can_review` ikut dihapus. Kolom database legacy tetap dipertahankan
secara pasif seperti dijelaskan pada bagian 8.

URL lama `/admin/proposal` diarahkan kembali ke `/admin`. Helper `Redirect` di
`App.jsx` menjadwalkan `replaceState` dan event `popstate` setelah mount agar
navigasi langsung tidak berhenti pada teks `Mengalihkan...`. Verifikasi akhir:
70 test backend/387 assertion, 11 test frontend, Pint, ESLint, dan build Vite
lulus; audit browser memastikan panel admin berisi tepat tiga modul operasional.

### Pemulihan submenu Daftar Lomba 29 September 2026

Menu `Lomba` memiliki `Pendaftaran` untuk semua pengguna dan `Daftar Lomba`
menuju `/admin/lomba` khusus admin/superadmin. `Header.jsx` menyaring
`visibleSubmenu` pada level subitem melalui flag `adminOnly`; jangan memindahkan
flag itu ke menu Lomba induk karena akan menyembunyikan Pendaftaran dari publik.

### CRUD Daftar Lomba 29 September 2026

`/admin/lomba` kini bukan shell. Admin/superadmin dapat mengisi kode unik, nama,
deskripsi, tanggal pembukaan dan penutupan, status Buka/Tutup, jenis peserta,
serta Juknis PDF. Halaman mendukung edit tanpa wajib mengganti Juknis, hapus
dengan `DeleteCompetitionModal`, pencarian, filter status, dan pagination.

Halaman publik `/lomba/pendaftaran` membaca sumber data yang sama dan
menampilkan Juknis melalui endpoint streaming privat. Migration competitions
sudah dijalankan pada database development. `CompetitionApiTest` mencakup
akses publik/admin, validasi, create, update file, delete, stream Juknis,
keunikan kode, superadmin, serta counts.

Verifikasi akhir: backend 76 test/434 assertion dan Pint lulus; frontend 15
test, ESLint, dan build Vite (1928 modul) lulus. Audit Chrome headless dengan
fixture API pada viewport 1440px dan 390px memastikan delapan field form,
kartu admin/publik, serta tautan Juknis tampil tanpa overflow horizontal.

### Form Pendaftaran Peserta Lomba 29 September 2026

`/lomba/pendaftaran` kini memuat form publik dua bagian. `Pilihan Lomba`
memiliki dropdown Jenis Lomba dan Nama Lomba; nama hanya memuat lomba aktif
dari jenis terpilih. `Pendaftaran` memiliki Nama, NIK, Alamat, dan Nama Produk.
Tombol Daftar pada kartu lomba aktif memilih lomba dan menggulir ke form.

Backend menyimpan data pada `competition_registrations`. Validasi server
mewajibkan NIK 16 digit, mencegah NIK ganda per lomba, dan memastikan status
serta periode lomba masih aktif. Migration pendaftar sudah dijalankan pada
database development. Belum ada tampilan admin untuk membaca data peserta.

Verifikasi akhir setelah fitur ini: backend 80 test/459 assertion dan Pint
lulus; frontend 16 test, ESLint, dan build Vite (1928 modul) lulus. Audit
Chrome headless pada 1440px dan 390px berhasil mengisi enam kontrol form,
mengirim payload, menerima pesan sukses, dan tidak menemukan overflow
horizontal.

### Penyesuaian Urusan Pemerintahan Inovasi 30 September 2026

Pada form Bentuk Inovasi, opsi urusan utama `Pelayanan Umum dan Tata Ruang`
diganti menjadi `Pekerjaan Umum dan Tata Ruang`. Dropdown `Bentuk Inovasi Daerah`
dan `Urusan Pemerintahan Utama` mempertahankan posisi serta struktur field yang
sama. Saat opsi `Inovasi Daerah Lainnya` atau `Urusan Pemerintahan Lainnya`
dipilih, field terkait berubah menjadi input teks di tempat yang sama; ikon
panah tetap di dalam field dan dapat mengembalikan daftar pilihan. Tidak ada
kolom tambahan.

Nilai bebas disimpan langsung pada `innovations.innovation_type` atau
`innovations.government_affair`, divalidasi sebagai teks maksimal 255 karakter,
dan dimuat kembali sebagai input teks saat edit. Record lama yang berisi nilai
custom atau label generik `Lainnya` juga dapat langsung diedit. Tidak ada
migration atau perubahan struktur database.

## 12O. Integrasi Draft dan Penyempurnaan Form 6 Oktober 2026

- Draft dan proposal terkirim kini dikelola dalam dua tabel pada
  `ResearchResultsPage.jsx`. Draft hanya dimuat untuk sesi yang sudah masuk;
  pencarian dipakai bersama, tetapi pagination dan state loading/error tiap
  tabel terpisah. Route lama `/riset/draft` tetap mengarahkan ke `#draft` pada
  `/riset/hasil`.
- Tabel draft menyediakan pratinjau PDF, detail, edit, dan hapus melalui
  `DeleteProposalModal`; tabel terkirim mempertahankan aksi sesuai
  `can_manage`. Penghapusan memuat ulang daftar. Perubahan ini menghapus
  `ResearchDraftsPage.jsx`, bukan data atau endpoint draft.
- Form proposal menyediakan pilihan institusi yang sudah dikenal dan opsi
  `Institusi Lainnya` untuk memasukkan nama sendiri (maksimal 180 karakter).
  Nilai institusi lama yang tidak ada di daftar tetap dapat diedit. Draft dapat
  disimpan meski belum lengkap; pengiriman tetap divalidasi sebelum ringkasan
  tinjauan dan konfirmasi.
- Setelah penyimpanan, form menampilkan aksi untuk memulai proposal lain atau
  kembali ke daftar yang sesuai. Mengirim draft yang sedang diedit kembali ke
  Hasil Riset dengan notifikasi sukses; edit mempertahankan PDF lama bila
  berkas baru tidak dipilih.
- Form inovasi mempertahankan nilai pilihan bebas saat edit, termasuk data
  lama dengan label generik `Lainnya`. Label wajib/opsional serta petunjuk
  form admin lomba, berita, dan pendaftaran peserta diselaraskan.
- Optimasi gambar berita memakai GD bila tersedia dan hanya memilih hasil WebP
  bila encoding didukung serta ukuran hasil lebih kecil. Jika GD atau dukungan
  WebP tidak tersedia, gambar asli tetap disimpan.

Verifikasi: ESLint lulus; 20 test frontend lulus; build Vite sukses (1927
modul); PHPUnit lulus dengan 79 test dan 460 assertion, 2 test diskip; Pint
lulus untuk `NewsController.php`. PHPUnit dijalankan langsung dengan ekstensi
SQLite XAMPP karena runtime PHP default belum memuat `pdo_sqlite`.

## 12P. Redesign Login Admin 9 Oktober 2026

`/admin/login` didesain ulang dari kartu terpusat menjadi split layout dua panel
menggunakan pertimbangan skill `ui-ux-pro-max` (pattern Enterprise Gateway,
checklist aksesibilitas) dan `taste-skill` (trust-first public-sector, variance 3,
motion 2, split-screen anti-center). Logika autentikasi, endpoint, pesan error,
rate limiter, dan guard `App.jsx` tidak berubah; hanya struktur JSX dan CSS.

- `LoginPage.jsx` kini memakai `.admin-login-layout` dua kolom: panel kiri
  `.admin-login-aside` (navy editorial dengan `Background.jpeg` opacity 16%,
  kicker Portal Resmi bergaris kuning, judul Selamat Datang/di Rumah BRIDA,
  tagline akses administrator, dan catatan sistem sesi terenkripsi dengan ikon
  Fingerprint) dan panel kanan `.admin-login-card` berisi form.
- Form memakai `<label htmlFor>` terpisah di atas input tanpa placeholder
  (bukan label membungkus input), `id` login-email/login-password,
  `aria-invalid` plus `aria-describedby` ke elemen error, `autoFocus` email,
  toggle tampil/sembunyi kata sandi tetap ada, dan tombol Masuk di atas fold.
- CSS di `ServiceDesign.css` menggantikan `.admin-login-shell` dengan
  `.admin-login-layout/.admin-login-aside/.admin-login-card`. Panel aside
  SENGJAJA memakai warna navy literal `#071b35/#0b2347/#123156` dan amber
  literal `#f0c05a`, bukan `var(--navy)`/`var(--accent-amber-ink)`, karena
  token tersebut berperan terang di dark mode (presedan footer). Panel kanan
  tetap token tema sehingga dark mode otomatis.
- Mobile <=760px menjadi satu kolom: aside di atas, card di bawah. Judul aside
  25px, heading card 23px.
- Audit Chrome headless (Playwright, sementara, sudah dihapus): tanpa overflow
  horizontal pada 1440/390 light+dark, judul panel tampil, label di atas input,
  tanpa placeholder, autoFocus email, dan toggle kata sandi ada. Perbaikan
  pasca-audit: aside awalnya memakai var(--navy) yang membuat panel terang di
  dark dan teks putih tidak terbaca; diganti navy literal lalu diverifikasi ulang.
- Verifikasi: ESLint bersih, build Vite sukses (1927 modul).
- Penyempurnaan visual atas umpan balik pemilik bahwa panel form terasa
datar: garis aksen kuning 3px di tepi atas kartu, mark shield dengan gradien
amber dan inset highlight, input memperoleh state hover, tombol Masuk memakai
gradien halus + shadow lembut + panah yang bergeser saat hover, serta baris
`admin-login-modules` berisi empat chip modul (Berita, Riset, Inovasi, Lomba)
dengan ikon lucide di bawah pemisah border. Chip memakai `border-soft`,
`text-faint`, dan `accent-amber-ink` agar aman di dark mode. Audit ulang
light/dark 1440px dan 390px: tanpa overflow, empat chip tampil di kedua tema.
Laporan error lint sementara (`Fingerprint` undefined) muncul akibat penggantian
baris import dan sudah diperbaiki; lint akhir exit 0.


## 12Q. Perapian Form Riset dan Inovasi 9 Oktober 2026

Perapian visual halaman Proposal Riset (`/riset/proposal`) dan Input Inovasi
(`/inovasi/input`) diterapkan sebagai blok CSS terpisah di akhir `App.css`
(pola sama dengan 12C), dengan mempertahankan identitas navy-putih-kuning,
token light/dark, struktur form, alur draft/kirim, dan aksesibilitas. Tidak
ada perubahan JSX struktural, endpoint, atau migration.

- Radius kontrol input/select/textarea kedua form disamakan ke 8px
  (sebelumnya riset 10px dan inovasi 6px sehingga tidak serasi), ditambah
  state hover border halus (`--input-border-strong`) saat tidak fokus.
- Nomor bagian (`riset-section-num`/`inovasi-section-num`) berubah dari kotak
  berlatar `--bg-soft` menjadi outline 1.5px `--border-strong` dengan angka
  lebih kecil agar lebih tenang.
- Section lebih lega (padding 30px 34px, mobile 24px 20px) dan card form
  memakai `--shadow-sm` yang lebih lembut.
- Upload drop zone lebih tenang: latar transparan, border dashed
  `--border-strong`, ikon 22px; hover/drag kuning (`--amber-tint-soft`)
  dipertahankan sebagai sinyal interaksi.
- File chip lebih ringan (border `--border-input`, radius 8px) dan timeline
  inovasi lebih redup (`--border-input` saat kosong, kuning saat terisi).
- Sidebar langkah inovasi memakai `--shadow-sm` dan border `--border-input`.
- Lint lama `progressPercent` tak terpakai di `InovasiInputPage.jsx`
  dihapus; `npm run lint` bersih dan build Vite sukses (1927 modul).

## 12R. Redesign Soft & Friendly Input Inovasi dan Proposal Riset 9 Oktober 2026

Redesign kedua form layanan (Proposal Riset `/riset/proposal` dan Input
Inovasi `/inovasi/input`) dengan arah Soft & Friendly / trust-first
minimalism (variance 3, motion 5, density 3) berdasarkan skill
`ui-ux-pro-max`. Identitas navy-putih-kuning, token light/dark, struktur
form, alur draft/kirim, validasi, upload PDF, dan aksesibilitas
dipertahankan. Tidak ada perubahan JSX struktural, endpoint, atau migration.
Form tetap satu halaman dengan progressive disclosure, bukan wizard,
karena sidebar langkah sticky inovasi dan FormProgress riset sudah
menyediakan navigasi antar-bagian tanpa risiko kehilangan state.

- CSS perapian ditulis sebagai blok terpisah di akhir `App.css`
  (`Redesign Input Inovasi` + `Perapian form riset`), pola sama dengan 12C.
  Blok 12Q yang lama dihapus karena digantikan blok ini; aturan bersama
  lainnya tidak disentuh.
- Halaman memakai entrance halus (`form-page-enter`, fade-up 12px, 480ms)
  sekali saat dimuat; `prefers-reduced-motion: reduce` mematikannya.
- Section form lebih tenang: header kini rata kiri (bukan rata tengah),
  nomor bagian outline `--border-strong`, judul 17px, dan divider memakai
  `--border-soft`. Padding section 30px 34px (mobile 24px 20px).
- Kontrol input/select/textarea kedua form seragam radius 8px dengan hover
  border `--input-border-strong` dan focus ring token yang sudah ada.
- Sidebar langkah inovasi lebih ringan: `--shadow-sm`, border
  `--border-input`, hover `--surface-hover`; badge aktif tetap kuning,
  done tetap hijau.
- Timeline inovasi lebih redup (`--border-input` kosong, kuning saat
  terisi) dan file chip memakai radius 8px dengan border `--border-input`.
- Drop zone upload: latar transparan, border dashed `--border-strong`,
  hover/drag kuning `--amber-tint-soft` dipertahankan sebagai sinyal
  interaksi.
- Footer bar form memakai `--bg-soft` dengan border-top halus; tombol
  primer/sekunder mengikuti token `--btn-primary-*` sehingga aman di
  dark mode.
- Struktur file App.css sempat rusak akibat sisipan berbasis nomor baris
  (rule `.site-shell` kehilangan penutup dan komentar 12Q terstranding);
  telah dinormalisasi ulang — jumlah braces seimbang 977/977 dan parser
  CSS bersih.

Verifikasi: `npm run lint` bersih dan build Vite sukses (1927 modul).
Audit Chrome headless (sementara, skrip sudah dihapus) pada `/riset/proposal`
dan `/inovasi/input` viewport 1440px dan 390px dalam light/dark: entrance
tampil, section header rata kiri, sidebar langkah sticky, timeline, upload,
tombol, tanpa overflow horizontal, dan reduced-motion mematikan entrance.
Tidak ada pengiriman data uji ke database pengguna.

## 12S. Wizard Input Inovasi 9 Oktober 2026

Perombakan struktural halaman Input/Edit Inovasi berdasarkan umpan balik bahwa
redesign 12R masih terlalu ramai: halaman kini menjadi **wizard empat tahap**
(Informasi Utama, Bentuk Inovasi, Timeline, Berkas Pendukung) — hanya satu
tahap tampil pada satu waktu. Arah desain premium-minimal mengikuti
`ui-ux-pro-max` (pola fokus tunggal, aksesibilitas ketat) yang diterjemahkan
ke token navy-putih-emas existing; tanpa dependency atau aset baru.

- `InovasiInputPage.jsx` ditulis ulang: sidebar langkah sticky, panel
  `FormProgress`, IntersectionObserver, dan footer bar lama dihapus. Diganti
  navigasi tahap `.wiz-steps` (status aktif navy solid, selesai checkmark hijau,
  `aria-current="step"`, klik bebas untuk kembali ke tahap sebelumnya),
  progress bar ringkas dengan catatan "Tahap X dari 4 — N dari 5 data wajib
  terisi", dan footer `.wiz-footer` konsisten: `Kembali` (kiri) + `Lanjutkan`
  atau `Tinjau Inovasi` pada tahap akhir (kanan).
- Seluruh logika dipertahankan: state `form` tunggal (data tidak hilang saat
  pindah tahap), `updateField`, `validateFieldOnBlur`, opsi lainnya
  (ketik nilai custom), `PdfUploadField`, `SubmissionReview`, edit mode
  `_method=PUT`, payload, endpoint, dan layar selesai.
- Validasi per-tahap: `Lanjutkan` memvalidasi hanya field tahap aktif dan
  memblokir dengan fokus ke field bermasalah; `requestReview` tetap memvalidasi
  seluruh form lalu melompat (`jumpToErrorStep`) ke tahap pertama yang berisi
  kesalahan, kemudian memfokus field-nya. Fokus pindah ke heading tahap
  (`tabIndex=-1`) setiap pergantian tahap untuk screen reader.
- CSS blok baru `Wizard Input Inovasi (12S)` di akhir `App.css` (scoped
  `.inovasi-wizard-page`/`.inovasi-wizard`): panel 760px, langkah 30px dengan
  konektor, entrance `wiz-panel-in` 240ms, transisi 200-260ms, token light/dark;
  di mobile <=760px label tahap nonaktif disembunyikan dan yang aktif tetap
  tampak. Entrance, hover, dan gulir tahap menghormati
  `prefers-reduced-motion`.
- Komponen `FormProgress` tidak lagi dipakai halaman ini (tetap tersedia untuk
  halaman lain; dibersihkan bila Proposal Riset juga di-wizard-kan).
- Test `tests/inovasi-wizard.test.mjs` (7 test) menjaga struktur wizard,
  larangan komponen lama, validasi/kembali, reduced-motion, dan payload/review,
  termasuk keseragaman grid tahap Timeline (lihat subbagian di bawah).
  Regression test login di `auth-navigation.test.mjs` disesuaikan dengan copy
  redesign 12P (`Masuk ke akun`; asersi teks panel lama dibuang).

Verifikasi: ESLint bersih, build Vite sukses (1927 modul), 27 unit/regression
test frontend lulus, brace CSS seimbang. Audit Chrome headless via CDP dengan
fixture API (skrip sementara, sudah dihapus): 13/13 lulus pada 1440px light/dark
dan 390px — satu tahap aktif, validasi per-tahap, fokus error, data terjaga
saat kembali, dialog review terbuka, dark mode, dan tanpa overflow horizontal.
Tidak ada penulisan ke database pengguna (POST di-mock). Wizard perlu dicek
sekali di browser interaktif dengan backend nyata sebelum merge.


### Penyesuaian tahap Timeline dengan grid form bersama 9 Oktober 2026

Tahap Timeline (tahap indeks 2) sebelumnya memakai kontainer sendiri
`.inovio-timeline-fields` dengan grid tiga kolom rapat (`gap: 20px`), sehingga
lebar field, jarak antar-field, dan ritme labelnya berbeda dari Informasi Utama
dan Bentuk Inovasi yang memakai `.inovasi-grid2`.

- Markup Timeline kini memakai kontainer bersama `.inovasi-grid2 wiz-timeline`.
  Kelas dasar `.inovasi-grid2` (dua kolom, `gap: 22px 20px`) membuat lebar field,
  gap, tinggi kontrol, radius, tipografi label, ikon `CalendarDays`, serta state
  hover/focus/invalid identik dengan tahap lain. Field ketiga otomatis mengalir
  ke baris kedua sehingga tinggi panel tetap seimbang.
- Aturan lama `.inovio-timeline-fields` dihapus dari `App.css` dan digantikan
  blok scoped `.wiz-timeline`. Padding tanggal dikembalikan simetris dengan field
  lain: `padding-left: 38px` (sebelumnya 12px sehingga teks tanggal berpotensi
  menumpuk ikon kalender dekoratif di `left: 13px`) dan `padding-right: 14px`.
- Indikator kalender native `::-webkit-calendar-picker-indicator` diberi
  `margin-left: 4px`, opasitas tenang yang naik saat hover/focus, dan transition
  yang dipendekkan pada `prefers-reduced-motion: reduce`.
- Perilaku fungsional tidak berubah: tiga field tetap opsional (`trial_date`,
  `implementation_date`, `ratification_date`), memakai `updateField`, tanpa
  `aria-required`, dan tetap mengikuti `validateFieldOnBlur` yang sama.
- Test `tests/inovasi-wizard.test.mjs` diperbarui dan ditambah test
  "Timeline memakai grid dan gaya field yang sama dengan Informasi Utama" yang
  menjaga jumlah kontainer `.inovasi-grid2`, ketiadaan `inovio-timeline-fields`
  di JSX maupun CSS, dan padding tanggal 38px.

Verifikasi: 7 unit test wizard lulus, ESLint bersih, build Vite sukses (1927
modul). Audit Chrome headless dengan fixture API dan sesi admin di
`sessionStorage` (skrip sementara, sudah dihapus) pada `/inovasi/input`: tahap
Timeline memakai `grid-template-columns` dan `gap: 22px 20px` yang sama dengan
Informasi Utama, tinggi input 46px, radius 8px, padding kiri 38px, ikon di 13px,
tanpa overflow horizontal, dan token light/dark terbaca. Tidak ada pengiriman
data uji ke database pengguna.

## 12T. Wizard Proposal Riset 9 Oktober 2026

Halaman Proposal Riset (`/riset/proposal` dan `/riset/proposal/{id}/edit`)
diubah dari satu form panjang bernavigasi section menjadi wizard empat tahap
agar identik dengan Input Inovasi (12S): Informasi Peneliti, Institusi &
Lokasi, Isi Proposal, dan Berkas Proposal. Tujuannya keseragaman desain dan
perilaku antar kedua form layanan; tidak ada endpoint, payload, migration,
atau aturan validasi backend yang berubah.

- `ResearchProposalPage.jsx` tetap memakai satu state `form` sehingga data tidak
  hilang saat berpindah tahap. Sidebar langkah lama, panel `FormProgress`, dan
  `IntersectionObserver` tidak lagi dipakai di halaman ini.
- Navigasi tahap memakai chrome wizard bersama milik 12S: `.wiz-steps` /
  `.wiz-step` / `.wiz-step-dot` / `.wiz-step-label`, progress bar
  `.wiz-progress` + `.wiz-progress-fill`, catatan kelengkapan
  "Tahap X dari 4 - N dari 8 data wajib terisi", dan `.wiz-footer`. Struktur,
  kelas, serta animasi `wiz-panel-in` DIBAGI dengan Input Inovasi, bukan
  disalin; perubahan chrome wizard harus diuji pada kedua halaman.
- Tahap aktif memakai `aria-current="step"`, heading tahap diberi `tabIndex=-1`
  dan difokuskan setiap pergantian tahap untuk pembaca layar, serta panel
  memakai `aria-labelledby` ke heading tersebut.
- Validasi mengikuti pola 12S: `advanceStep()` hanya memvalidasi field tahap
  aktif dan memblokir dengan `focusFirstError`, sedangkan `requestReview()`
  memvalidasi seluruh form lalu melompat ke tahap pertama yang bermasalah.
- Tujuh field wajib dipakai bersama dari `researchRequiredFields`; PDF tetap
  kondisional (`Boolean(existingPdfName)`), sehingga edit proposal yang sudah
  punya berkas tidak wajib mengunggah ulang.
- Tiga BAB proposal dirender sebagai daftar `.wiz-chapters`; setiap item memakai
  `.wiz-chapter-head` (label + `FieldRequirement` + `.riset-word-badge`
  "N/300 kata") dan `<textarea>` ber-`aria-required` yang memakai ritme field
  grid bersama. Batas 300 kata per BAB dan maksimum 5 MB tetap sama.
- Tahap Berkas memakai `.wiz-file` + `.wiz-file-label` ("Berkas proposal (PDF)")
  di atas `PdfUploadField`, karena komponen upload tidak mencetak label sendiri.
- Footer memuat `Kembali` (kiri) dan, pada semua tahap, `Simpan Draft`; tombol
  kanan berubah menjadi `Tinjau Proposal` pada tahap terakhir. Tombol
  `Simpan Draft` tetap mengirim `action=draft` lewat `submitProposal('draft')`
  dan tidak mengubah status menjadi `submitted`.
- Payload, guard klik ganda (`savingRef`), `_method=PUT` saat edit, alur
  ringkasan `SubmissionReview title="Ringkasan Proposal"`, layar selesai, serta
  perilaku `can_manage` dan policy pemilik lama tidak diubah.
- CSS wizard dipakai bersama di `App.css`; yang ditambahkan khusus adalah
  `.wiz-chapters`, `.wiz-chapter-head`, dan aturan `.inovasi-field textarea`
  (radius 8px, hover `--input-border-strong`, focus ring token, invalid
  `--danger-line`, reduced-motion). Pada <=760px label tahap nonaktif
  disembunyikan, panel memakai padding 24px 18px 20px, dan tombol
  `.wiz-footer-actions` melebar `flex: 1 1 0`.
- Aturan ukuran font kontrol bersama (15px desktop, 16px pada <=760px) memakai
  `.wiz-chapters textarea`, bukan `.riset-chapter textarea`. Kelas
  `.riset-chapter` sudah tidak dipakai markup mana pun sejak 12T karena tiga
  BAB dirender di dalam `.wiz-chapters`; selector lama membuat textarea BAB
  Riset jatuh ke `font-size: 14px` dari `.inovasi-field textarea` sehingga
  tidak serasi dengan input dan select pada tahap lain.
- Regression test baru `tests/riset-wizard.test.mjs` (9 test) menjaga empat
  tahap, ketiadaan komponen lama, dua kontainer `.inovasi-grid2`, kelas chevron
  `inovasi-chevron`, partitur `.wiz-chapters`, label berkas, alur
  `advanceStep`/`requestReview`, payload draft, dan reduced-motion.
- Wrapper halaman wizard Riset hanya memakai `research-page`, sehingga padding
  lama `padding: 72px 20px 92px` dari layout form satu halaman masih berlaku
  dan menyisipkan celah kosong 72px di bawah navbar sebelum judul halaman.
  Aturan `.research-page.inovasi-wizard-page { padding: 0 }` mengembalikannya
  ke 0 pada desktop maupun <=760px karena specificity (0,2,0) mengalahkan
  padding bawaan `.research-page` dan media query-nya. Jangan menambahkan
  kelas `inovasi-page` ke `ResearchProposalPage.jsx` hanya untuk mewarisi
  `.inovasi-page.research-page { padding: 0 }`: aturan `.inovasi-page
  .service-page-header` dan lebar inner 1160px sengaja hanya untuk Inovasi.
  Keadaan loading kedua halaman tetap memakai `<section className="research-page">`
  polos, sehingga pemuatan awal masih memakai padding lama sampai wizard selesai
  dimuat.

Verifikasi: ESLint bersih; build Vite sukses (1926 modul); seluruh 36 unit/
regression test frontend lulus. Audit Chrome headless dengan fixture API dan
sesi admin di `sessionStorage` (skrip sementara, sudah dihapus) pada
`/riset/proposal` memastikan: hanya satu tahap tampil, `wiz-steps` berisi empat
label benar, validasi per-tahap menampilkan `.field-error` dan `aria-invalid`,
data terjaga saat kembali ke tahap sebelumnya, tahap Isi Proposal menampilkan
tiga textarea dan tiga badge kata, tahap Berkas menampilkan label PDF serta
tombol [Kembali, Simpan Draft, Tinjau Proposal], dan paritas gaya terukur
dengan `/inovasi/input` (`gap: 22px 20px`, tinggi kontrol 46px, radius 8px,
padding panel `32px 34px 26px`). Dark mode terbaca (kontras 6.5-13.6:1),
mobile 390px tanpa overflow horizontal (panel padding 24px 18px 20px, hanya
label tahap aktif yang tampil), dan `prefers-reduced-motion` mematikan animasi
panel. Tidak ada penulisan ke database pengguna (POST di-mock). Wizard perlu
dicek sekali di browser interaktif dengan backend nyata sebelum merge.

## 12U. Perbaikan Peringatan Validasi Wizard 10 Oktober 2026

Dua perbaikan pada halaman wizard Inovasi (`/inovasi/input`) dan Riset
(`/riset/proposal`). Tidak ada perubahan endpoint, payload, migration, atau
aturan validasi backend.

- Ini bukan bug: bar progres kuning hanya menghitung kolom WAJIB.
  `innovationRequiredFields` berisi lima kolom, sedangkan tiga tanggal pada
  tahap Timeline (`trial_date`, `implementation_date`, `ratification_date`)
  semuanya opsional. Jadi 100% pada tahap Timeline memang sahih meski belum
  ada tanggal yang diisi. Jangan ubah bar progres agar ikut menghitung tahap
  yang hanya berisi kolom opsional.
- State bocor antar tahap: `advanceStep` pada tahap yang gagal memunculkan
  pesan, lalu `goToStep` tidak pernah membersihkannya sehingga tahap berikutnya
  yang tidak punya field wajib (mis. Timeline) masih menampilkan "Lengkapi data
  wajib pada tahap ini sebelum melanjutkan". Kedua wizard kini memakai
  `goToStep(index, { preserveFeedback = false } = {})` yang menghapus
  `feedback` dan `errors` kecuali dipanggil dengan `preserveFeedback: true`.
  Auto-lompat tetap memakai jalur itu: `requestReview` (Riset) dan
  `jumpToErrorStep` (Inovasi) mengirim `preserveFeedback: true` supaya pesan
  kesalahan milik tahap asal ikut terbawa.
- Kotak peringatan dibuat simetris lewat kelas bersama `.wiz-feedback` yang
  dipakai kedua halaman, menggantikan `.form-feedback` polos. Akar masalah
  tampilan ada di CSS: `.inovasi-page .form-feedback { margin: 24px 34px 0 }`
  meng-inset kotak 34px sehingga terlihat meleset, sedangkan aturan
  `.riset-card .form-feedback` sudah menjadi kode mati karena `.riset-card`
  tidak lagi muncul di markup sejak 12T (panel memakai `.wiz-panel`).
  Aturan `.riset-card .form-feedback` di `App.css` boleh dihapus tanpa efek.
- `.inovasi-wizard-page .wiz-feedback` (specificity 0,2,0, sama dengan
  `.inovasi-page .form-feedback` tetapi ditulis lebih akhir) berlaku untuk
  kedua wizard tanpa menyentuh halaman lain yang memakai `.form-feedback`.
  Kotak sekarang full-width, rata kiri dengan navigasi tahap, bar progres, dan
  panel; padding 13px 16px, radius 10px, border kiri tebal 3px, font 13.5px.
  Warna memakai token semantik (`--danger-*` dan `--success-*`) sehingga tetap
  aman di dark mode.

Verifikasi: audit Chrome headless dengan fixture API (skrip sementara, sudah
dihapus) memakai 24 asersi, seluruhnya lulus pada kedua wizard: satu elemen
peringatan, pesan muncul hanya saat validasi gagal, `left` peringatan sama
dengan panel (14px), lebar penuh (715px desktop dan 362px mobile 390px),
`margin-left: 0px`, dua `.field-error` muncul, panel tidak overflow, dan pesan
hilang saat pindah ke tahap tanpa field wajib. Dark mode 390px kontras teks
8.97:1 setelah latar `rgba(220, 60, 45, 0.14)` dikomposit di atas latar induk
`rgb(14, 22, 38)`; harness lama sempat salah menghitung latar transparan
sebagai warna solid sehingga melaporkan 2.20:1. ESLint bersih, build Vite sukses,
seluruh 36 unit/regression test frontend lulus. Tidak ada penulisan ke database
pengguna (POST di-mock).

Verifikasi tambahan live (10 Oktober 2026): kedua wizard diuji ulang di Chrome
headless lewat CDP terhadap backend Laravel nyata, tanpa mock API dan tanpa
POST/PUT/DELETE, sehingga tidak ada data pengguna yang tersentuh. Sesi
admin disuntikkan ke sessionStorage hanya agar guard App.jsx mengizinkan
rute wizard; token yang dipakai bukan token Sanctum asli. Hasil 36 dari 36
asersi lulus pada /inovasi/input dan /riset/proposal: satu elemen
.wiz-feedback dengan pesan yang benar, left dan lebar identik dengan
.wiz-panel (720px desktop, 362px mobile 390px), margin-left: 0px,
dua .field-error muncul, peringatan tidak menutupi bar progres maupun panel
(tidak ada tumpang tindih), teks peringatan tidak terpotong, isian form tetap
bertahan setelah berpindah tahap, pesan hilang saat pindah tahap, satu tahap
aktif saja, dan tidak ada overflow horizontal di 1021px maupun 390px. Dark mode
terukur >= 5.90:1. Bukti geometri ini adalah pengukuran DOM, bukan
tinjauan mata pada screenshot; alat `view_image` tidak tersedia di
lingkungan ini sehingga screenshot hanya dipakai sebagai artefak.

## 12V. Proporsi Header Halaman Wizard 10 Oktober 2026

Hanya CSS; tidak ada perubahan JSX, endpoint, migration, atau state wizard.
`ServicePageHeader` pada `/inovasi/input` dan `/riset/proposal` terlalu lapang
karena aturan dasarnya dirancang untuk halaman daftar lebar 1100-1160px: padding
vertikal 26/28px dan `margin-bottom` crumb 14px, sementara kolom wizard hanya
760px (Riset `narrow` 820px). Akibatnya tinggi header 181px di 1440px padahal
isinya hanya 126px, dan judul/crumb mulai 20px (Inovasi) atau 50px (Riset) di
sebelah kiri panel wizard karena `.is-narrow` di `ServiceDesign.css` memakai
`max-width: 820px`.

- Blok baru `.inovasi-wizard-page .service-page-header` menurunkan padding
  menjadi `18px 20px 20px`, crumb `margin-bottom` 10px, dan jarak paragraf
  heading 8px. Tinggi header mengikuti isinya, bukan dipaksa lewat
  `min-height`/`height` yang hanya menambah ruang kosong.
- Lebar `.service-page-header-inner` disamakan dengan lebar kolom wizard (760px)
  dikurangi padding horizontal header (2x20px) menjadi 720px, dan ditimpa juga
  untuk varian `.is-narrow`. Sekarang judul, breadcrumb, dan panel wizard mulai
  pada satu garis yang sama (offset 0px).
- Aturan lama `.inovasi-wizard-page .service-page-header-inner { max-width:
  760px; }` dihapus karena justru penyebab misalignment 20px.
- Mobile <=760px memakai `padding: 16px 14px 18px` dan `max-width: none` agar
  tetap mengisi layar sempit.
- Cakupan `.inovasi-wizard-page` tetap hanya dua halaman wizard; header halaman
  daftar lain (26/28px, 1100px) tidak berubah.
- Test penjaga baru di `tests/inovasi-wizard.test.mjs` memastikan padding
  `18px 20px 20px`, `max-width: 720px` untuk inner dan varian `.is-narrow`,
  serta aturan lama 760px tidak kembali diam-diam.

## 12W. Header Wizard Flat Tanpa Ornamen 10 Oktober 2026

Restyle visual `ServicePageHeader` pada kedua wizard menjadi flat dan tenang:
`ServicePageHeader.jsx` kehilangan prop `accent` beserta elemen
`.service-page-header-ornament` dan ikon tile `.service-page-icon`; bar gradien
3px di tepi kiri header juga dihapus. Header kini murni `var(--surface)` +
`border-bottom`, di light maupun dark (via token).

- Prop baru `kicker`: paragraf `.service-page-kicker` (11px/800 uppercase,
  letter-spacing .08em, warna `var(--accent-amber-ink)`) dengan ikon lucide
  14px inline. Riset memakai `kicker="Proposal Riset"` (ikon Microscope),
  Inovasi `kicker="Input Inovasi"` (ikon Lightbulb). Halaman daftar tanpa
  `kicker` tampil persis seperti sebelumnya.
- Chips (`.service-page-chips`) diganti daftar meta polos
  (`.service-page-meta`): 12.5px warna `var(--muted)`, pemisah middot via
  `li + li::before`, tanpa pill/border. Riset: "4 tahap · 8 data wajib ·
  Simpan draft kapan saja"; Inovasi: "4 tahap · 5 data wajib · Estimasi
  5-10 menit". Ikon pada meta mewarisi amber di dark mode via override
  `[data-theme='dark'] .service-page-meta li svg`.
- Gradien `.inovasi-page .service-page-header` di `App.css` dinetralkan ke
  `var(--surface)`.
- Import `ListChecks as StepsIcon` yang tak terpakai dihapus dari kedua
  halaman wizard.

Verifikasi: ESLint bersih; build Vite sukses; 18 test wizard lulus termasuk
test penjaga baru yang memastikan `ornament`, `service-page-icon`,
`service-page-chips`, dan `accent` tidak kembali. Audit visual 1440px/390px
light/dark: kicker kontras >= 4.5:1 (amber ink token), tanpa overflow
horizontal. Padding 12V (18px) dan max-width 720px tetap utuh.

## 12X. Header Wizard Minimalis dengan Motif Tenun Sulteng 10 Oktober 2026

Umpan balik pemilik: header kedua wizard terlalu ramai dan terlalu tinggi.
Semua elemen berlebih dihapus dari pemakaian `ServicePageHeader` pada
`/riset/proposal` dan `/inovasi/input`, lalu header diberi aksen khas
Sulawesi Tengah yang elegan-soft.

- Yang dihapus dari kedua wizard: prop `description` (teks empat tahap),
  meta list `.service-page-meta`, dan chip status "Proposal baru/Draft"
  (`action`). Informasi itu sudah diwakili progress bar wizard
  ("Tahap X dari 4 - N dari M data wajib terisi"). Sisa header: breadcrumb,
  kicker (ikon + label), dan judul.
- Padding header (12V direvisi): `12px 20px 16px` desktop,
  `10px 14px 14px` pada <=760px; crumb margin 8px; kicker margin 4px;
  judul 26px desktop / 22px mobile. `max-width: 720px` TETAP untuk
  inner (semua varian) supaya judul dan panel tetap satu garis.
- Motif tenun Sulawesi Tengah ("kain tenun Sulteng", murni CSS di App.css,
  direvisi menjadi band penuh): `::after` pada
  `.inovasi-wizard-page .service-page-header` menutupi seluruh header dengan
  TIGA lapisan `repeating-linear-gradient`: kisi wajik (45/-45 deg, pitch 9px),
  garis weft horizontal khas anyaman (180 deg, 12px), dan baris zigzag "soke"
  (135 deg, 30px). Warna `--accent-amber-ink` (light) / `--yellow` (dark),
  opacity .14/.11. Mask ganda memudarkan motif ke kiri (area judul tetap
  bersih) dan ke bawah. Motif HIDUP lewat animasi pelan:
  `@keyframes wiz-weave-drift` (background-position bergeser diagonal,
  26s linear infinite) untuk band motif dan `@keyframes wiz-thread-flow`
  (7s ease-in-out infinite) untuk garis emas `::before` yang kini berupa
  gelombang gradasi amber yang mengalir. Kedua animasi dibungkus
  `@media (prefers-reduced-motion: no-preference)` dan dimatikan eksplisit
  pada `prefers-reduced-motion: reduce`; mobile <=760px tetap menampilkan
  motif (ringkas, opacity .09, lattice saja) tapi statis.
- Garis "benang emas" 2px di bawah header wizard via `::before`
  (gradasi amber memudar ke kanan), menggantikan kesan border polos.
  Scope kedua pseudo-element HANYA `.inovasi-wizard-page`, jadi header
  halaman daftar lain tidak tersentuh.
- Test penjaga di `tests/inovasi-wizard.test.mjs` diperbarui: padding baru
  `12px 20px 16px`, halaman wizard tanpa `description=`/`service-page-meta`,
  plus test baru yang memastikan motif (repeating-linear-gradient 45deg,
  mask-image, varian dark) ada dan tidak beranimasi.
- Pencarian `ui-ux-pro-max --domain style "heritage pattern"` tidak
  menemukan match; desain mengikuti panduan umum skill (dekorasi statis,
  kontras aman, reduced-motion) dan identitas navy-putih-kuning.

Verifikasi: ESLint bersih; build Vite sukses; 39/39 unit/regression test
frontend lulus (termasuk tiga test header wizard yang direvisi dan test
motif-animasi yang memvalidasi keyframes serta blok reduced-motion).

Verifikasi: ESLint bersih; build Vite sukses; 37 unit/regression test frontend
lulus. Audit Chrome headless dengan fixture API (semua request di-mock lewat
Fetch domain, skrip sementara sudah dihapus) pada kedua wizard di 1440x900 dan
390x844 dalam light/dark: 40 dari 40 asersi lulus, yaitu tanpa overflow
horizontal, hanya satu tahap tampil, offset header/panel 0px di semua viewport,
dan tinggi header turun ke 157px desktop (heading 95px) serta 172-210px mobile.
Tidak ada penulisan ke database pengguna.

## 12Y. Background Tenun Sulteng Terpadu pada Wizard Riset dan Inovasi 10 Oktober 2026

Penerapan gambar motif tenun Sulawesi Tengah sebagai latar penuh halaman wizard
Proposal Riset (`/riset/proposal`) dan Input Inovasi (`/inovasi/input`),
menggantikan motif CSS 12X pada KEDUA halaman. Motif CSS 12X (keyframes dan
rule header) tetap dipertahankan di `App.css` untuk halaman mana pun yang
memakai header wizard tanpa `.tenun-bg`, tetapi kini tidak lagi tampak pada
kedua form layanan.

- Aset: dua JPG sumber (2752x1536) di `src/assets/image/` dikecilkan ke
  lebar 1920px (System.Drawing) menjadi
  `tenun-sulteng-light.jpg` (271 KB, regenerasi 10 Oktober 2026 dari sumber
  baru `Background_halaman_light mode.jpg`, kualitas JPEG 72) dan
  `tenun-sulteng-dark.jpg` (125 KB, kualitas JPEG 80)
  untuk mencegah LCP mobile buruk; file sumber dengan spasi di namanya
  tidak direferensikan kode. Import di `ResearchProposalPage.jsx`, lalu
  disuntik sebagai CSS custom properties `--tenun-light`/`--tenun-dark`
  via inline style pada `<section>`.
- Scope: seluruh CSS berada di bawah kelas `tenun-bg`, dipasang pada halaman
  Proposal Riset (`research-page inovasi-wizard-page tenun-bg`) dan Input
  Inovasi (`inovasi-page research-page inovasi-wizard-page tenun-bg`);
  halaman lain tidak berubah. State loading Input Inovasi juga memakai
  `research-page tenun-bg` agar latar tetap tampil saat record edit dimuat.
- Aset diimport juga di `InovasiInputPage.jsx` dan disuntik sebagai CSS var
  yang sama via inline style pada `<section>`.
- Background: selektor sengaja dua kelas `.research-page.tenun-bg` (bukan `.tenun-bg` tunggal) agar tidak kalah specificity dari rule dua kelas seperti `.inovasi-page.research-page` yang memakai shorthand `background` — shorthand itu me-reset `background-image`/`size`/`repeat` sehingga gambar hilang di light dan tampil auto-size di dark. `.research-page.tenun-bg` memakai `background-image: var(--tenun-light)`;
  varian dark lewat `[data-theme='dark'] .research-page.tenun-bg` memakai
  `var(--tenun-dark)`. `background-size: cover`, attachment `fixed` pada
  desktop dan `scroll` pada <=760px (iOS Safari tidak mendukung fixed
  dengan baik).
- Overlay tint `.research-page.tenun-bg::before` (gradasi `color-mix` var(--surface)
  light / #0d1729 dark, 48-78% alpha) menjaga kontras teks >= 4.5 di atas
  gambar pada kedua tema; `pointer-events: none` dan konten halaman
  dinaikkan ke z-index 1.
- Wadah glass tunggal: umpan balik pemilik — header dan area langkah yang
  diglass-kan terpisah masih terlihat seperti dua kartu dengan celah motif.
  `ServicePageHeader` kini TIDAK dirender lagi di kedua halaman tenun
  (komponen tetap ada dan dipakai halaman daftar lain); breadcrumb, kicker
  berikon, dan judul `<h1>` dipindahkan ke blok `.wiz-head` mandiri DI ATAS
  kartu wizard, dan langkah + progres + panel tahap disatukan dalam SATU
  kartu glass menyambung `.wiz-card` (dipisah `border-bottom` tipis, bukan
  celah). Rinciannya:
  - `.research-page.tenun-bg .wiz-head`: band latar sendiri di atas tenun
    (`color-mix(var(--surface) 55%, transparent)` + blur 10px saturate 1.05,
    border `--border-soft`, radius 12px, margin `18px auto 16px`, max-width
    720px) — ini "bg tersendiri" untuk area di luar kartu wizard.
  - `.research-page.tenun-bg .wiz-card`: satu glass utuh (78% surface +
    blur 14px saturate 1.1, border `--border-soft`, radius 12px,
    max-width 760px, `overflow: hidden`) menampung `.wiz-steps-wrap`
    (padding `20px 24px 18px`, `border-bottom 1px solid --border-soft`
    sebagai pemisah ke panel), `.wiz-feedback` (margin `20px 24px 0`), dan
    `.wiz-panel` (kini `background: transparent; border: 0; border-radius: 0;
    box-shadow: none; backdrop-filter: none` karena latar glass disediakan
    kartu induknya).
  - Style `.wiz-breadcrumb` (12px muted), `.wiz-kicker` (11px/800 uppercase
    amber `--accent-amber-ink`, ikon lucide 14px), dan `.wiz-head h1`
    (26px navy deep; 22px mobile) dipertahankan. Import
    `ServicePageHeader` dihapus dari kedua halaman; `ChevronRight` ditambah
    ke import lucide. Fallback penuh `var(--surface)` via
    `@supports not (backdrop-filter ...)` dan
    `@media (prefers-reduced-transparency: reduce)`. Layar selesai
    (completion) dan state loading tidak menampilkan judul/breadcrumb karena
    `.wiz-head` dan `.wiz-card` hanya ada di cabang wizard.
- Upgrade efek glass (umpan balik "kurang glass"): `.wiz-card` diturunkan
  ke `color-mix(var(--surface) 55%, transparent)` dengan blur dinaikkan ke
  `18px saturate(1.4)`; `.wiz-head` ke 38% dengan blur `14px saturate(1.3)`.
  Tambah efek frosted: border highlight `color-mix(#fff 45%, --border-soft)`
  (light) / `rgba(255,255,255,.14)` (dark), shadow melayang
  `0 18px 40px rgba(16,42,78,.14)` (dark: rgba(0,0,0,.35)), inner highlight
  `inset 0 1px 0 rgba(255,255,255,.5)` (dark: .12), dan sheen diagonal statis
  via `::after` kartu (gradasi putih transparan 115deg, `pointer-events: none`).
  Overlay tint halaman diturunkan (light 52/30/38%, dark 55/32/42%) agar
  motif tenun lebih hidup menembus glass. Fallback `@supports not` dan
  `prefers-reduced-transparency` tetap memberi `var(--surface)` penuh.
- Test penjaga `trial 12Y` di `tests/riset-wizard.test.mjs` (diperbarui agar
  mencakup kedua halaman):
  import gambar + suntik CSS var dari JSX (tanpa URL hardcoded), varian
  light/dark, attachment fixed/scroll, overlay tint baru (52/30/38%),
  TIDAK ada lagi
  `ServicePageHeader`, `.wiz-card` glass dengan blur 18px saturate 1.4 +
  inner highlight + sheen `::after` + varian dark, `.wiz-head`
  band dengan blur 14px saturate 1.3, `.wiz-steps-wrap` ber-border-bottom,
  `.wiz-panel`
  transparan, style breadcrumb/kicker/h1, plus asersi import/className untuk
  `InovasiInputPage.jsx`. Asersi fallback lama per-panel diganti asersi
  fallback bersama `.wiz-card` + `.wiz-head`.

Verifikasi upgrade glass: ESLint bersih; build Vite sukses; 40/40 test Node
lulus; braces App.css seimbang (1101/1101). Sampling piksel Chrome headless
tidak konklusif untuk membandingkan tema (headless merender tema sama untuk
bridge light maupun dark), sehingga penilaian akhir tampilan glass perlu
dicek visual di browser. Perbaikan margin-collapse:
`margin-top: 18px` milik `.wiz-head` collapse menembus `section` (yang
`padding: 0` sejak 12T) sehingga menyisakan strip putih di bawah navbar;
diperbaiki dengan memindahkan jarak atas ke `padding-top: 18px` pada
`.research-page.tenun-bg` (mobile 14px) dan `margin: 0 auto` pada
`.wiz-head` — diverifikasi via Chrome headless + sampling piksel
(navbar putih hanya 0-40px, y=80 ke bawah navy/tenun). Test penjaga
menambah asersi padding-top & margin head. Audit browser menyeluruh pada
kedua halaman masih disarankan sekali lagi sebelum merge.

## 12Z. Latar Tenun + Glass pada Halaman Daftar 10 Oktober 2026

Penerapan pola 12Y pada halaman daftar Hasil Riset (`/riset/hasil`) dan
Info Inovasi (`/inovasi/info`): latar tenun light/dark full-page, band
judul glass, dan SATU kartu glass menyambung (opsi A) untuk toolbar +
section tabel. `ServicePageHeader` tidak lagi dirender di kedua halaman
ini (komponen tetap dipakai halaman lain).

- JSX: kedua `<section>` memakai kelas `tenun-page` + suntik CSS var
  `--tenun-light`/`--tenun-dark` via inline style (pola 12Y). Blok
  `.wiz-head .tenun-list-head` (breadcrumb + kicker Microscope/Lightbulb +
  `<h1>` + deskripsi + tombol aksi di kanan, row flex) berdiri mandiri di
  atas kartu. Kartu glass daftar adalah kontainer konten langsung:
  `.research-results-container` (Hasil Riset) dan `.if-container`
  (Info Inovasi) — pola identik, tanpa div pembungkus tambahan. Import
  `ServicePageHeader` dihapus dari kedua halaman; `ChevronRight` dan
  `Microscope`/`Lightbulb` ditambah ke import lucide.
- CSS blok 12Z di akhir `App.css`: selektor dua kelas
  `.research-results-page-modern.tenun-page` / `.if-page.tenun-page`
  (specificity dua kelas agar menang atas rule halaman seperti
  `.inovasi-page` inline). `padding-top: 18px` (mobile 14px) menahan
  margin-collapse; attachment fixed desktop / scroll mobile. Overlay tint
  light 52/30/38%, dark 55/32/42%. Band judul 38% surface + blur 14px
  saturate 1.3, max-width 1100px (lebar kontainer daftar, bukan 720px
  wizard). Kartu glass 55% surface + blur 18px saturate 1.4, border
  highlight, shadow, sheen `::after` — padding `24px 32px 32px`.
- Penyesuaian dalam kartu: `.research-results-table-wrap` / `.if-table-wrap`
  jadi transparan tanpa border kuat (latar dari kartu induk); baris tabel
  transparan, hover `color-mix(var(--surface) 55%, transparent)`; `th`
  memakai tint `--bg-soft` 60%. Fallback `@supports not (backdrop-filter)`
  dan `@media (prefers-reduced-transparency: reduce)` memberi
  `var(--surface)` penuh dan menyembunyikan sheen.
- `.if-page` tetap memiliki style inline `<style>{styles}</style>` untuk
  rule spesifik halaman; hanya latar/glass halaman yang berada di App.css.
- Test penjaga `12Z` baru di `tests/riset-wizard.test.mjs`: kelas halaman
  `research-results-page-modern tenun-page` (bukan sisa `research-page
  tenun-bg` dan tanpa div `tenun-list-card`), `ServicePageHeader` absen,
  grup selektor latar (`.research-results-page-modern.tenun-page, .if-page
  .tenun-page`), kartu glass blur 18px saturate 1.4 + shadow + inner
  highlight, baris tabel transparan (grup dengan if-table), fallback
  bersama, plus import/className untuk `InovasiInfoPage.jsx`.

- Perbaikan pasca-review: `ResearchResultsPage.jsx` sempat memakai kelas
  wizard (`research-page tenun-bg`) sehingga blok 12Z tidak aktif — header
  tampak sempit "ngotak" dan tiap section berlatar putih sendiri. Diperbaiki
  menjadi `research-results-page-modern tenun-page` + hapus div
  `tenun-list-card` agar identik dengan Info Inovasi. Verifikasi: ESLint
  bersih; build Vite sukses; 41/41 test Node lulus (termasuk guard 12Z
  baru); braces App.css seimbang (1140/1140). Audit browser visual pada
  kedua halaman (1440px light/dark, 390px) masih disarankan sebelum merge;
  kontras teks tabel di atas glass 55% perlu dicek visual.

## 13A. Gerbang Video Sambutan Beranda 10 Oktober 2026

Mengganti gerbang video satu-kali-tonton dengan gerbang yang bisa langsung
ditembus: video berputar terus di latar dan blok sambutan (logo, judul, 6 kartu
navigasi) selalu terpampang di atasnya. Pengunjung tidak lagi menunggu video
selesai atau menekan tombol lewati.

Alasan perubahan: video berdurasi panjang membuat pengunjung terkunci, dan
tombol lewati ikon-saja tidak menjelaskan ke mana ia menuju. Kartu navigasi
sekaligus memberi jalan masuk langsung ke halaman yang biasa dicari.

Yang berubah:

- `IntroVideoGate.jsx`: arsitektur fase (`playing`/`welcome`) dihapus. `<video>`
  kini `loop` tanpa `onEnded`, tanpa `REVEAL_MS`, dan tanpa
  `STALL_TIMEOUT_MS`. Kontrol lewati (`SkipForward`) diganti tombol
  jeda/putar (`Pause`/`Play`) karena video berputar terus — WCAG 2.2.2.
  `onEnter(href)` dipanggil dari kartu; Escape memanggil `onEnter('/')`.
- Kartu navigasi `NAV_CARDS`: Website `/`, Info Publik `/info-publik`, Lomba
  `/lomba/pendaftaran`, SP4N-LAPOR, Instagram, YouTube. `/riset` dan `/inovasi`
  sengaja tidak dipakai karena keduanya `adminOnly` di `Header.jsx`.
- Logo gerbang pindah ke `logo-fix-dark.png`. `logo-fix.webp` memuat wordmark
  navy yang hilang total di atas scrim gelap; varian `-dark` memuat emblem dan
  wordmark terang dalam satu berkas.
- `App.css`: `.intro-gate-photo` kini `opacity: 1` sejak awal dan hanya dilepas
  oleh `.intro-gate.is-video-live` (dipasang setelah event `playing`), supaya
  tidak ada kedipan navy sebelum frame pertama ter-paint. `.intro-gate-scrim`
  jadi permanen `rgba(4, 14, 28, .62)` tanpa `transition`. Ditambah gaya
  `.intro-gate-logo`, `.intro-gate-kicker`, `.intro-gate-title`,
  `.intro-gate-nav` (3 kolom -> 2 kolom di 767px -> 1 kolom di 420px),
  `.intro-gate-card` (kaca gelap + varian `.is-primary` kuning), serta
  `@keyframes intro-gate-fade-up` dengan `animation-delay` berjenjang
  (0/160/300ms lalu 520–920ms per kartu).
- `App.jsx`: `handleEnterHome(href = '/')` menerima tujuan, menulis
  `brida-intro-seen` lalu `pushState` + `popstate`.
- `tests/intro-gate.test.mjs` ditulis ulang: 12 tes yang mewajibkan `loop`,
  melarang `onEnded`/`STALL_TIMEOUT_MS`, melarang `linear-gradient` pada scrim,
  melarang `/riset` dan `/inovasi` di `NAV_CARDS`, dan melarang
  `var(--navy-deep)` pada gerbang.

Verifikasi: ESLint bersih, build Vite sukses, `npm test` 65/65 lulus.
Audit visual di browser (1440px light/dark, 390px, dan reduced-motion) masih
disarankan sebelum merge — khususnya kontras kartu di atas frame video yang
terang dan perilaku `is-video-live` saat video lambat mulai.
## 13B. Gerbang Video Bergaya Dokumen Kertas 10 Oktober 2026

Mengubah arah visual gerbang video dari kaca gelap menjadi "dokumen resmi di
atas kertas": video dibiarkan terang dan berwarna, lalu seluruh teks duduk di
satu plat kertas semi-opak. Gerbang kini terlihat sama di mode terang maupun
gelap karena warnanya nilai tetap, bukan token tema.

Alasan perubahan: scrim gelap `.62` menenggelamkan video 8,4 MB yang justru
jadi aset utama gerbang, dan kaca gelap di atas navy membuat gerbang terbaca
sebagai modal aplikasi, bukan halaman sambutan instansi. Memindahkan beban
kontras dari veil ke plat juga menghapus ketergantungan kontras pada isi frame
video: dulu angka `.62` harus dihitung terhadap piksel paling terang aset,
sekarang cukup dihitung sekali terhadap plat.

Yang berubah:

- `App.css`: `.intro-gate` dan `.intro-gate-video` memakai kertas tetap
  `#fbf9f4`. `.intro-gate-scrim` menjadi veil rata `rgba(251, 249, 244, .4)`
  tanpa gradien dan tanpa `transition`. `.intro-gate-welcome` mendapat kertas
  `rgba(251, 249, 244, .96)`, border rambut navy `rgba(11, 35, 71, .10)`,
  `border-top: 3px solid #f6c84b`, radius 4px, padding `clamp()`, dan satu
  bayangan navy lembut. `text-shadow` dan `filter: drop-shadow` dihapus karena
  hanya masuk akal di atas foto gelap.
- Kontras dipindahkan ke plat. Diukur pada kasus ekstrem frame hitam murni
  (kertas `.96` di atas hitam menjadi `#f1efea`): judul `#0b2347` 13.6:1, body
  `#475467` 6.7:1, deskripsi `#5a6474` 5.2:1, aksen `#805d08` 5.2:1 — semuanya
  lolos WCAG AA. Kicker memakai `#805d08`,
  bukan `var(--yellow)` yang gagal kontras di atas kertas.
- `.intro-gate-control` menjadi bulat 44px putih `rgba(255,255,255,.92)` dengan
  ikon navy, tanpa `backdrop-filter` dan tanpa fallback `@supports`. Kartu
  sekunder menjadi `rgba(255,255,255,.74)` ber-border rambut; kartu utama
  `.is-primary` menjadi navy solid `#0b2347` dengan ikon kuning, sehingga kuning
  turun jadi aksen (garis atas plat, kicker, ikon) bukan bidang besar.
- `prefers-reduced-transparency: reduce` kini menyasar `.intro-gate-welcome`
  (kertas penuh `#fbf9f4`), bukan lagi kartu kaca gelap.
- `IntroVideoGate.jsx`: logo pindah kembali ke `logo-fix.webp`. Wordmark navy
  itulah yang terbaca di atas kertas, sedangkan `logo-fix-dark.png` (wordmark
  putih) hilang total. Ini membalik keputusan 13A.
- `tests/intro-gate.test.mjs`: assertion diperbarui, bukan dihapus. Tes scrim
  kini mewajibkan veil `rgba(251, 249, 244, .4)` dan melarang sisa
  `rgba(4, 14, 28, .62)`; tes latar mewajibkan `#fbf9f4`; tes kartu mewajibkan
  `.is-primary` `#0b2347`; tes logo membalik larangan lama menjadi mewajibkan
  `logo-fix.webp`; tes `prefers-reduced-transparency` pindah sasaran ke plat;
  ditambah tes baru bahwa plat adalah satu-satunya penanggung kontras teks.
  Larangan gradien dan `transition` pada scrim tetap dipertahankan.
- `AGENTS.md` bagian 9 dan 10 diperbarui: pemakaian `logo-fix.webp` vs
  `logo-fix-dark.png`, spesifikasi veil dan plat, serta daftar assertion.

Verifikasi: ESLint bersih, build Vite sukses (kedua berkas logo masuk `dist`),
`npm test` 66/66 lulus. Pemeriksaan visual di 1440/1024/768/375px, mode gelap,
dan `prefers-reduced-motion` masih disarankan sebelum merge.
## 13C. Gerbang Video Penuh dengan Panel Identitas 10 Oktober 2026

Membalik arah 13B. Plat kertas `.96` yang membungkus **seluruh** gerbang —
termasuk tile navigasi, plus border rambut, garis atas kuning, dan radius 4px —
terbaca sebagai kotak modal aplikasi di atas video, bukan halaman sambutan
instansi. Rujukan visualnya (`brida.jatengprov.go.id`) justru memakai video
penuh dengan permukaan terang yang **sempit dan terpisah**: satu panel untuk
identitas, tile sendiri di bawahnya.

Yang berubah:

- `App.css`: `.intro-gate-welcome` kehilangan seluruh permukaan — tanpa
  `background`, `border`, `box-shadow`, dan `padding`. Ia kembali jadi wadah
  transparan; hanya `.intro-gate-headline` (baru) yang punya kertas
  `rgba(251, 249, 244, .94)`, radius 10px, `max-width: 620px`, dan satu bayangan
  navy lembut. Tile navigasi berada di luar panel itu.
- `.intro-gate-headline` memakai `backdrop-filter: blur(16px) saturate(1.15)`.
  Ini bukan hiasan: pada alpha `.94` tulisan papan nama gedung di dalam video
  masih terbaca menembus panel dan beradu dengan judul, sementara menaikkan
  alpha ke `.99` menghapus jejak video sama sekali. Blur menghancurkan bentuk
  huruf di belakang tanpa mematikan panelnya.
- `.intro-gate-scrim` dilunakkan dari `.58/.28/.12/.42` menjadi
  `.30/.10/.05/.34`. Scrim tidak lagi memikul keterbacaan — teks navy duduk di
  permukaan terang — jadi kadar lama hanya mengubah langit siang jadi navy pekat
  dan membunuh saturasi video. Tetap gradien hitam netral, bukan veil kertas.
- Tile: `rgba(255,255,255,.82)` + border `rgba(255,255,255,.5)` + radius 14px +
  `blur(12px)`, ikon `#16305c` 40px tanpa kotak latar, label navy uppercase.
  Gaya `.is-primary` (tile navy solid berikon kuning) dihapus: di referensi
  keenam tile setara. Grid tetap 6 kolom satu baris, 3 kolom ≤1023px, 2 kolom
  ≤767px.
- `.intro-gate-title` turun ke `clamp(27px, 3.6vw, 40px)`. Pada `46px` judul
  muat satu baris dan panelnya melebar hampir sepanjang layar, kembali terbaca
  sebagai bar.
- `.intro-gate-welcome` mendapat `min-width: 0`. Sebagai flex item,
  `min-width: auto` membuatnya melebar mengikuti `max-content` judul, bukan
  lebar layar; di 375px panel dan tile ikut melar keluar viewport.
- `prefers-reduced-transparency: reduce` menyasar panel dan tile: keduanya
  `#ffffff` penuh dan `backdrop-filter: none`.
- `IntroVideoGate.jsx`: logo pindah **ke dalam** `.intro-gate-headline` dan
  memakai `display: block; margin: 0 auto` agar ikut ter-center. Tinggi turun ke
  `clamp(50px, 5.6vw, 68px)` dan `drop-shadow` dilepas. Varian tetap
  `logo-fix.webp` (wordmark navy), karena varian putih hilang di atas kertas.
- `tests/intro-gate.test.mjs`: assertion diperbarui, bukan dihapus. Tes scrim
  mewajibkan stop `.30/.05/.34` **dan** menambahkan batas atas terprogram
  (`stop teratas ≤ .34`) supaya angka tak bisa dinaikkan lagi tanpa sadar. Tes
  panel mewajibkan `.94` + `blur(16px)`; tes `prefers-reduced-transparency`
  mewajibkan panel `#ffffff` + `backdrop-filter: none`; tes logo membalik arah
  13B (kini mewajibkan logo berada di dalam panel). Larangan
  `background`/`border`/`box-shadow` pada `.intro-gate-welcome` tetap.
- `AGENTS.md` bagian 9 dan 10 diperbarui: spesifikasi scrim, panel identitas,
  bentuk tile, dan daftar assertion. Ditambah catatan verifikasi bahwa
  `--window-size` Chrome di Windows tidak bisa dipakai mengukur layout mobile
  (lebar window minimum ~500px lalu capture dipotong), sehingga pengukuran harus
  lewat CDP `Emulation.setDeviceMetricsOverride`.

Verifikasi: ESLint bersih, build Vite sukses, `npm test` 66/66 lulus.
Screenshot CDP pada 1440x900, 1024x900, 768x900, dan 375x812: `scrollWidth`
sama dengan `innerWidth` di keempat lebar (tidak ada overflow horizontal), panel
dan tile berada di dalam viewport, papan nama gedung tidak lagi menembus panel.

## 13D. Crest Atap Rumah pada Gerbang Video 10 Oktober 2026

Permintaan pemilik: tambahkan siluet "atap rumah" di belakang logo sambutan,
menempel rata ke tepi atas band, **tanpa** mengubah teks band. Alasan
tempatnya di situ masuk akal: gerbang ini menampilkan video gedung BRIDA yang
di dalamnya sudah ada tulisan "Badan Riset Dan Inovasi Daerah BRIDA Sulawesi
Tengah" terbakar selebar ~805px tepat di ketinggian band. Crest selebar logo
(~254px) mengurangi tumpang-tindih itu, tapi **tidak** menghapusnya — caption
video masih menyembul di kiri-kanan crest. Itu keterbatasan yang disadari, bukan
capaian yang diklaim.

Yang berubah:

- `App.css`: aturan baru `.intro-gate-crest` — **satu** elemen dengan satu
  `clip-path: polygon(...)` 8 titik (ridge `36% 0` → `64% 0`, atap setinggi
  `--crest-roof`, badan di-inset `6%` sehingga genting menjorok 6% kiri-kanan).
  Atap dan badan sengaja **tidak** dipecah jadi dua div: dua elemen yang
  bertumpuk memunculkan garis gelap rambut di sambungannya pada DPR fraksional,
  sedangkan satu polygon tidak punya sambungan sama sekali.
- `--crest-roof: clamp(26px, 2.4vw, 34px)` (34px di 1440, 26px di ≤1024),
  `width: fit-content` + `margin: 0 auto`, `padding: calc(var(--crest-roof) +
  8px) 30px 10px`, `background: rgba(255, 255, 255, .58)`.
- Alpha `.58` **identik** dengan `.intro-gate-headline`, bukan angka bebas. Dua
  alasan: tepi bawah crest lenyap ke dalam band sehingga keduanya terbaca satu
  siluet, dan seluruh penjaga kontras WCAG yang sudah ada tetap berlaku tanpa
  dilonggarkan karena permukaannya sama persis.
- Kemiringan ~15°, bukan 30–35°. Pada rasio logo 320x112 (2,86:1) crest selebar
  ~254px; atap 34° akan setinggi 72px — lebih tinggi dari logonya sendiri dan
  mengubah gerbang jadi ikon peta. Yang membuat 15° tetap terbaca "rumah"
  adalah genting yang menjorok, bukan kemiringannya.
- `.intro-gate-logo` berubah dari `margin: 0 auto 14px; max-width: 82%` jadi
  `margin: 0; max-width: 100%`. Margin bawah 14px itulah yang dulu memisahkan
  logo dari band; sekarang pemisahnya dipegang padding crest, dan margin 0
  membuat logo tidak menambah tinggi badan rumah.
- Animasi `intro-gate-fade-up` pindah dari `.intro-gate-logo` ke
  `.intro-gate-crest`. Kalau keduanya dianimasikan, opacity berlipat
  (0.5 x 0.5) dan logonya tampak telat muncul dibanding atapnya.
- Mobile `≤767px`: `--crest-roof: 26px`, padding `calc(...) 20px 8px`; crest
  jadi ~177px sehingga tidak mendorong band 347px di 375px.
- `prefers-reduced-transparency: reduce`: `.intro-gate-crest` ikut `#ffffff`
  penuh. Kalau hanya band yang diopakkan, tepi bawah crest tidak lagi menyatu
  dengan band dan siluetnya terbelah dua.
- `IntroVideoGate.jsx`: `<img className="intro-gate-logo">` dibungkus
  `<div className="intro-gate-crest">`, tetap **sebelum**
  `.intro-gate-headline`.
- `tests/intro-gate.test.mjs`: assertion diperbarui, bukan dihapus. Tes logo
  dibalik arahnya (kini mewajibkan logo **di dalam** crest) sambil
  **mempertahankan** invariant lama bahwa crest+logo berada di luar dan sebelum
  band. Tes baru mewajibkan: `clip-path: polygon` dengan tepat 8 titik, ridge
  `36% 0, 64% 0`, genting `94% 100%, 6% 100%`, `--crest-roof` clamp, alpha crest
  **sama** dengan alpha band (dibandingkan terprogram, bukan angka hard-code),
  `width: fit-content`, `margin: 0 auto`, padding crest, dan `margin: 0` pada
  logo. Tes animasi menunjuk crest, bukan logo.
- `AGENTS.md` bagian 9: paragraf "logo mengapung di atas band" **ditulis ulang**
  (bukan dihapus) menjadi "logo di dalam crest, crest di luar band", dengan
  alasan geometris dan catatan keterbatasan; urutan `animation-delay` dan daftar
  assertion ikut diperbarui.

Verifikasi: `npm test` 67/67 lulus, `npm run lint` bersih, `npm run build` sukses.
Probe CDP (`Emulation.setDeviceMetricsOverride`, bukan `--window-size`):
jarak tepi bawah crest ke tepi atas band **0.00px** di 1440/1024/768/375,
`scrollWidth === innerWidth` di keempat lebar, `centerOffset` ≤ 0.01px,
`borderWidth: 0px` dan `boxShadow: none` (tidak ada tambalan yang dilarang),
`backgroundColor` crest dan band identik di keempat lebar, dan
`prefers-reduced-transparency: reduce` menghasilkan `rgb(255, 255, 255)` untuk
keduanya. Tinggi tambahan: +38px desktop (120px vs 82px sebelumnya, margin 14px
lama hilang) dan +30px mobile (88px vs 58px).

Keterbatasan teknis yang nyata: `clip-path` tidak bisa diberi border, jadi siluet
crest tidak punya garis tepi penolong. Saya **tidak** berhasil membuktikan bahwa
ini merusak keterbacaan. Pengukuran sampel titik (probe) sempat menunjukkan rasio
rendah pada satu frame, tapi saat frame yang sama saya potret, crestnya justru
terbaca jelas — titik kontrol probe itu jatuh di bagian frame yang berbeda
kecerahan, jadi angkanya menyesatkan dan tidak saya pakai. Yang benar-benar
terlihat di screenshot: crest terbaca di 1440, 1024, 768, dan 375, termasuk pada
frame tengah video (t=4.5) yang paling berpotensi terang. Eksperimen
`filter: drop-shadow` dan isian navy `.10` dijalankan di runtime lalu **tidak
dipakai**, karena keduanya memperbaiki masalah yang tidak terbukti ada dan
sama-sama menambah warna/tepi yang tidak diminta.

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
  berita in-app lewat `DeleteItemModal`/`DeleteNewsModal`), dan
  `feat/optimasi-gambar` (logo WebP dan optimasi upload gambar berita dengan
  GD; dibuat bertumpuk di atas branch dialog, sehingga merge harus berurutan),
  dan `feat/theme-toggle` (toggle light/dark dengan tema global `data-theme`,
  CSS variables, anti-flash `index.html`, persistence localStorage; ripple
  View Transition sempat dibuat lalu dihapus, dan keterbacaan dark diaudit
  kontras WCAG >= 4.5).
  Riwayatnya
  tetap terbaca di `main` lewat merge commit masing-masing.

