// Penyimpanan tema global (light/dark) dengan persistensi localStorage.
// Pola listener sama dengan authStore: setTheme memberi tahu pelanggan lewat
// listener sederhana, hook useTheme membacanya dengan useSyncExternalStore.
const STORAGE_KEY = 'rumah-brida-theme'

let currentTheme = detectInitialTheme()
const listeners = new Set()

function detectInitialTheme() {
  try {
    const stored = localStorage.getItem(STORAGE_KEY)
    if (stored === 'dark' || stored === 'light') {
      return stored
    }
  } catch {
    // localStorage bisa saja diblokir (mode privat/iframe); abaikan.
  }

  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
}

function notify() {
  listeners.forEach((listener) => listener())
}

// Terapkan tema ke <html> lewat DUA penanda sekaligus:
//  - data-theme="dark"  -> dipakai CSS legacy (App.css/ServiceDesign.css) dan varian `dark:` Tailwind.
//  - class "dark"       -> dibaca plugin Lightswind, yang menulis aturannya sebagai `.dark .btn-3d-*`
//                          dan blok token `.dark{...}`. Tanpa class ini seluruh aturan dark
//                          Lightswind tidak pernah match, sehingga tokennya tertahan di nilai terang.
// Keduanya disatukan di sini supaya titik init dan titik toggle tidak bisa menyimpang.
function applyTheme(theme) {
  if (typeof document === 'undefined') {
    return
  }

  const root = document.documentElement
  root.dataset.theme = theme
  root.classList.toggle('dark', theme === 'dark')
}

export function getTheme() {
  return currentTheme
}

export function setTheme(theme) {
  if (theme !== 'dark' && theme !== 'light') {
    return
  }

  currentTheme = theme

  try {
    localStorage.setItem(STORAGE_KEY, theme)
  } catch {
    // Gagal simpan tidak boleh menggagalkan pergantian tema.
  }

  applyTheme(theme)
  notify()
}

export function toggleTheme() {
  setTheme(currentTheme === 'dark' ? 'light' : 'dark')
}

export function subscribeTheme(listener) {
  listeners.add(listener)

  return () => listeners.delete(listener)
}

// Selaraskan <html> dengan tema yang sudah dideteksi modul ini. Dipanggil tanpa syarat
// supaya class `dark` ikut terpasang walau inline script di index.html sudah mengisi
// data-theme lebih dulu (kalau hanya dijaga `!dataset.theme`, class akan terlewat).
applyTheme(currentTheme)
