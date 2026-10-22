import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const gate = source('../src/components/IntroVideoGate.jsx')
const app = source('../src/App.jsx')
const css = source('../src/App.css')

test('gerbang video memutar aset publik dari /media, bukan bundel JS', () => {
  assert.match(gate, /const VIDEO_SRC = '\/media\/intro-rumah-brida\.mp4'/)
  assert.match(gate, /<video/)
  assert.match(gate, /playsInline/)
  assert.doesNotMatch(gate, /import .*\.mp4/)
  // Autoplay senyap wajib, termasuk untuk Safari/iOS, meski tanpa track audio.
  assert.match(gate, /\bmuted\b/)
})

test('video berputar terus tanpa fase, jadi loop wajib dan onEnded tidak dipakai', () => {
  // loop menggantikan arsitektur fase/onEnded: video tidak pernah "selesai",
  // jadi tidak ada transisi state yang perlu ditunggu.
  assert.match(gate, /^\s+loop$/m)
  assert.doesNotMatch(gate, /onEnded/)
  assert.doesNotMatch(gate, /setPhase|const \[phase/)
  assert.doesNotMatch(gate, /isWelcome/)
  // Tanpa timer jaring pengaman: tidak ada durasi yang perlu ditunggu.
  assert.doesNotMatch(gate, /STALL_TIMEOUT_MS|setTimeout/)
})

test('gerbang video hanya muncul di beranda dan diingat per tab', () => {
  assert.match(app, /const INTRO_SESSION_KEY = 'brida-intro-seen'/)
  assert.match(app, /window\.sessionStorage\.getItem\(INTRO_SESSION_KEY\)/)
  assert.match(app, /window\.sessionStorage\.setItem\(INTRO_SESSION_KEY, '1'\)/)
  assert.match(app, /if \(pathname === '\/' && !introSeen\)/)
  // Dibaca saat inisialisasi state agar beranda tidak berkedip sebelum gerbang tampil.
  assert.match(app, /useState\(readIntroSeen\)/)
  assert.doesNotMatch(app, /useEffect\([\s\S]{0,200}sessionStorage\.getItem/)
})

test('semua jalan keluar gerbang menandai sesi, termasuk kartu navigasi', () => {
  // Kartu navigasi memanggil onEnter(href); handleEnterHome menulis flag lalu
  // berpindah rute, jadi pengunjung tidak melihat gerbang lagi saat kembali.
  assert.match(gate, /onEnter\(card\.href\)/)
  assert.match(app, /const handleEnterHome = useCallback\(\(href = '\/'\) => \{/)
  assert.match(app, /window\.history\.pushState\(\{\}, '', href\)/)
  assert.match(app, /new PopStateEvent\('popstate'\)/)
})

test('gerbang video di-return sebelum Header agar tidak ada fokus Tab di belakang overlay', () => {
  const gateReturn = app.indexOf('return <IntroVideoGate onEnter={handleEnterHome} />')
  const headerRender = app.indexOf('<Header />')

  assert.ok(gateReturn > 0, 'early-return gerbang tidak ditemukan')
  assert.ok(app.indexOf("if (pathname === '/' && !introSeen)") < headerRender, 'gerbang harus di-return lebih dulu dari <Header />')
  assert.match(app, /import IntroVideoGate from '\.\/components\/IntroVideoGate'/)
})

test('video bisa dijeda pengguna sesuai WCAG 2.2.2, tanpa kontrol suara', () => {
  // Video berputar terus, jadi wajib ada kontrol jeda/putar.
  assert.match(gate, /aria-label=\{paused \? 'Putar video' : 'Jeda video'\}/)
  assert.match(gate, /title=\{paused \? 'Putar video' : 'Jeda video'\}/)
  assert.match(gate, /if \(video\.paused\) video\.play\(\)/)
  assert.match(gate, /else video\.pause\(\)/)
  // Video sudah di-encode tanpa audio, jadi kontrol suara dihapus seluruhnya.
  assert.doesNotMatch(gate, /Volume2|VolumeX|Nyalakan suara|Bisukan suara|rampVolume|aria-pressed|toggleMute/)
})

test('autoplay yang ditolak browser dan video gagal muat jatuh ke latar foto', () => {
  assert.match(gate, /video\.play\(\)\.catch\(\(\) => \{/)
  assert.match(gate, /setVideoFailed\(true\)/)
  assert.match(gate, /onError=\{\(\) => setVideoFailed\(true\)\}/)
  assert.match(gate, /const showVideo = !narrow && !reducedMotion && !videoFailed/)
})

test('video tidak di-mount di mobile dan saat reduced-motion, jadi tidak diunduh', () => {
  assert.match(gate, /const NARROW_QUERY = '\(max-width: 767px\)'/)
  // Mount bersyarat: tanpa showVideo, <video> tidak ada di DOM sehingga
  // browser tidak pernah meminta 8,4 MB.
  assert.match(gate, /\{showVideo && \(\s*<video/)
  assert.match(gate, /prefers-reduced-motion: reduce/)
  // Kontrol video ikut hilang karena tidak ada video yang perlu dijeda.
  assert.match(gate, /\{showVideo && \(\s*<div className="intro-gate-controls"/)
})

test('foto gedung BRIDA menjadi latar cadangan di mobile, reduced-motion, dan saat gagal', () => {
  const photo = css.slice(css.indexOf('.intro-gate-photo'), css.indexOf('.intro-gate-scrim'))

  assert.match(gate, /<div className="intro-gate-photo" aria-hidden="true" \/>/)
  assert.match(photo, /url\('\.\/assets\/image\/Background\.jpeg'\) center center \/ cover no-repeat/)
  // Memakai ulang aset hero (Background.jpeg) supaya tidak ada unduhan gambar baru.
  assert.match(css, /\.hero-section \{[\s\S]{0,600}url\('\.\/assets\/image\/Background\.jpeg'\)/)
  // Foto tampil sejak awal, baru dilepas setelah frame video benar-benar jalan.
  assert.match(photo, /opacity: 1/)
  assert.match(css, /\.intro-gate\.is-video-live \.intro-gate-photo \{ opacity: 0; \}/)
  // Foto tidak boleh mencuri klik kartu navigasi di atasnya.
  assert.match(photo, /pointer-events: none/)
  // Di 375px papan nama gedung yang tercetak di foto jatuh tepat di celah antara
  // band dan tile dan terbaca sebagai baris teks liar. `cover` pada viewport
  // portrait sudah memenuhi tinggi, jadi hanya zoom yang memberi ruang geser.
  assert.match(
    css,
    /@media \(max-width: 767px\) \{[\s\S]{0,1800}\.intro-gate-photo \{ background-size: auto 112%; background-position: center 0%; \}/,
  )
})

test('logo lockup BRIDA duduk di dalam crest atap, dan crest duduk di atas band', () => {
  // Varian wordmark navy (logo-fix.webp) tetap dipakai: putihnya terbaca di atas
  // video karena crest di belakangnya memutihkan frame. Varian putih hilang.
  assert.match(gate, /import logoRumahBrida from '\.\.\/assets\/image\/logo-fix\.webp'/)
  assert.match(gate, /<img className="intro-gate-logo"/)
  assert.doesNotMatch(gate, /from '\.\.\/assets\/image\/logo-fix-dark\.png'/)
  // Crest adalah satu-satunya bingkai logo, dan logo harus jadi ANAK crest —
  // bukan saudaranya. Kalau logo dikembalikan ke luar crest, siluet rumah
  // kehilangan isinya dan logonya mengambang di atas atap.
  const crestOpen = gate.indexOf('<div className="intro-gate-crest">')
  const logoAt = gate.indexOf('<img className="intro-gate-logo"')
  const crestClose = gate.indexOf('</div>', logoAt)
  assert.ok(crestOpen > 0 && logoAt > crestOpen, 'logo harus berada di dalam crest')
  assert.ok(crestClose > logoAt, 'crest harus ditutup setelah logo')
  // Invariant lama tidak berubah: crest (dan logo di dalamnya) tetap SEBELUM
  // `.intro-gate-headline` dibuka, bukan sebagai anaknya — kalau masuk kembali
  // ke dalam band, band memanjang jadi kartu modal lagi.
  const headlineAt = gate.indexOf('className="intro-gate-headline"')
  const kickerAt = gate.indexOf('intro-gate-kicker')
  assert.ok(crestOpen < headlineAt, 'crest harus mendahului band identitas')
  assert.ok(logoAt < headlineAt && logoAt < kickerAt)
  const headline = gate.slice(headlineAt, kickerAt)
  assert.doesNotMatch(headline, /intro-gate-logo/, 'logo tidak boleh kembali ke dalam band')
  assert.doesNotMatch(headline, /intro-gate-crest/, 'crest tidak boleh kembali ke dalam band')
})

test('crest atap rumah: satu polygon, alpha sama dengan band, tepi bawah menempel', () => {
  // Ambil HANYA badan aturan `.intro-gate-crest`, bukan komentar sesudahnya:
  // komentar panel menyebut `box-shadow`/`border` dan akan menghasilkan
  // kegagalan palsu.
  const crestStart = css.indexOf('.intro-gate-crest {')
  const crest = css.slice(crestStart, css.indexOf('\n}', crestStart) + 2)

  // Satu `clip-path` polygon, bukan dua div bertumpuk: sambungan atap-badan
  // pada dua elemen memunculkan garis gelap rambut di DPR fraksional.
  assert.match(crest, /clip-path: polygon\(/)
  // Delapan titik: ridge 2, genting 2, badan 2, dan 2 penutup. Empat titik
  // berarti atapnya hilang dan crest kembali jadi kotak.
  const points = crest.match(/clip-path: polygon\(([\s\S]*?)\);/)[1].split(',').filter((p) => p.trim())
  assert.equal(points.length, 8, `polygon crest harus 8 titik, dapat ${points.length}`)
  // Ridge harus lebih sempit dari separuh lebar, kalau tidak atapnya jadi
  // trapesium rata dan tidak terbaca sebagai atap.
  assert.match(crest, /36% 0,\s*64% 0,/)
  // Genting menjorok: badan di-inset 6% di kedua sisi, jadi ada lidah atap yang
  // menggantung. Ini yang membuat atap 15° tetap terbaca "rumah".
  assert.match(crest, /94% 100%,\s*6% 100%/)
  // Tinggi atap terukur ~15° terhadap lebar crest, bukan 30–35°. Atap 34° akan
  // setinggi 72px — lebih tinggi dari logonya sendiri.
  assert.match(crest, /--crest-roof: clamp\(26px, 2\.4vw, 34px\);/)

  // Alpha crest HARUS sama dengan band. Dua alasan: tepi bawah crest lenyap ke
  // dalam band (terbaca satu siluet), dan seluruh penjaga kontras WCAG yang
  // sudah ada tetap berlaku tanpa dilonggarkan.
  const crestAlpha = crest.match(/background: rgba\(255, 255, 255, \.(\d+)\);/)[1]
  const bandAlpha = css
    .slice(css.indexOf('.intro-gate-headline {'))
    .match(/background: rgba\(255, 255, 255, \.(\d+)\);/)[1]
  assert.equal(crestAlpha, bandAlpha, 'alpha crest harus identik dengan alpha band')
  assert.doesNotMatch(crest, /rgba\(251, 249, 244/, 'crest tidak boleh kertas ivory')
  assert.doesNotMatch(crest, /backdrop-filter: (?!none)/, 'crest ikut aturan tanpa blur')
  // Tanpa border/radius/bayangan: `clip-path` memotong border, dan bayangan
  // mengembalikan kesan kartu melayang.
  assert.doesNotMatch(crest, /border:/)
  assert.doesNotMatch(crest, /box-shadow/)
  assert.doesNotMatch(crest, /border-radius/)

  // Tepi bawah crest menempel band: `margin: 0 auto` tanpa margin bawah, dan
  // lebar mengikuti logo (`fit-content`), bukan selebar band 860px.
  assert.match(crest, /width: fit-content;/)
  assert.match(crest, /margin: 0 auto;/)
  // Padding atas menampung tinggi atap + 8px agar logo tidak terpotong polygon.
  assert.match(crest, /padding: calc\(var\(--crest-roof\) \+ 8px\) 30px 10px;/)

  // Logo di dalam crest tidak lagi membawa margin bawah 14px; jarak ke band
  // sekarang dipegang padding crest.
  assert.match(css, /\.intro-gate-logo \{\s*display: block; margin: 0;/)
})

test('blok sambutan selalu tampil: kicker, judul, dan grid kartu navigasi', () => {
  assert.match(gate, /className="intro-gate-kicker"/)
  assert.match(gate, /<h1 className="intro-gate-title">BRIDA Provinsi Sulawesi Tengah<\/h1>/)
  assert.match(gate, /<nav className="intro-gate-nav" aria-label="Navigasi cepat Rumah BRIDA">/)
  assert.match(gate, /\{NAV_CARDS\.map\(/)
  // Blok sambutan tidak dibungkus kondisi fase apa pun.
  assert.doesNotMatch(gate, /\{isWelcome &&/)
})

test('kartu navigasi hanya memuat rute publik, tanpa rute admin-only', () => {
  // /riset dan /inovasi adalah adminOnly di Header.jsx, jadi tidak boleh
  // ditawarkan di layar pertama yang dilihat pengunjung tanpa sesi.
  assert.doesNotMatch(gate, /href: '\/riset/)
  assert.doesNotMatch(gate, /href: '\/inovasi/)
  assert.match(gate, /href: '\/info-publik'/)
  assert.match(gate, /href: '\/lomba\/pendaftaran'/)
  // Tautan eksternal membuka tab baru dengan rel aman.
  assert.match(gate, /target: '_blank', rel: 'noopener noreferrer'/)
})

test('fade-in berurutan lewat animation-delay, bukan setTimeout berantai', () => {
  assert.match(css, /\.intro-gate-crest \{ animation: intro-gate-fade-up 620ms cubic-bezier\(\.22, 1, \.36, 1\) 0ms both; \}/)
  assert.match(css, /\.intro-gate-title \{ animation: intro-gate-fade-up 620ms cubic-bezier\(\.22, 1, \.36, 1\) 300ms both; \}/)
  assert.match(css, /\.intro-gate-card:nth-child\(1\) \{ animation: intro-gate-fade-up 560ms cubic-bezier\(\.22, 1, \.36, 1\) 520ms both; \}/)
  assert.match(css, /\.intro-gate-card:nth-child\(6\) \{ animation: intro-gate-fade-up 560ms cubic-bezier\(\.22, 1, \.36, 1\) 920ms both; \}/)
  assert.match(css, /@keyframes intro-gate-fade-up/)
})

test('gerbang video menahan fokus di dalam dialog dan menutup dengan Escape', () => {
  assert.match(gate, /role="dialog"/)
  assert.match(gate, /aria-modal="true"/)
  assert.match(gate, /if \(event\.key === 'Escape'\)/)
  assert.match(gate, /event\.key !== 'Tab'/)
  assert.match(gate, /FOCUSABLE_SELECTOR/)
})

test('gerbang video mengunci gulir halaman dan menghormati prefers-reduced-motion', () => {
  assert.match(gate, /body\.style\.overflow = 'hidden'/)
  assert.match(gate, /previousOverflow/)
  assert.match(gate, /prefers-reduced-motion: reduce/)
  // Animasi dimatikan total, bukan sekadar dipercepat: elemen langsung opacity 1.
  assert.match(css, /@media \(prefers-reduced-motion: reduce\) \{\s*\.intro-gate-logo,[\s\S]{0,200}animation: none; opacity: 1;/)
})

test('lapisan gerbang video berada di atas toast dan modal', () => {
  assert.match(css, /\.intro-gate \{\s*position: fixed; inset: 0; z-index: 2000;/)
  assert.match(css, /\.intro-gate-video/)
  assert.match(css, /\.intro-gate-scrim/)
  assert.match(css, /\.intro-gate-control:focus-visible/)
  assert.match(css, /\.intro-gate-card:focus-visible/)
  // Tinggi pakai svh agar tidak terpotong address bar seluler.
  assert.match(css, /\.intro-gate \{[\s\S]{0,120}min-height: 100svh;/)
  assert.doesNotMatch(css, /\.intro-gate-video \{[^}]*z-index/)
})

test('scrim adalah gradien gelap netral, bukan veil kertas', () => {
  const scrim = css.slice(css.indexOf('.intro-gate-scrim'), css.indexOf('.intro-gate-controls'))

  // Veil kertas rata .4 lama memutihkan video dan menghapus warnanya.
  assert.doesNotMatch(scrim, /rgba\(251, 249, 244/)
  // Gradien hitam netral: gelap di tepi atas/bawah, tipis di tengah.
  assert.match(scrim, /linear-gradient\(/)
  assert.match(scrim, /rgba\(6, 12, 22, \.30\) 0%/)
  // Stop tengah tetap .05: keterbacaan teks ditanggung alpha band .90, bukan
  // scrim. Menaikkan scrim hanya akan menggelapkan video tanpa menolong.
  assert.match(scrim, /rgba\(6, 12, 22, \.05\) 55%/)
  assert.match(scrim, /rgba\(6, 12, 22, \.34\) 100%/)
  // Veil permanen: tidak ada transisi karena blok sambutan selalu tampil.
  assert.doesNotMatch(scrim, /transition/)
  // Scrim hanya memisahkan kontrol dari frame, bukan menanggung keterbacaan
  // teks. Panel kertas dan tile sudah punya permukaan sendiri, jadi kadar di
  // atas .40 akan mengubah langit siang jadi navy pekat dan membunuh video.
  const topStop = Number(scrim.match(/rgba\(6, 12, 22, \.(\d+)\) 0%/)[1]) / 100
  assert.ok(topStop <= 0.34, `stop teratas scrim terlalu pekat: ${topStop}`)
})

test('tile navigasi: satu baris 6 kolom, lalu 3 dan 2 kolom di layar sempit', () => {
  // Bentuk referensi: satu baris 6 tile, bukan grid 3x2.
  assert.match(css, /\.intro-gate-nav \{[\s\S]{0,200}grid-template-columns: repeat\(6, minmax\(0, 1fr\)\)/)
  // Tile putih susu dengan teks navy, seperti referensi. Kaca gelap berlabel
  // putih membuat label tak terbaca di atas bagian video yang terang.
  assert.match(css, /\.intro-gate-card \{[\s\S]{0,300}background: rgba\(255, 255, 255, \.55\)/)
  assert.match(css, /\.intro-gate-card \{[\s\S]{0,300}flex-direction: column/)
  assert.match(css, /\.intro-gate-card-label \{[\s\S]{0,220}color: #0b2347;/)
  // Tile setara: tidak ada lagi tile "utama" navy solid. Di referensi keenam
  // tile tampil sama, jadi atribut `primary` sudah dihapus dari JSX.
  assert.doesNotMatch(gate, /is-primary/)
  assert.doesNotMatch(css, /\.intro-gate-card\.is-primary/)
  assert.match(css, /@media \(max-width: 1023px\) \{[\s\S]{0,160}grid-template-columns: repeat\(3, minmax\(0, 1fr\)\)/)
  assert.match(css, /@media \(max-width: 767px\) \{[\s\S]{0,200}grid-template-columns: repeat\(2, minmax\(0, 1fr\)\)/)
  // .intro-gate memakai overflow: hidden; di mobile isi gerbang bisa lebih
  // tinggi dari viewport, jadi sumbu Y harus bisa digulir atau tile terakhir
  // tak terjangkau.
  assert.match(css, /@media \(max-width: 767px\) \{\s*\.intro-gate \{ padding: 18px 14px; overflow-y: auto; \}/)
  // `backdrop-filter` SENGAJA tidak ada, dan ini hasil salinan referensi, bukan
  // kelalaian: seluruh CSS brida.jatengprov.go.id memuat nol kemunculan
  // `backdrop-filter` dan nol `blur`. Yang terlihat lumer di screenshot Jateng
  // adalah motion blur yang sudah terbakar di berkas video mereka. Blur CSS di
  // sini dulu (12px, lalu 16px) justru membuat band terbaca abu keruh karena
  // melumerkan kusen pintu gelap di belakangnya.
  assert.doesNotMatch(css, /\.intro-gate-headline \{[^}]*backdrop-filter: (?!none)/)
  assert.doesNotMatch(css, /\.intro-gate-card \{[^}]*backdrop-filter: (?!none)/)
  // Lebar band dan lebar kolom teks dipisah: band 860px, judul dibatasi.
  // Batas `px` saja tidak cukup: `clamp()` mengecilkan font mengikuti lebar
  // layar, jadi pada 768 judul muat satu baris penuh dan band terbaca sebagai
  // bar lagi. Batas `em` ikut menyusut bersama font dan menjaga pecah dua baris.
  assert.match(css, /\.intro-gate-headline \{[\s\S]{0,300}max-width: 860px;/)
  assert.match(css, /\.intro-gate-title \{[\s\S]{0,300}max-width: min\(520px, 14\.5em\);/)
  // Transparansi dihormati: panel dan tile jadi opak tanpa blur, video tetap ada.
  assert.match(css, /@media \(prefers-reduced-transparency: reduce\) \{[\s\S]{0,520}\.intro-gate-headline \{ background: #ffffff; backdrop-filter: none; \}/)
})

test('latar gerbang memakai navy tetap, tidak ikut tema terang/gelap', () => {
  // Token tema berubah di mode gelap sehingga gerbang tidak lagi tampil sama.
  assert.match(css, /\.intro-gate \{\s*position: fixed; inset: 0; z-index: 2000;[\s\S]{0,160}background: #0b2347;/)
  assert.match(css, /\.intro-gate-video \{[\s\S]{0,160}background: #0b2347;/)
})

test('konten sambutan mengapung di atas video, tanpa plat selebar layar', () => {
  const welcome = css.slice(css.indexOf('.intro-gate-welcome {'), css.indexOf('.intro-gate-logo {'))

  // Ini regresi inti: plat kertas .96 + border + garis kuning + radius selebar
  // layar membuat gerbang terbaca sebagai kotak modal, bukan halaman sambutan.
  assert.doesNotMatch(welcome, /background:/)
  assert.doesNotMatch(welcome, /border/)
  assert.doesNotMatch(welcome, /box-shadow/)
  assert.match(welcome, /padding: 0;/)
  // Band putih, bukan kertas ivory `251, 249, 244` yang terbaca krem.
  //
  // Alpha band .58, bukan .55 salinan referensi. Angka referensi `#FFFFFF8C`
  // (.549) menghasilkan 4.66:1 untuk kicker navy — lolos AA tapi tanpa margin.
  // .58 menaikkannya ke 4.90:1 sambil tetap membiarkan gedung di belakang band
  // terbaca. Batas atas .58: di atas itu gedung hilang dan panel kembali terbaca
  // sebagai kartu modal.
  assert.match(css, /\.intro-gate-headline \{[\s\S]{0,400}background: rgba\(255, 255, 255, \.58\);/)
  assert.doesNotMatch(css, /\.intro-gate-headline \{[^}]*rgba\(251, 249, 244/)
  const bandAlpha = Number(css.match(/\.intro-gate-headline \{[^}]*rgba\(255, 255, 255, \.(\d+)\)/)[1]) / 100
  assert.ok(bandAlpha >= 0.52, `alpha band terlalu rendah, kontras judul tidak lagi aman: ${bandAlpha}`)
  assert.ok(bandAlpha <= 0.58, `alpha band terlalu pekat, gedung di belakang band jadi tak terlihat: ${bandAlpha}`)
  // Tile tetap LEBIH TIPIS dari band seperti referensi, tapi TIDAK lagi .49.
  // Referensi memakai `#FFFFFF7D` (.49); diukur di browser, label 12px navy di
  // atas komposit tile-tergelap (255 × .49 = 125) hanya 3.79:1 — gagal WCAG AA.
  // .55 adalah alpha terendah yang memberi margin aman (4.66:1).
  const cardAlpha = Number(css.match(/\.intro-gate-card \{[^}]*background: rgba\(255, 255, 255, \.(\d+)\)/)[1]) / 100
  assert.ok(cardAlpha < bandAlpha, `alpha tile (${cardAlpha}) harus lebih tipis dari band (${bandAlpha})`)
  assert.ok(cardAlpha >= 0.54, `alpha tile terlalu tipis untuk menahan label navy: ${cardAlpha}`)
  assert.ok(cardAlpha <= 0.58, `alpha tile terlalu pekat untuk referensi Jateng: ${cardAlpha}`)

  // Penjaga kontras yang sebenarnya: hitung rasio WCAG untuk kasus terburuk, yaitu
  // saat tile/band menimpa bagian frame yang nyaris hitam sehingga kompositnya
  // paling gelap. Ini yang menangkap regresi alpha jauh lebih andal daripada
  // sekadar membandingkan angka alpha.
  const srgb = (v) => { const x = v / 255; return x <= 0.03928 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4 }
  const lum = ([r, g, b]) => 0.2126 * srgb(r) + 0.7152 * srgb(g) + 0.0722 * srgb(b)
  const ratioVsBlack = (hex, alpha) => {
    const rgb = [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16))
    const bg = lum([255 * alpha, 255 * alpha, 255 * alpha])
    return (bg + 0.05) / (lum(rgb) + 0.05)
  }
  assert.ok(ratioVsBlack('#0b2347', cardAlpha) >= 4.5, `label tile gagal AA: ${ratioVsBlack('#0b2347', cardAlpha).toFixed(2)}:1`)
  assert.ok(ratioVsBlack('#0b2347', bandAlpha) >= 4.5, `kicker gagal AA: ${ratioVsBlack('#0b2347', bandAlpha).toFixed(2)}:1`)
  assert.ok(ratioVsBlack('#0f172a', bandAlpha) >= 4.5, `judul gagal AA: ${ratioVsBlack('#0f172a', bandAlpha).toFixed(2)}:1`)
  assert.match(css, /\.intro-gate-title \{[\s\S]{0,300}color: #0f172a;/)
  // Kicker digelapkan dari emas `#805d08` ke navy: emas hanya 3.6:1 di atas
  // komposit band .68, gagal AA.
  assert.match(css, /\.intro-gate-kicker \{[\s\S]{0,300}color: #0b2347;/)
  assert.doesNotMatch(css, /\.intro-gate-kicker \{[^}]*#805d08/)
  // Logo duduk di atas video (di luar band), tapi varian navy tetap yang dipakai.
  assert.match(gate, /import logoRumahBrida from '\.\.\/assets\/image\/logo-fix\.webp'/)
  // Bentuk poster Jateng: siku tajam tanpa bayangan. Radius membulat membuat
  // band terbaca sebagai kartu melayang, bukan bidang halaman.
  assert.match(css, /\.intro-gate-headline \{[^}]*border-radius: 0;/)
  assert.doesNotMatch(css, /\.intro-gate-headline \{[^}]*box-shadow/)
  // 860px adalah batas bawah, bukan angka bebas: caption papan nama di video
  // terbakar selebar ~805px pada 1440 dan duduk di ketinggian band. Band yang
  // lebih sempit (Jateng 568px) membiarkan ujung caption menyembul di sisinya.
  assert.match(css, /\.intro-gate-headline \{[^}]*max-width: 860px;/)
})


