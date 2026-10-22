import { useCallback, useEffect, useRef, useState } from 'react'
import { ExternalLink, FileText, Globe, Megaphone, Pause, Play, Trophy } from 'lucide-react'
import { FaInstagram, FaYoutube } from 'react-icons/fa6'
// Wordmark navy dari logo-fix.webp. Logo kini duduk di panel kertas terang di
// dalam gerbang, jadi varian navy inilah yang terbaca; varian putih
// (logo-fix-dark.png) hilang total di atas kertas.
import logoRumahBrida from '../assets/image/logo-fix.webp'

// Aset publik Vite: disalin apa adanya ke dist/media/ saat build, jadi ikut ter-deploy
// tanpa masuk ke bundel JS. Jangan pindahkan ke src/assets karena akan di-hash ulang.
const VIDEO_SRC = '/media/intro-rumah-brida.mp4'

const FOCUSABLE_SELECTOR = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

// Video sambutan tidak punya track audio (di-encode dengan -an). Autoplay tetap
// wajib muted supaya Safari/iOS tidak memblokir pemutaran otomatis.

// Di bawah lebar ini video 8,4 MB tidak di-mount sama sekali, jadi tidak pernah
// diunduh. Latar memakai foto yang sudah ter-cache untuk hero.
const NARROW_QUERY = '(max-width: 767px)'

// Kartu navigasi di bawah blok sambutan. Semua tujuan di sini sudah terbukti
// publik: rute /riset dan /inovasi sengaja tidak dipakai karena keduanya
// adminOnly di Header.jsx, dan gerbang ini adalah layar pertama yang dilihat
// pengunjung tanpa sesi.
const NAV_CARDS = [
  { key: 'website', label: 'Website', desc: 'Beranda Rumah BRIDA', href: '/', icon: Globe },
  { key: 'info-publik', label: 'Info Publik', desc: 'Dokumen & hasil riset', href: '/info-publik', icon: FileText },
  { key: 'lomba', label: 'Lomba', desc: 'Pendaftaran kompetisi', href: '/lomba/pendaftaran', icon: Trophy },
  { key: 'lapor', label: 'Lapor!', desc: 'SP4N-LAPOR', href: 'https://sp4n.lapor.go.id/', icon: Megaphone, external: true },
  { key: 'instagram', label: 'Instagram', desc: '@brida.sulteng', href: 'https://www.instagram.com/brida.sulteng?igsi=MXNmZ3Fyb2owbWdiag==', icon: FaInstagram, external: true },
  { key: 'youtube', label: 'YouTube', desc: '@bridasulteng', href: 'https://youtube.com/@bridasulteng?si=yLs4H7PHbeSS09B1', icon: FaYoutube, external: true },
]

function prefersReducedMotion() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches
}

function isNarrowViewport() {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return false
  return window.matchMedia(NARROW_QUERY).matches
}


