import { useCallback, useEffect, useId, useRef } from 'react'
import { AlertTriangle, Trash2, X } from 'lucide-react'

/**
 * Satu-satunya dialog konfirmasi destruktif di aplikasi.
 *
 * Menggabungkan dua sistem modal legacy:
 * - `DeleteItemModal` (radius 10px, ikon amber `Trash2`) — dipakai 5 halaman, jadi rupa ini yang jadi acuan.
 * - `ConfirmModal` lama (kotak peringatan + target bergaya chip) — perilakunya dipertahankan,
 *   tapi sekarang punya focus-trap, scroll-lock, dan pemulihan fokus yang sebelumnya tidak ada.
 *
 * Kelasnya sengaja tetap `.modal-*` supaya aturan CSS, media query mobile, dan
 * `prefers-reduced-motion` yang sudah ada langsung berlaku tanpa duplikasi.
 * `DeleteItemModal` dihapus; namanya hanya tersisa di komentar sebagai jejak asal.
 */

const FOCUSABLE_SELECTOR = 'button:not([disabled]), [href], input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'

function ConfirmModal({
  open,
  title = 'Hapus Item?',
  description = 'Apakah Anda yakin ingin menghapus',
  target,
  warning = 'Data akan dihapus secara permanen dan tidak dapat dikembalikan.',
  confirmLabel = 'Hapus',
  deletingLabel = 'Menghapus...',
  isProcessing = false,
  onConfirm,
  onCancel,
}) {
  const dialogRef = useRef(null)
  const cancelRef = useRef(null)
  const triggerRef = useRef(null)

  const uid = useId()
  const titleId = `${uid}-title`
  const descriptionId = `${uid}-description`

  const requestClose = useCallback(() => {
    if (isProcessing) return
    onCancel()
  }, [isProcessing, onCancel])

  // Kunci gulir + pindahkan fokus masuk, lalu kembalikan ke elemen pemicu saat ditutup.
  useEffect(() => {
    if (!open) return undefined

    const { body, documentElement } = document
    const previousOverflow = body.style.overflow
    const previousPaddingRight = body.style.paddingRight
    const scrollbarWidth = window.innerWidth - documentElement.clientWidth

    triggerRef.current = document.activeElement
    cancelRef.current?.focus()

    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) body.style.paddingRight = `${scrollbarWidth}px`

    return () => {
      body.style.overflow = previousOverflow
      body.style.paddingRight = previousPaddingRight

      const trigger = triggerRef.current
      triggerRef.current = null

      if (trigger instanceof HTMLElement && body.contains(trigger)) trigger.focus()
    }
  }, [open])

  useEffect(() => {
    if (!open) return undefined

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        event.preventDefault()
        requestClose()
        return
      }

      if (event.key !== 'Tab') return

      const dialog = dialogRef.current
      const focusable = dialog ? dialog.querySelectorAll(FOCUSABLE_SELECTOR) : []

      if (focusable.length === 0) {
        event.preventDefault()
        return
      }

      const first = focusable[0]
      const last = focusable[focusable.length - 1]
      const active = document.activeElement
      const isInside = dialog.contains(active)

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
  }, [open, requestClose])

  if (!open) return null

  const hasTarget = typeof target === 'string' ? target.trim().length > 0 : Boolean(target)

  const handleOverlayMouseDown = (event) => {
    if (event.target === event.currentTarget) requestClose()
  }

  return (
    <div className="modal-overlay" onMouseDown={handleOverlayMouseDown}>
      <div
        className="modal-card"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        aria-describedby={descriptionId}
        ref={dialogRef}
      >
        <button
          className="modal-close"
          type="button"
          aria-label="Tutup dialog"
          disabled={isProcessing}
          onClick={requestClose}
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="modal-icon" aria-hidden="true"><Trash2 size={25} /></div>

        <h2 className="modal-title" id={titleId}>{title}</h2>

        <p className="modal-description" id={descriptionId}>
          {description}{hasTarget && <> <span className="modal-target">{target}</span></>}?
        </p>

        {warning && (
          <p className="modal-warning">
            <AlertTriangle size={15} aria-hidden="true" />
            <span>{warning}</span>
          </p>
        )}

        <div className="modal-actions">
          <button className="modal-button" type="button" disabled={isProcessing} onClick={requestClose} ref={cancelRef}>
            Batal
          </button>
          <button className="modal-button is-danger" type="button" disabled={isProcessing} onClick={onConfirm}>
            {isProcessing ? (<><span className="modal-spinner" aria-hidden="true" />{deletingLabel}</>) : confirmLabel}
          </button>
        </div>
      </div>
    </div>
  )
}

export default ConfirmModal
