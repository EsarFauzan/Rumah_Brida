import { useEffect, useRef } from 'react'
import { ArrowUpRight } from 'lucide-react'

/**
 * Kartu akses cepat dengan sorotan yang mengikuti kursor.
 *
 * Teknik sorotan diadaptasi dari Lightswind "Glowing Cards" dan
 * "Interactive Gradient Card". Bedanya, komponen aslinya merender isi kartu
 * dua kali (lapisan overlay hasil cloneElement) supaya efek glow bisa
 * ditumpuk. Kalau dipakai untuk navigasi, DOM jadi berisi anchor ganda —
 * tab order dobel dan pembaca layar membacakan tiap tautan dua kali.
 * Di sini sorotan ditumpuk lewat pseudo-element pada <a> asli, jadi tetap
 * satu node dan satu anchor per tautan.
 *
 * Posisi kursor ditulis ke CSS custom property (--glow-x/--glow-y) melalui
 * requestAnimationFrame, bukan useState, sehingga pointer yang bergerak tidak
 * memicu re-render React sama sekali.
 */
function QuickAccessCard({ href, icon, title, description }) {
  const cardRef = useRef(null)
  const frameRef = useRef(0)

  useEffect(() => () => {
    if (frameRef.current) window.cancelAnimationFrame(frameRef.current)
  }, [])

  const trackPointer = (event) => {
    // Layar sentuh tidak punya hover; jangan pasang sorotan di posisi tap.
    if (event.pointerType === 'touch') return

    const node = cardRef.current
    if (!node) return

    const { clientX, clientY } = event
    if (frameRef.current) window.cancelAnimationFrame(frameRef.current)

    frameRef.current = window.requestAnimationFrame(() => {
      frameRef.current = 0
      const rect = node.getBoundingClientRect()
      node.style.setProperty('--glow-x', `${clientX - rect.left}px`)
      node.style.setProperty('--glow-y', `${clientY - rect.top}px`)
    })
  }

  return (
    <a
      ref={cardRef}
      className="service-access-card"
      href={href}
      onPointerEnter={trackPointer}
      onPointerMove={trackPointer}
    >
      <span className="service-access-top">
        <span className="service-access-icon">{icon}</span>
        <ArrowUpRight className="service-arrow" size={16} aria-hidden="true" />
      </span>
      <span className="service-access-copy">
        <strong>{title}</strong>
        <small>{description}</small>
      </span>
    </a>
  )
}

export default QuickAccessCard