// onEnter(href) menandai gerbang sudah dilihat lalu berpindah rute. Gerbang
// tidak lagi punya fase: video berputar terus dan blok sambutan selalu di atasnya.
function IntroVideoGate({ onEnter }) {
  const videoRef = useRef(null)
  const gateRef = useRef(null)
  const [reducedMotion] = useState(prefersReducedMotion)
  const [narrow, setNarrow] = useState(isNarrowViewport)
  const [videoFailed, setVideoFailed] = useState(false)
  const [paused, setPaused] = useState(false)
  // Foto baru disembunyikan setelah frame pertama benar-benar tampil, supaya
  // tidak ada jeda navy di antara decode dan paint video pertama.
  const [videoStarted, setVideoStarted] = useState(false)

  // Video hanya diputar bila layar cukup lebar dan pengguna tidak meminta
  // gerak dikurangi. Selain itu latar jatuh ke foto statis.
  const showVideo = !narrow && !reducedMotion && !videoFailed

  // Diturunkan, bukan state terpisah: begitu showVideo jadi false (layar
  // menyempit, reduced-motion berubah, atau video gagal), kelas ini otomatis
  // hilang sehingga foto kembali tampil dan latar tidak kosong.
  const videoLive = showVideo && videoStarted

  useEffect(() => {
    if (typeof window.matchMedia !== 'function') return undefined

    const media = window.matchMedia(NARROW_QUERY)
    const sync = (event) => setNarrow(event.matches)
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  // Autoplay senyap; browser tetap boleh menolak (mode hemat daya, preferensi
  // pengguna), jadi kegagalan apa pun langsung memakai latar foto.
  useEffect(() => {
    if (!showVideo) return undefined

    const video = videoRef.current
    if (!video) return undefined

    let cancelled = false
    video.play().catch(() => {
      if (!cancelled) setVideoFailed(true)
    })

    return () => {
      cancelled = true
    }
  }, [showVideo])

  // Foto latar baru dilepas saat video sudah benar-benar bergerak. Kalau video
  // dijedakan pengguna, foto tetap tersembunyi: frame video masih terpampang,
  // jadi tidak perlu kembali ke foto.
  const handleVideoPlaying = useCallback(() => {
    setVideoStarted(true)
    setPaused(false)
  }, [])

  // WCAG 2.2.2: video yang berputar terus wajib bisa dijeda pengguna.
  const togglePlayback = useCallback(() => {
    const video = videoRef.current
    if (!video) return

    if (video.paused) video.play().catch(() => setVideoFailed(true))
    else video.pause()
  }, [])

  // Fokus dipasang di container, bukan di kartu pertama: pengunjung yang
  // menekan Enter karena refleks tidak langsung terlempar keluar gerbang.
  useEffect(() => {
    gateRef.current?.focus()
  }, [])

  // Kunci gulir halaman di belakang gerbang, pola sama dengan DeleteItemModal.
  useEffect(() => {
    const { body, documentElement } = document
    const previousOverflow = body.style.overflow
    const previousPaddingRight = body.style.paddingRight
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth

    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`

    return () => {
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPaddingRight
    }
  }, [])


  useEffect(() => {
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        onEnter('/')
        return
      }

      if (event.key !== 'Tab') return

      const gate = gateRef.current
      if (!gate) return

      const focusable = Array.from(gate.querySelectorAll(FOCUSABLE_SELECTOR)).filter((element) => element.offsetParent !== null)

      if (focusable.length === 0) {
        event.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      const isInside = gate.contains(active)

      if (event.shiftKey && (!isInside || active === first)) {
        event.preventDefault()
        last.focus()
      } else if (!event.shiftKey && (!isInside || active === last)) {
        event.preventDefault()
        first.focus()
      }
    }

    document.addEventListener('keydown', handleKeyDown)
    return () => document.removeEventListener('keydown', handleKeyDown)
  }, [onEnter])

  // Tautan internal ditangani sebagai navigasi SPA supaya flag sesi ikut
  // tertulis; tautan eksternal dibiarkan membuka tab baru apa adanya.
  const handleCardClick = (event, card) => {
    if (card.external) return
    event.preventDefault()
    onEnter(card.href)
  }

  return (
    <div
      className={`intro-gate${videoLive ? ' is-video-live' : ''}`}
      ref={gateRef}
      role="dialog"
      aria-modal="true"
      aria-label="Sambutan Rumah BRIDA"
      tabIndex={-1}
    >
      {showVideo && (
        <video
          className="intro-gate-video"
          ref={videoRef}
          src={VIDEO_SRC}
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden="true"
          tabIndex={-1}
          onError={() => setVideoFailed(true)}
          onPlaying={handleVideoPlaying}
          onPlay={() => setPaused(false)}
          onPause={() => setPaused(true)}
        />
      )}

      {/* Foto gedung BRIDA: latar tetap di mobile, reduced-motion, dan saat video
          gagal. Selalu opacity 1 sejak awal dan baru dilepas oleh
          .is-video-live setelah frame pertama video benar-benar tampil, supaya
          tidak ada jeda kertas kosong antara decode dan paint. */}
      <div className="intro-gate-photo" aria-hidden="true" />

      {/* Scrim gradien hitam netral: gelap di tepi, hampir bening di tengah,
          supaya logo dan tile punya pijakan tanpa memudarkan video. */}
      <div className="intro-gate-scrim" aria-hidden="true" />

      {showVideo && (
        <div className="intro-gate-controls" role="group" aria-label="Kontrol video sambutan">
          <button
            className="intro-gate-control"
            type="button"
            onClick={togglePlayback}
            aria-label={paused ? 'Putar video' : 'Jeda video'}
            title={paused ? 'Putar video' : 'Jeda video'}
          >
            {paused ? <Play size={20} aria-hidden="true" /> : <Pause size={20} aria-hidden="true" />}
          </button>
        </div>
      )}

      <div className="intro-gate-welcome">
        {/* Lockup identitas duduk di LUAR band, langsung di atas video: crest
            berbentuk siluet rumah (atap + badan menyatu dalam satu `clip-path`)
            yang tepi bawahnya menempel rata dengan tepi atas band, sehingga
            crest dan band terbaca sebagai satu bentuk — rumah di atas tanah,
            bukan dua kotak bertumpuk. Logo navy duduk di dalam badan rumah.
            Tetap SEBELUM `.intro-gate-headline`; invariant lamanya tidak
            berubah, hanya bingkainya yang kini berupa atap. */}
        <div className="intro-gate-crest">
          <img className="intro-gate-logo" src={logoRumahBrida} alt="BRIDA Provinsi Sulawesi Tengah" />
        </div>
        <div className="intro-gate-headline">
          <p className="intro-gate-kicker">Selamat Datang</p>
          <h1 className="intro-gate-title">BRIDA Provinsi Sulawesi Tengah</h1>
        </div>

        <nav className="intro-gate-nav" aria-label="Navigasi cepat Rumah BRIDA">
          {NAV_CARDS.map((card) => {
            const Icon = card.icon

            return (
              <a
                key={card.key}
                className="intro-gate-card"
                href={card.href}
                onClick={(event) => handleCardClick(event, card)}
                {...(card.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
              >
                <span className="intro-gate-card-icon" aria-hidden="true"><Icon /></span>
                <span className="intro-gate-card-text">
                  <span className="intro-gate-card-label">
                    {card.label}
                    {card.external && <ExternalLink className="intro-gate-card-out" size={13} aria-hidden="true" />}
                  </span>
                  <span className="intro-gate-card-desc">{card.desc}</span>
                </span>
              </a>
            )
          })}
        </nav>
      </div>
    </div>
  )
}

export default IntroVideoGate

