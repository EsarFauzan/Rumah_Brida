# UI/UX Reference Libraries — Rumah BRIDA

> Katalog referensi eksternal untuk pengembangan UI/UX Rumah BRIDA.
> **Status: hasil eksplorasi terverifikasi.** Seluruh angka dan daftar di bawah diambil dari
> sumber machine-readable resmi (registry JSON, `llms.txt`, `sitemap.xml`) atau dari halaman
> yang benar-benar dibuka pada sesi ini. Klaim yang tidak dapat diverifikasi ditandai eksplisit.
>
> **Tanggal eksplorasi: tidak tercatat.** Tanggal penulisan dokumen ini juga tidak diklaim sebagai
> tanggal riset. `lastmod` pada sitemap Animata menunjukkan `2026-09-14`; itu tanggal server
> Animata, bukan tanggal eksplorasi.
>
> Dokumen ini **bukan** instruksi memasang paket. Saat eksplorasi tidak ada dependency yang
> diinstal dan tidak ada kode aplikasi yang diubah.
>
> **Status itu sudah tidak berlaku.** Tailwind CSS v4 dan Lightswind kini benar-benar terpasang di
> proyek; lihat "Konteks proyek yang relevan" di bawah dan AGENTS.md Bagian 9 sub-bagian
> "Tailwind CSS v4 dan Lightswind".

---

## Daftar Isi

1. [Tujuan dan Ruang Lingkup](#1-tujuan-dan-ruang-lingkup)
2. [Lightswind](#2-lightswind)
3. [React Bits](#3-react-bits)
4. [Animata](#4-animata)
5. [Hover.dev](#5-hoverdev)
6. [Perbandingan Keempat Pustaka](#6-perbandingan-keempat-pustaka)
7. [Indeks Referensi berdasarkan Kebutuhan](#7-indeks-referensi-berdasarkan-kebutuhan)
8. [Prosedur Penggunaan Referensi](#8-prosedur-penggunaan-referensi)
9. [Riwayat dan Keterbatasan Eksplorasi](#9-riwayat-dan-keterbatasan-eksplorasi)
10. [Sumber Resmi](#10-sumber-resmi)

---

## 1. Tujuan dan Ruang Lingkup

Dokumen ini adalah **indeks referensi eksternal** untuk pekerjaan desain dan pengembangan
antarmuka Rumah BRIDA. Isinya katalog empat pustaka komponen/animasi pihak ketiga:

| # | Pustaka | Alamat utama | Model distribusi |
|---|---|---|---|
| 1 | Lightswind | <https://lightswind.com/> | Copy-paste + CLI, sebagian Pro |
| 2 | React Bits | <https://www.reactbits.dev/> | Copy-paste + CLI, gratis (MIT + Commons Clause) |
| 3 | Animata | <https://animata.design/> | Copy-paste + CLI shadcn, gratis |
| 4 | Hover.dev | <https://www.hover.dev/> | Sebagian gratis, sebagian berbayar (Pro) |

**Dokumen ini adalah katalog referensi, bukan instruksi untuk memasang atau memakai semua
komponen sekaligus.** Membaca dokumen ini tidak mengubah proyek. Setiap adopsi komponen wajib
lolos [Prosedur Penggunaan Referensi](#8-prosedur-penggunaan-referensi) dan aturan proyek di
`AGENTS.md` (Bagian 9, 14, 16.2) — terutama larangan menambah dependency tanpa izin eksplisit.

### Konteks proyek yang relevan

Rumah BRIDA memakai React 19 + Vite dengan **CSS biasa** (`App.css`, `ServiceDesign.css`) sebagai
sistem styling utama, ditambah token `data-theme` light/dark.

**Status integrasi saat ini — bukan lagi "belum ada yang terpasang":**

- **Tailwind CSS v4 sudah terpasang** (`tailwindcss` + `@tailwindcss/vite`). Yang diimpor hanya
  `theme.css` dan `utilities.css` — **tanpa preflight** — dan `tailwind.css` dimuat terakhir di
  `main.jsx`. Tailwind berperan sebagai pelengkap, bukan pengganti CSS legacy.
- **Lightswind 3.2.5 sudah terpasang** (`lightswind` di `dependencies`,
  `frontend/src/components/lightswind/`, `@plugin 'lightswind/plugin'` di `tailwind.css`), dengan
  `clsx` + `tailwind-merge` di dependencies untuk helper `cn()` di `frontend/src/lib/utils.ts`.
- Konsekuensinya: **Lightswind adalah satu-satunya pustaka di dokumen ini yang sudah punya jalur
  integrasi nyata**, dan **Tailwind bukan lagi penghalang** untuk React Bits, Animata, maupun
  Hover.dev. Yang masih membutuhkan dependency baru adalah engine animasi: **Framer Motion,
  GSAP, dan Three.js**. Setiap penambahan tetap wajib izin eksplisit (AGENTS.md Bagian 16.2).
- Rincian keputusan integrasi (tanpa preflight, utilities unlayered, dua penanda tema, jembatan
  token `@theme`, dan keterbatasannya) ada di AGENTS.md Bagian 9 sub-bagian "Tailwind CSS v4 dan
  Lightswind". Dokumen ini sengaja tidak mengulanginya.

### Penanda yang dipakai

| Penanda | Arti |
|---|---|
| **Terverifikasi** | Diambil dari registry JSON / `llms.txt` / sitemap / halaman yang benar-benar dibuka |
| **Terverifikasi (HTTP 200)** | URL diuji dan merespons 200 |
| **Belum diverifikasi** | Nama berasal dari registry/sitemap; halaman detail belum dibuka |
| 🔒 / **Pro** | Konten berbayar; kode tidak dapat dibaca |
| ⚠️ | Data saling bertentangan — dipertahankan apa adanya, **jangan** disimpulkan sendiri |

---

## 2. Lightswind

### 2.1 Identitas dan Karakteristik

| Item | Detail | Status |
|---|---|---|
| Nama | Lightswind UI | Terverifikasi |
| Alamat | <https://lightswind.com/> | Terverifikasi |
| Versi yang tertera di footer situs | `v3.2.4` | Terverifikasi |
| Versi paket npm di proyek | `lightswind@3.2.5` (dependency produksi) | Terverifikasi dari `package.json` |
| Pembuat | "A product by MUHILAN and team" | Terverifikasi |
| Klaim popularitas | "Loved and used by 150k+ developers"; "1.2k/wk" (unduhan npm) | Klaim situs, tidak diverifikasi independen |
| Model | Copy-paste component library + CLI + MCP server | Terverifikasi |
| Stack | React 19, Next.js 15, TypeScript, Tailwind CSS v3 & v4, Framer Motion | Terverifikasi dari halaman komponen |
| Struktur | Components (218), Blocks (89 kategori), Templates, Playground, Pricing | Terverifikasi |

**Karakteristik penting:** Lightswind **bukan** pustaka komponen yang di-import dari npm. Paket
`lightswind` di npm berisi **CLI** (`bin/lightswind.js`) dan **MCP server**
(`dist/mcp/index.js`) — terverifikasi dari `bin` pada `package-lock.json` proyek. Kode komponen
disalin ke dalam proyek.

### 2.2 Struktur Website dan Navigasi

Sidebar dokumentasi (terverifikasi dari HTML halaman komponen) membagi komponen menjadi grup
berikut, dengan jumlah yang **tertera di situs**:

| Grup di sidebar | Jumlah di situs | Jumlah di registry | Catatan |
|---|---|---|---|
| 3D Elements | 30 | 28 | ⚠️ selisih 2 |
| AI Components | 2 | (bagian dari `components`) | — |
| Components | 50 | 55 | ⚠️ selisih 5 |
| Background | 39 | 38 | ⚠️ selisih 1 |
| Button | 12 | 12 | cocok |
| Cursor | 6 | 7 | ⚠️ selisih 1 |
| Liquid Glass | 15 | (bagian dari `ui`) | — |
| Text | 10 | 10 | cocok |

> ⚠️ **Ketidakkonsistenan yang dipertahankan.** Hitungan sidebar situs berbeda dari hitungan
> registry JSON. Registry memakai `meta.category` dengan 11 nilai; sidebar situs memakai grup
> presentasi yang tidak identik (mis. "Liquid Glass" dan "AI Components" tidak ada sebagai
> kategori registry). **Keduanya dicatat; tidak disatukan.** Total registry tetap 218.

Filter di halaman `/components`: `Animated (165)`, `Professional (55)`, `Pro (92)`.

### 2.3 Kategori dan Jumlah Komponen (218 item, 11 kategori)

Dihitung langsung dari `https://lightswind.com/api/registry` (`items[]`, field `meta.category`).
Semua item bertipe `registry:ui`.

| Kategori (`meta.category`) | Jumlah |
|---|---|
| `components` | 55 |
| `ui` | 41 |
| `background` | 38 |
| `3d` | 28 |
| `form` | 15 |
| `button` | 12 |
| `text` | 10 |
| `cursor` | 7 |
| `layout` | 6 |
| `navigation` | 4 |
| `utility` | 2 |
| **Total** | **218** |

#### Distribusi dependency seluruh registry

| Dependency | Jumlah item memakainya |
|---|---|
| `tailwind-merge` | 154 |
| `clsx` | 154 |
| `framer-motion` | 104 |
| `lucide-react` | 73 |
| `gsap` | 8 |
| `three` | 8 |
| `@types/three` | 8 |
| `@react-three/drei` | 2 |
| `@react-three/fiber` | 2 |
| `recharts` | 1 |
| `cobe` | 1 |
| `input-otp` | 1 |
| `simplex-noise` | 1 |
| `react-day-picker` | 1 |
| `embla-carousel-react` | 1 |

**Implikasi:** 104 dari 218 komponen memerlukan `framer-motion`; 8 memerlukan `three`. Untuk
proyek yang belum memakai Framer Motion, mayoritas komponen animasi Lightswind menambah
dependency berat.

### 2.4 Daftar Lengkap Komponen (218)

Seluruh nama di bawah adalah `name` dari registry (slug). Kolom Dependencies adalah isi `dependencies[]` pada item tersebut. Halaman dokumentasi mengikuti pola `https://lightswind.com/components/<slug>` (lihat 2.6 untuk catatan pola URL).\n
#### 3D Elements (28 item)

| Slug (registry) | Title | Dependencies |
|---|---|---|
| `3d-beam-circle` | 3D Beam Circle | clsx, tailwind-merge |
| `3d-bend-carousel` | 3D Bend Carousel | lucide-react, clsx, tailwind-merge |
| `3d-carousel` | 3D Carousel | lucide-react |
| `3d-glass-coin-carousel` | 3D Glass Coin Carousel |  |
| `3d-hover-gallery` | 3D Hover Gallery | framer-motion, lucide-react, clsx, tailwind-merge |
| `3d-image-carousel` | 3d Image Carousel | lucide-react |
| `3d-image-pageflip` | 3D Image Pageflip | lucide-react, clsx, tailwind-merge |
| `3d-image-ring` | 3d Image Ring | framer-motion, clsx, tailwind-merge |
| `3d-image-slider` | 3D Image Slider | framer-motion |
| `3d-marquee` | 3D Marquee | framer-motion |
| `3d-model-viewer` | 3D Model Viewer | three, @types/three, @react-three/fiber, @react-three/drei |
| `3d-perspective-card` | 3D Perspective Card |  |
| `3d-scroll-trigger` | 3D Scroll Trigger | clsx, tailwind-merge |
| `3d-slider` | 3D Slider |  |
| `3d-smokey-frame` | 3D Smokey Frame | clsx, tailwind-merge |
| `angled-slider` | Angled Slider | framer-motion, clsx, tailwind-merge |
| `ascii-wave` | Ascii Wave |  |
| `beam-circle` | Beam Circle | framer-motion, lucide-react |
| `chain-carousel` | Chain Carousel | framer-motion, lucide-react |
| `cool-slide-gallery` | Cool Slide Gallery | framer-motion, lucide-react, clsx, tailwind-merge |
| `hanging-id-card` | Hanging Id Card | clsx, tailwind-merge |
| `infinite-drift` | Infinite Drift | clsx, tailwind-merge |
| `infinite-drift-2` | Infinite Drift 2 | clsx, tailwind-merge |
| `interactive-card-gallery` | Interactive Card Gallery | clsx, tailwind-merge |
| `plasma-globe` | Plasma Globe |  |
| `scroll-carousel` | Scroll Carousel | gsap, lucide-react, clsx, tailwind-merge |
| `sparkle-navbar` | Sparkle Navbar | gsap |
| `stylish-carousel` | Stylish Carousel | framer-motion, lucide-react, clsx, tailwind-merge |

#### Background (38 item)

| Slug (registry) | Title | Dependencies |
|---|---|---|
| `animated-bubble-particles` | Animated Bubble Particles | clsx, tailwind-merge |
| `animated-flow` | Animated Flow | clsx, tailwind-merge |
| `animated-grain` | Animated Grain | clsx, tailwind-merge |
| `animated-particles` | Animated Particles | clsx, tailwind-merge |
| `animated-wave` | Animated Wave | three, @types/three, simplex-noise, clsx, tailwind-merge |
| `aurora-background` | Aurora Background | clsx, tailwind-merge |
| `aurora-shader` | Aurora Shader |  |
| `beam-grid-background` | Beam Grid Background |  |
| `celestial-rays` | Celestial Rays | three, @types/three, @react-three/fiber, @react-three/drei, clsx, tailwind-merge |
| `cosmic-dust` | Cosmic Dust |  |
| `cosmic-singularity` | Cosmic Singularity | framer-motion, three, @types/three |
| `cyber-hive` | Cyber Hive | framer-motion, three, @types/three |
| `dot-grid-background` | Dot Grid Background |  |
| `ether-waves` | Ether Waves | framer-motion, three, @types/three |
| `fall-beam-background` | Fall Beam Background | framer-motion |
| `fluid-chrome` | Fluid Chrome | framer-motion, three, @types/three |
| `gradient-background` | Gradient Background |  |
| `gradient-bars` | Gradient Bars | clsx, tailwind-merge |
| `grid-dot-backgrounds` | Grid Dot Backgrounds | clsx, tailwind-merge |
| `hell-background` | Hell Background |  |
| `holographic-wave` | Holographic Wave |  |
| `interactive-grid-background` | Interactive Grid Background |  |
| `liquid-surface` | Liquid Surface | three, @types/three, gsap, clsx, tailwind-merge |
| `magnetic-field` | Magnetic Field | framer-motion |
| `nebula-flow` | Nebula Flow | framer-motion |
| `neural-link` | Neural Link | framer-motion |
| `particles-background` | Particles Background |  |
| `quantum-field` | Quantum Field | framer-motion |
| `rays-background` | Rays Background | framer-motion, clsx, tailwind-merge |
| `reflect-background` | Reflect Background |  |
| `satin-flow` | Satin Flow | framer-motion |
| `shader-background` | Shader Background |  |
| `smokey-background` | Smokey Background |  |
| `sparkle-particles` | Sparkle Particles |  |
| `stripes-background` | Stripes Background | clsx, tailwind-merge |
| `vector-flow` | Vector Flow | framer-motion |
| `wave-background` | Wave Background | framer-motion |
| `wavy-ripple-background` | Wavy Ripple Background |  |

#### Button (12 item)

| Slug (registry) | Title | Dependencies |
|---|---|---|
| `border-beam` | Border Beam | framer-motion, clsx, tailwind-merge |
| `confetti-button` | Confetti Button | lucide-react, clsx, tailwind-merge |
| `fluid-button` | Fluid Button |  |
| `glitch-button` | Glitch Button |  |
| `gradient-button` | Gradient Button |  |
| `holo-button` | Holo Button |  |
| `liquid-glass-button` | Liquid Glass Button | framer-motion, lucide-react, clsx, tailwind-merge |
| `magnetic-button` | Magnetic Button | framer-motion, clsx, tailwind-merge |
| `ripple-button` | Ripple Button |  |
| `shine-button` | Shine Button |  |
| `stardust-button` | Stardust Button |  |
| `trial-button` | Trial Button | clsx, tailwind-merge |

#### Components (55 item)

| Slug (registry) | Title | Dependencies |
|---|---|---|
| `ai-aurora-blob` | Ai Aurora Blob | framer-motion, lucide-react |
| `ai-code-block` | Ai Code Block | framer-motion, lucide-react, clsx, tailwind-merge |
| `ai-gooey-blob` | Ai Gooey Blob | framer-motion, lucide-react |
| `ai-loading-state` | Ai Loading State | framer-motion, lucide-react, clsx, tailwind-merge |
| `ai-prompt-bar` | Ai Prompt Bar | framer-motion, lucide-react, clsx, tailwind-merge |
| `ai-sidebar` | Ai Sidebar | framer-motion, lucide-react, clsx, tailwind-merge |
| `ai-usage-chart` | Ai Usage Chart | framer-motion, lucide-react, clsx, tailwind-merge |
| `animated-copy-button` | Animated Copy Button | framer-motion, lucide-react, clsx, tailwind-merge |
| `animated-notification` | Animated Notification | framer-motion, lucide-react, clsx, tailwind-merge |
| `cinematic-scroll` | Cinematic Scroll | framer-motion, clsx, tailwind-merge |
| `code-hover-cards` | Code Hover Cards | lucide-react, clsx, tailwind-merge |
| `count-up` | Count Up | framer-motion, clsx, tailwind-merge |
| `dock` | Dock | framer-motion, clsx, tailwind-merge |
| `draggable-reorder-list` | Draggable Reorder List | framer-motion, lucide-react, clsx, tailwind-merge |
| `drag-order-list` | Drag Order List | framer-motion, lucide-react |
| `electro-border` | Electro Border |  |
| `expandable-search-bar` | Expandable Search Bar | framer-motion, lucide-react, clsx, tailwind-merge |
| `expandable-speed-dial` | Expandable Speed Dial | framer-motion, lucide-react, clsx, tailwind-merge |
| `fluid-action-panel` | Fluid Action Panel | framer-motion, lucide-react, clsx, tailwind-merge |
| `glass-folder` | Glass Folder | clsx, tailwind-merge |
| `globe` | Globe | cobe, clsx, tailwind-merge |
| `glowing-cards` | Glowing Cards | clsx, tailwind-merge |
| `grain-carousel` | Grain Carousel | lucide-react, clsx, tailwind-merge |
| `hamburger-menu-overlay` | Hamburger Menu Overlay | lucide-react, clsx, tailwind-merge |
| `image-reveal` | Image Reveal | framer-motion, lucide-react |
| `image-trail-effect` | Image Trail Effect | clsx, tailwind-merge |
| `interactive-card` | Interactive Card | framer-motion, clsx, tailwind-merge |
| `interactive-gradient-card` | Interactive Gradient Card | clsx, tailwind-merge |
| `invoice-printer` | Invoice Printer | framer-motion, lucide-react, clsx, tailwind-merge |
| `iphone16-pro` | Iphone16 Pro | lucide-react |
| `knowledge-convergence` | Knowledge Convergence | framer-motion, clsx, tailwind-merge |
| `lens` | Lens | framer-motion, clsx, tailwind-merge |
| `magic-card` | Magic Card | clsx, tailwind-merge |
| `magic-loader` | Magic Loader | framer-motion, clsx, tailwind-merge |
| `marquee-menu` | Marquee Menu | framer-motion, clsx, tailwind-merge |
| `morphing-navigation` | Morphing Navigation | framer-motion, clsx, tailwind-merge |
| `orbit-card` | Orbit Card |  |
| `ripple-loader` | Ripple Loader | framer-motion |
| `scroll-cards` | Scroll Cards | gsap, clsx, tailwind-merge |
| `scroll-list` | Scroll List | framer-motion |
| `scroll-timeline` | Scroll Timeline | framer-motion, lucide-react, clsx, tailwind-merge |
| `seasonal-hover-cards` | Seasonal Hover Cards | clsx, tailwind-merge |
| `shader-card` | Shader Card | clsx, tailwind-merge |
| `slide-to-confirm` | Slide To Confirm | framer-motion, lucide-react, clsx, tailwind-merge |
| `sliding-cards` | Sliding Cards | clsx, tailwind-merge |
| `sliding-logo-marquee` | Sliding Logo Marquee | lucide-react, clsx, tailwind-merge |
| `spectrum-loader` | Spectrum Loader | framer-motion, clsx, tailwind-merge |
| `stack-list` | Stack List | framer-motion, lucide-react |
| `team-carousel` | Team Carousel | framer-motion, lucide-react, clsx, tailwind-merge |
| `terminal-card` | Terminal Card | framer-motion, lucide-react, clsx, tailwind-merge |
| `top-loader` | Top Loader | clsx, tailwind-merge |
| `top-sticky-bar` | Top Sticky Bar | framer-motion, clsx, tailwind-merge |
| `trusted-users` | Trusted Users | lucide-react, clsx, tailwind-merge |
| `woofy-hover-image` | Woofy Hover Image | clsx, tailwind-merge |
| `world-map` | World Map | framer-motion, lucide-react, clsx, tailwind-merge |

#### Cursor (7 item)

| Slug (registry) | Title | Dependencies |
|---|---|---|
| `canvas-confetti-cursor` | Canvas Confetti Cursor |  |
| `cursor-wave` | Cursor Wave | clsx, tailwind-merge |
| `grain-cursor` | Grain Cursor |  |
| `particle-orbit-effect` | Particle Orbit Effect | clsx, tailwind-merge |
| `smokey-cursor` | Smokey Cursor |  |
| `smooth-cursor` | Smooth Cursor | framer-motion, clsx, tailwind-merge |
| `sparkle-cursor` | Sparkle Cursor | gsap |

#### Form (15 item)

| Slug (registry) | Title | Dependencies |
|---|---|---|
| `calendar` | Calendar | framer-motion, lucide-react, react-day-picker, clsx, tailwind-merge |
| `checkbox` | Checkbox | lucide-react, clsx, tailwind-merge |
| `command` | Command | lucide-react, clsx, tailwind-merge |
| `form` | Form | framer-motion, clsx, tailwind-merge |
| `input` | Input | framer-motion, clsx, tailwind-merge |
| `input-otp` | Input OTP | lucide-react, input-otp, clsx, tailwind-merge |
| `label` | Label | clsx, tailwind-merge |
| `radio-group` | Radio Group | clsx, tailwind-merge |
| `range-slider` | Range Slider | framer-motion, clsx, tailwind-merge |
| `select` | Select | framer-motion, lucide-react, clsx, tailwind-merge |
| `slider` | Slider | clsx, tailwind-merge |
| `switch` | Switch | clsx, tailwind-merge |
| `textarea` | Textarea | clsx, tailwind-merge |
| `toggle` | Toggle | clsx, tailwind-merge |
| `toggle-group` | Toggle Group | clsx, tailwind-merge |

#### Layout (6 item)

| Slug (registry) | Title | Dependencies |
|---|---|---|
| `accordion` | Accordion | lucide-react, clsx, tailwind-merge |
| `aspect-ratio` | Aspect Ratio | clsx, tailwind-merge |
| `resizable` | Resizable | lucide-react, clsx, tailwind-merge |
| `scroll-area` | Scroll Area | clsx, tailwind-merge |
| `separator` | Separator | clsx, tailwind-merge |
| `tabs` | Tabs | framer-motion, clsx, tailwind-merge |

#### Navigation (4 item)

| Slug (registry) | Title | Dependencies |
|---|---|---|
| `breadcrumb` | Breadcrumb | lucide-react, clsx, tailwind-merge |
| `navigation-menu` | Navigation Menu | lucide-react, clsx, tailwind-merge |
| `pagination` | Pagination | lucide-react, clsx, tailwind-merge |
| `sidebar` | Sidebar | framer-motion, lucide-react, clsx, tailwind-merge |

#### Text (10 item)

| Slug (registry) | Title | Dependencies |
|---|---|---|
| `3d-scroll-paragraph` | 3D Scroll Paragraph | gsap, clsx, tailwind-merge |
| `aurora-text-effect` | Aurora Text Effect | clsx, tailwind-merge |
| `looping-words` | Looping Words | framer-motion, clsx, tailwind-merge |
| `rolling-text-3d` | Rolling Text 3D | gsap, clsx, tailwind-merge |
| `scroll-reveal` | Scroll Reveal | framer-motion, clsx, tailwind-merge |
| `shiny-text` | Shiny Text | framer-motion, clsx, tailwind-merge |
| `text-particle-animation` | Text Particle Animation |  |
| `text-scroll-marquee` | Text Scroll Marquee | framer-motion, clsx, tailwind-merge |
| `typing-text` | Typing Text | framer-motion, clsx, tailwind-merge |
| `video-text` | Video Text | framer-motion, clsx, tailwind-merge |

#### UI (41 item)

| Slug (registry) | Title | Dependencies |
|---|---|---|
| `ai-prompt` | Ai Prompt | framer-motion, lucide-react, clsx, tailwind-merge |
| `alert` | Alert | lucide-react, clsx, tailwind-merge |
| `alert-dialog` | Alert Dialog | framer-motion, clsx, tailwind-merge |
| `avatar` | Avatar | clsx, tailwind-merge |
| `badge` | Badge | clsx, tailwind-merge |
| `button` | Button | clsx, tailwind-merge |
| `card` | Card | clsx, tailwind-merge |
| `carousel` | Carousel | lucide-react, embla-carousel-react, clsx, tailwind-merge |
| `chart` | Chart | recharts, clsx, tailwind-merge |
| `collapsible` | Collapsible | framer-motion, clsx, tailwind-merge |
| `context-menu` | Context Menu | framer-motion, lucide-react, clsx, tailwind-merge |
| `dialog` | Dialog | framer-motion, lucide-react |
| `dot-pattern` | Dot Pattern | clsx, tailwind-merge |
| `drawer` | Drawer | framer-motion, lucide-react, clsx, tailwind-merge |
| `dropdown-menu` | Dropdown Menu | framer-motion, clsx, tailwind-merge |
| `hover-card` | Hover Card | framer-motion, clsx, tailwind-merge |
| `liquid-fluid` | Liquid Fluid | framer-motion, gsap |
| `liquid-glass-alert` | Liquid Glass Alert | framer-motion, lucide-react, clsx, tailwind-merge |
| `liquid-glass-alert-dialog` | Liquid Glass Alert Dialog | framer-motion, lucide-react, clsx, tailwind-merge |
| `liquid-glass-avatar` | Liquid Glass Avatar | framer-motion, clsx, tailwind-merge |
| `liquid-glass-badge` | Liquid Glass Badge | framer-motion, lucide-react, clsx, tailwind-merge |
| `liquid-glass-card` | Liquid Glass Card | framer-motion, clsx, tailwind-merge |
| `liquid-glass-chart` | Liquid Glass Chart | framer-motion, clsx, tailwind-merge |
| `liquid-glass-checkbox` | Liquid Glass Checkbox | framer-motion, lucide-react, clsx, tailwind-merge |
| `liquid-glass-collapsible` | Liquid Glass Collapsible | framer-motion, lucide-react, clsx, tailwind-merge |
| `liquid-glass-dialog` | Liquid Glass Dialog | framer-motion, lucide-react, clsx, tailwind-merge |
| `liquid-glass-input` | Liquid Glass Input | lucide-react, clsx, tailwind-merge |
| `liquid-glass-input-otp` | Liquid Glass Input OTP | framer-motion, clsx, tailwind-merge |
| `liquid-glass-select` | Liquid Glass Select | framer-motion, lucide-react, clsx, tailwind-merge |
| `liquid-glass-slider` | Liquid Glass Slider | framer-motion, clsx, tailwind-merge |
| `liquid-glass-switch` | Liquid Glass Switch | framer-motion, lucide-react, clsx, tailwind-merge |
| `menubar` | Menubar | framer-motion, clsx, tailwind-merge |
| `popover` | Popover | framer-motion, lucide-react, clsx, tailwind-merge |
| `progress` | Progress | clsx, tailwind-merge |
| `sheet` | Sheet | framer-motion, lucide-react, clsx, tailwind-merge |
| `skeleton` | Skeleton | clsx, tailwind-merge |
| `stepper` | Stepper | framer-motion, lucide-react, clsx, tailwind-merge |
| `table` | Table | lucide-react, clsx, tailwind-merge |
| `toast` | Toast | framer-motion, lucide-react, clsx, tailwind-merge |
| `toaster` | Toaster | framer-motion |
| `tooltip` | Tooltip | framer-motion, clsx, tailwind-merge |

#### Utility (2 item)

| Slug (registry) | Title | Dependencies |
|---|---|---|
| `cool-theme-toggle` | Cool Theme Toggle | framer-motion, lucide-react, clsx, tailwind-merge |
| `toggle-theme` | Toggle Theme | lucide-react, clsx, tailwind-merge |



### 2.5 Katalog Blocks (89 kategori) - terverifikasi

Sumber: https://lightswind.com/blocks . Halaman menyatakan **"559+ Premium React Blocks & Sections"** dan **"89 Categories"**, tetapi `<title>` halaman berbunyi **"340+ React Section Blocks"**.

> [!WARNING]
> **Ketidakkonsistenan angka yang dipertahankan.**
>
> - Klaim headline halaman: **559+** blocks.
> - Klaim `<title>`: **340+** blocks.
> - Jumlah badge per kategori yang benar-benar dirender: **567**.
>
> Ketiganya dicatat. Angka **567** adalah hasil penjumlahan badge `N sections` pada 89 kartu kategori, dan hanya angka itu yang dapat dihitung ulang. Perbedaan dengan klaim "559+" **tidak diselesaikan** di sini - perlu verifikasi lanjutan.

URL di bawah diambil dari atribut `href` kartu kategori (bukan ditebak).

| # | Kategori | Sections | URL |
|---|---|---|---|
| 1 | Animated 3D Blocks | 9 | <https://lightswind.com/blocks/animated-3d-blocks> |
| 2 | Animated AI Prompt | 2 | <https://lightswind.com/blocks/animated-ai-prompt> |
| 3 | Animated AI Hero | 4 | <https://lightswind.com/blocks/animated-ai-hero> |
| 4 | Animated Analytics | 3 | <https://lightswind.com/blocks/animated-analytics> |
| 5 | Animated App Shell & Layouts | 1 | <https://lightswind.com/blocks/animated-app-shell> |
| 6 | Animated Authentication | 4 | <https://lightswind.com/blocks/animated-auth> |
| 7 | Animated Background | 3 | <https://lightswind.com/blocks/animated-background> |
| 8 | Animated Card | 8 | <https://lightswind.com/blocks/animated-card> |
| 9 | Animated Career | 1 | <https://lightswind.com/blocks/animated-career> |
| 10 | Animated Connect & Integrations | 2 | <https://lightswind.com/blocks/animated-connect> |
| 11 | Animated Dashboard | 2 | <https://lightswind.com/blocks/animated-dashboard> |
| 12 | Animated Dropdown | 1 | <https://lightswind.com/blocks/animated-dropdown> |
| 13 | Animated E-Commerce | 2 | <https://lightswind.com/blocks/animated-ecommerce> |
| 14 | Animated Features | 1 | <https://lightswind.com/blocks/animated-features> |
| 15 | Animated Forms | 3 | <https://lightswind.com/blocks/animated-forms> |
| 16 | Animated Hero | 12 | <https://lightswind.com/blocks/animated-hero> |
| 17 | Animated Menubar | 3 | <https://lightswind.com/blocks/animated-menubar> |
| 18 | Animated Scroll | 2 | <https://lightswind.com/blocks/animated-scroll> |
| 19 | Animated Sidebar | 5 | <https://lightswind.com/blocks/animated-sidebar> |
| 20 | Animated Upload | 2 | <https://lightswind.com/blocks/animated-upload> |
| 21 | Animated Profile | 3 | <https://lightswind.com/blocks/animated-profile> |
| 22 | Animated OTP | 1 | <https://lightswind.com/blocks/animated-otp> |
| 23 | Animated Pricing | 4 | <https://lightswind.com/blocks/animated-pricing> |
| 24 | Animated Subscription | 1 | <https://lightswind.com/blocks/animated-subscription> |
| 25 | 3D Blocks | 0 | <https://lightswind.com/blocks/3d-blocks> |
| 26 | AdTech & Analytics | 17 | <https://lightswind.com/blocks/ad-tech> |
| 27 | AI & Neural | 8 | <https://lightswind.com/blocks/ai> |
| 28 | AI Agents | 17 | <https://lightswind.com/blocks/ai-agents> |
| 29 | AI Analytics | 8 | <https://lightswind.com/blocks/ai-analytics> |
| 30 | AI Hero | 0 | <https://lightswind.com/blocks/ai-hero> |
| 31 | AI Prompt | 0 | <https://lightswind.com/blocks/ai-prompt> |
| 32 | AI Search | 5 | <https://lightswind.com/blocks/ai-search> |
| 33 | Analytics | 23 | <https://lightswind.com/blocks/analytics> |
| 34 | App Shell & Layouts | 16 | <https://lightswind.com/blocks/app-shell> |
| 35 | Application Settings | 5 | <https://lightswind.com/blocks/settings> |
| 36 | Authentication | 11 | <https://lightswind.com/blocks/auth> |
| 37 | Background | 5 | <https://lightswind.com/blocks/background> |
| 38 | Bento Showcase | 7 | <https://lightswind.com/blocks/bento> |
| 39 | Billing & Plans | 7 | <https://lightswind.com/blocks/billing> |
| 40 | Blog | 10 | <https://lightswind.com/blocks/blog> |
| 41 | Card | 1 | <https://lightswind.com/blocks/card> |
| 42 | Career | 0 | <https://lightswind.com/blocks/career> |
| 43 | Case Studies | 10 | <https://lightswind.com/blocks/case-study> |
| 44 | Changelogs | 10 | <https://lightswind.com/blocks/changelog> |
| 45 | Cloud Infrastructure | 17 | <https://lightswind.com/blocks/cloud-infrastructure> |
| 46 | Contact | 7 | <https://lightswind.com/blocks/contact> |
| 47 | CTA | 8 | <https://lightswind.com/blocks/cta> |
| 48 | Dashboard | 0 | <https://lightswind.com/blocks/dashboard> |
| 49 | Data & Admin | 16 | <https://lightswind.com/blocks/data-admin> |
| 50 | Data Science & ML | 2 | <https://lightswind.com/blocks/data-science> |
| 51 | Developer & API | 13 | <https://lightswind.com/blocks/developer-platform> |
| 52 | Developer Tools | 6 | <https://lightswind.com/blocks/dev-tools> |
| 53 | Device Mockups | 2 | <https://lightswind.com/blocks/mockups> |
| 54 | Dropdown | 0 | <https://lightswind.com/blocks/dropdown> |
| 55 | E-Commerce | 9 | <https://lightswind.com/blocks/ecommerce> |
| 56 | EdTech Pro | 2 | <https://lightswind.com/blocks/edtech-pro> |
| 57 | Enterprise Admin | 13 | <https://lightswind.com/blocks/enterprise-admin> |
| 58 | FAQ | 5 | <https://lightswind.com/blocks/faq> |
| 59 | Features | 10 | <https://lightswind.com/blocks/features> |
| 60 | FinTech & Web3 | 6 | <https://lightswind.com/blocks/fintech> |
| 61 | FinTech Pro | 13 | <https://lightswind.com/blocks/fintech-pro> |
| 62 | Footers | 6 | <https://lightswind.com/blocks/footer> |
| 63 | Forms | 9 | <https://lightswind.com/blocks/forms> |
| 64 | Gallery | 4 | <https://lightswind.com/blocks/gallery> |
| 65 | HealthTech & Wellness | 2 | <https://lightswind.com/blocks/health-tech> |
| 66 | Hero | 13 | <https://lightswind.com/blocks/hero> |
| 67 | Interactive Primitives | 2 | <https://lightswind.com/blocks/primitives> |
| 68 | Legal & Compliance | 2 | <https://lightswind.com/blocks/legal-tech> |
| 69 | Logistics & Supply Chain | 2 | <https://lightswind.com/blocks/logistics-pro> |
| 70 | Logo | 16 | <https://lightswind.com/blocks/logo> |
| 71 | Media Mention Bars | 5 | <https://lightswind.com/blocks/media-mentions> |
| 72 | Menubar | 0 | <https://lightswind.com/blocks/menubar> |
| 73 | Navigation | 5 | <https://lightswind.com/blocks/navigation> |
| 74 | Newsletter | 4 | <https://lightswind.com/blocks/newsletter> |
| 75 | Page | 2 | <https://lightswind.com/blocks/page> |
| 76 | Pipeline Visualizers | 10 | <https://lightswind.com/blocks/pipeline-visualizers> |
| 77 | Portfolio Sections | 18 | <https://lightswind.com/blocks/portfolio> |
| 78 | Pricing | 32 | <https://lightswind.com/blocks/pricing> |
| 79 | Professional Onboarding | 2 | <https://lightswind.com/blocks/onboarding-pro> |
| 80 | SaaS Sections | 13 | <https://lightswind.com/blocks/saas> |
| 81 | Scroll | 1 | <https://lightswind.com/blocks/scroll> |
| 82 | Security & DevSecOps | 13 | <https://lightswind.com/blocks/security-ops> |
| 83 | Sidebar | 7 | <https://lightswind.com/blocks/sidebar> |
| 84 | Social & Community | 5 | <https://lightswind.com/blocks/social> |
| 85 | Stats | 3 | <https://lightswind.com/blocks/stats> |
| 86 | Steps | 3 | <https://lightswind.com/blocks/steps> |
| 87 | Team | 10 | <https://lightswind.com/blocks/team> |
| 88 | Testimonials | 7 | <https://lightswind.com/blocks/testimonials> |
| 89 | Timeline | 3 | <https://lightswind.com/blocks/timeline> |
| | **Total** | **567** | |

Catatan: **7 kategori berisi 0 sections** (3D Blocks, AI Hero, AI Prompt, Career, Dashboard, Dropdown, Menubar) - halaman kategori ada tetapi belum berisi block. Ini kondisi situs, bukan kesalahan pencatatan.

### 2.6 Pola URL Dokumentasi Komponen

Pola terverifikasi: `https://lightswind.com/components/<slug>` dengan `<slug>` = field `name` pada registry.

**Seluruh 218 slug diuji HTTP** pada sesi ini (satu request per slug). Hasil:

| Hasil | Jumlah |
|---|---|
| HTTP 200 | **210** |
| HTTP 404 | **8** |

**8 slug yang 404** (halaman komponen tidak ada pada path tersebut):

| Slug | URL yang 404 |
|---|---|
| `ai-prompt` | https://lightswind.com/components/ai-prompt |
| `aurora-background` | https://lightswind.com/components/aurora-background |
| `cursor-wave` | https://lightswind.com/components/cursor-wave |
| `dot-pattern` | https://lightswind.com/components/dot-pattern |
| `interactive-card-gallery` | https://lightswind.com/components/interactive-card-gallery |
| `liquid-fluid` | https://lightswind.com/components/liquid-fluid |
| `menubar` | https://lightswind.com/components/menubar |
| `toaster` | https://lightswind.com/components/toaster |

Juga diuji: `draggable-3d-image-ring` -> **404** (slug yang benar adalah `3d-image-ring`, HTTP 200).

> [!IMPORTANT]
> **Slug registry tidak selalu sama dengan path import.** Contoh terverifikasi: komponen berjudul
> "Draggable 3D Image Ring" memiliki slug registry `3d-image-ring` (HTTP 200), sedangkan
> `draggable-3d-image-ring` **404**. Karena itu **jangan menyusun path import dari slug**. Selalu
> salin dari tab **"How to Import"** pada halaman komponen.

**Cakupan verifikasi URL:** **218 dari 218** slug diuji HTTP (210 -> 200, 8 -> 404). Tidak ada lagi
slug yang statusnya diasumsikan.

### 2.7 API dan Contoh Implementasi Terverifikasi

Hanya **satu** komponen yang props-nya dibaca penuh pada sesi ini: `shine-button`. Komponen lain
**belum diperiksa** tabel props-nya.

**Import (verbatim dari halaman):**

```tsx
import { ShineButton } from '@/components/lightswind/shine-button';
```

**Props (verbatim dari tabel halaman):**

| Name | Type | Default | Description | Required |
|---|---|---|---|---|
| `label` | `string` | `"Shine Button"` | Text to display inside the button. | Optional |
| `onClick` | `() => void` | `undefined` | Click handler function triggered on button press. | Optional |
| `className` | `string` | `''` | Optional Tailwind CSS classes for button customization. | Optional |
| `size` | `"sm" \| `"md"` \| `"lg"` | `"md"` | Controls padding and font size of the button. | Optional |
| `bgColor` | `string` | `linear-gradient(325deg, hsl(217 100% 56%) 0%, hsl(194 100% 69%) 55%, hsl(217 100% 56%) 90%)` | Sets background. Accepts solid hex (e.g. `#10b981`) or full CSS gradient string. | Optional |

**Basic Usage (verbatim):**

```tsx
import { ShineButton } from '@/components/lightswind/shine-button';

<ShineButton
  label="Donate Now"
  size="lg"
  bgColor="linear-gradient(325deg, hsl(217 100% 56%) 0%, hsl(194 100% 69%) 55%, hsl(217 100% 56%) 90%)"
  onClick={() => alert('Thanks for your support!')}
/>
```

Halaman komponen Lightswind memiliki tab: **Preview**, **Code**, **CLI**, **Open Sandbox**,
**How to Import**, **Props**, **Basic Usage**.
### 2.8 Metode Penggunaan dan Dependensi

Tiga jalur yang dinyatakan situs:

1. **Copy-paste** - salin kode komponen dari tab Code ke `components/ui/` atau
   `components/lightswind/`.
2. **CLI** - footer situs menampilkan `npx i lightswind@latest` (verbatim). CLI juga dipakai untuk
   mengambil blocks: "Use `npx lightswind` CLI ... to fetch blocks instantly".
3. **MCP server** - halaman `/components/mcp-server`; paket npm mengekspos binary
   `lightswind-ui-mcp` -> `dist/mcp/index.js` (terverifikasi dari `package-lock.json`).

**Dependensi runtime yang harus ada** (dari registry): `clsx`, `tailwind-merge` (154 item),
`framer-motion` (104), `lucide-react` (73), lalu `gsap`/`three` untuk subset kecil.

**Prasyarat di proyek ini (sudah terpenuhi):** alias `@` -> `src` (lihat `frontend/vite.config.js`),
helper `cn` di `frontend/src/lib/utils.ts`, plugin Tailwind `@plugin 'lightswind/plugin'` di
`frontend/src/tailwind.css`, serta class `dark` pada `<html>` yang disinkronkan inline script
`frontend/index.html` **dan** `themeStore.js` (plugin Lightswind menulis aturan `.dark ...`,
sedangkan proyek menandai tema lewat `data-theme`; keduanya harus ditulis bersama).

### 2.9 Lisensi

Verbatim dari footer `lightswind.com/pricing`:

> 2. Open-source components are distributed under standard MIT license terms. Pro and Enterprise
>    assets are subject to individual commercial license agreements.

Footer juga menautkan halaman **MIT License**, **Terms & Conditions**, **Privacy Policy**, dan
**Refund Policy**.

**Implikasi:** komponen open-source MIT; blocks/aset Pro dan Enterprise **tidak** otomatis boleh
dipakai hanya karena dapat diakses. Filter `Pro (92)` di katalog menandai 92 item berbayar.
Halaman `/pricing` menyatakan model "Pay once, Enjoy forever" tetapi **angka harga tidak berhasil
terbaca** pada sesi ini (halaman merender harga secara dinamis). **Harga belum diverifikasi.**

### 2.10 Keterbatasan Eksplorasi Lightswind

| Aspek | Status |
|---|---|
| Registry JSON (218 item: nama, title, kategori, dependencies, source code) | **Terbaca penuh** |
| Halaman `/blocks` (89 kategori + jumlah + URL) | **Terbaca penuh** |
| Halaman detail komponen | **1 dari 218** dibaca penuh (`shine-button`); 218 URL diuji status HTTP |
| Tabel props komponen | **1 dari 218** |
| Halaman `/components/installation` | **Gagal** - konten tidak ter-render (hanya shell navigasi) |
| Halaman `/pricing` (angka harga) | **Gagal** - harga tidak terbaca |
| Halaman block individual | **Belum dibuka** - hanya katalog kategori |
| Komponen Pro (92) | **Tidak dapat dibaca** - berbayar |
| Verifikasi HTTP seluruh slug | **218 dari 218** (210 -> 200, 8 -> 404) |

---

## 3. React Bits

### 3.1 Identitas dan Karakteristik

| Item | Detail | Status |
|---|---|---|
| Nama | React Bits | Terverifikasi |
| Alamat | https://www.reactbits.dev/ (homepage di registry: `https://reactbits.dev`) | Terverifikasi |
| Model | Copy-paste + CLI (shadcn / jsrepo); source code menjadi milik proyek | Terverifikasi |
| Kategori | 5: Text Animations, Animations, Components, Micro, Backgrounds | Terverifikasi |
| Varian | 4 flavour per komponen: `JS-CSS`, `JS-TW`, `TS-CSS`, `TS-TW` | Terverifikasi |
| Lisensi | MIT + Commons Clause | Terverifikasi |
| Peta mesin | `llms.txt` (674 baris) + `r/registry.json` (1.274 entri) | Terverifikasi |
| Versi produk berbayar | React Bits Pro (terpisah, di `pro.reactbits.dev`) | Terverifikasi |

### 3.2 Peta Katalog

Dua sumber resmi memberi angka yang **berbeda cakupan** - keduanya dicatat:

| Sumber | Isi | Jumlah |
|---|---|---|
| `https://www.reactbits.dev/llms.txt` | Komponen gratis, per kategori | **217** |
| `https://www.reactbits.dev/r/registry.json` | Entri registry (komponen x 4 varian + sound) | **1.274** |

Rincian `llms.txt` per kategori (dihitung dari baris daftar di tiap heading):

| Kategori | Jumlah |
|---|---|
| Text Animations | 33 |
| Animations | 38 |
| Components | 48 |
| Micro | 35 |
| Backgrounds | 63 |
| **Total** | **217** |

Rincian `registry.json`:

| Kelompok | Jumlah |
|---|---|
| Entri `*-CSS` | 436 |
| Entri `*-TW` | 436 |
| Entri `*-JS` | 201 |
| Entri `*-TS` | 201 |
| **Total entri** | **1.274** |
| **Judul unik (`title`)** | **419** |

> [!WARNING]
> **Perbedaan angka yang dipertahankan.** `llms.txt` = 217 komponen; registry = 419 judul unik.
> Selisih **202** berasal dari: **201 komponen berawalan `Sound*`** (mis. `SoundPebble`,
> `SoundThock`, `SoundBraam`) yang **hanya ada di registry**, plus **1 komponen bernama `EvilEye`**.
> Artinya `llms.txt` **tidak** memuat seluruh isi registry. Jangan menganggap 217 sebagai total
> komponen React Bits.
>
Aritmetika varian **konsisten** dan dapat diturunkan: misalkan `x` komponen punya 4 varian dan `y`
hanya punya 2 (CSS + TW). Maka `x = 201` (jumlah entri `-JS`) dan `x + y = 436` (jumlah entri
`-CSS`), sehingga `y = 235`. Total = `4x + 2y` = `804 + 470` = **1.274** - cocok persis dengan
jumlah entri registry. Jadi: **201 komponen bervarian lengkap (4 flavour), 235 komponen hanya
varian CSS/TW.**

> [!NOTE]
> Satu angka masih **belum dijelaskan**: `x + y = 436` nama komponen, tetapi `title` unik hanya
> **419**. Selisih 17 kemungkinan besar berasal dari judul yang dipakai lebih dari satu komponen
> (mis. komponen yang muncul di dua kategori), tetapi hal ini **belum diverifikasi** dan tidak
> disimpulkan di sini.
### 3.3 Metode Instalasi (verbatim)

**CLI shadcn:**

```bash
npx shadcn@latest add @react-bits/SplitText-TS-TW
```

**CLI jsrepo:**

```bash
npx jsrepo@latest add https://reactbits.dev/r/<Component>-<LANG>-<STYLE>
```

**Manual:** buka tab Code pada halaman komponen, pilih bahasa dan styling, salin file ke proyek,
lalu instal dependency yang tertera di halaman itu.

Format identifier: `<Component>-<LANG>-<STYLE>` dengan `<LANG>` = `JS` | `TS` dan `<STYLE>` = `CSS` | `TW`.
`llms.txt` mencatat dua bentuk URL yang berbeda dan keduanya dipakai:

- CLI/jsrepo: `https://reactbits.dev/r/<Component>-<LANG>-<STYLE>` (contoh `.../r/SplitText-JS-CSS`)
- item JSON per komponen: `https://www.reactbits.dev/r/<Component>-<LANG>-<STYLE>.json`

> Hanya **satu** item JSON komponen yang dibaca penuh pada sesi ini
> (`AnimatedContent-JS-CSS`, lewat registry). Props/API komponen lain **belum diverifikasi**.

### 3.4 Dependensi (dihitung dari 1.274 entri registry)

| Dependency | Entri memakainya |
|---|---|
| `motion@^12.23.12` | 112 |
| `@hugeicons/core-free-icons@^4.3.3` | 112 |
| `@hugeicons/react@^1.1.10` | 104 |
| `gsap@^3.13.0` | 72 |
| `ogl@^1.0.11` | 40 |
| `three@^0.180.0` | 24 |
| `react-dom@^19.0.0` | 20 |
| `vgpu@^0.3.1` | 8 |
| `matter-js@^0.20.0` | 8 |
| `@gsap/react@^2.1.2` | 8 |
| `@react-three/fiber@^9.3.0` | 4 |
| `@react-three/drei@^10.7.4` | 4 |
| `@use-gesture/react@^10.2.27` | 4 |

**Banyak komponen tidak punya dependency sama sekali** (`dependencies: []`) - mis. `AcidSquares`,
`Antigravity`, `ASCIIText`, `Aurora`, `BorderGlow`, `ChromaGrid`, `CircularCarousel`,
`ClickSpark`, `Counter`, `Crosshair`. Ini kandidat paling murah untuk diadopsi.

Untuk proyek Rumah BRIDA (React 19; Tailwind tersedia tetapi hanya pelengkap, bukan sistem
styling utama; belum ada Motion/GSAP), komponen berdependency kosong pada varian **CSS** adalah
jalur dengan risiko terkecil.
### 3.5 Daftar Komponen per Kategori (217, dari `llms.txt`)

Nama, deskripsi, URL halaman, dan identifier CLI di bawah disalin dari `llms.txt` resmi. Deskripsi
dalam bahasa Inggris karena merupakan teks asli sumber. URL adalah halaman dokumentasi tiap
komponen (pola `/kategori/nama-kebab`).
#### Text Animations

- **ASCII Text** � Waving ASCII text that tilts toward the pointer, scrambles on hover and ripples on click. [https://www.reactbits.dev/text-animations/ascii-text](https://www.reactbits.dev/text-animations/ascii-text) (CLI: `ASCIIText`)
- **Blur Text** � Text starts blurred then crisply resolves for a soft-focus reveal effect. [https://www.reactbits.dev/text-animations/blur-text](https://www.reactbits.dev/text-animations/blur-text) (CLI: `BlurText`)
- **Circular Text** � Layouts characters around a circle with optional rotation animation. [https://www.reactbits.dev/text-animations/circular-text](https://www.reactbits.dev/text-animations/circular-text) (CLI: `CircularText`)
- **Count Up** � Animated number counter supporting formatting and decimals. [https://www.reactbits.dev/text-animations/count-up](https://www.reactbits.dev/text-animations/count-up) (CLI: `CountUp`)
- **Curved Loop** � Flowing looping text path along a customizable curve with drag interaction. [https://www.reactbits.dev/text-animations/curved-loop](https://www.reactbits.dev/text-animations/curved-loop) (CLI: `CurvedLoop`)
- **Decrypted Text** � Hacker-style decryption cycling random glyphs until resolving to real text. [https://www.reactbits.dev/text-animations/decrypted-text](https://www.reactbits.dev/text-animations/decrypted-text) (CLI: `DecryptedText`)
- **Depth Text** � Layered extruded type with parallax that shifts against the pointer. [https://www.reactbits.dev/text-animations/depth-text](https://www.reactbits.dev/text-animations/depth-text) (CLI: `DepthText`)
- **Echo Text** � Ghosted copies trail behind the text and settle into a single word. [https://www.reactbits.dev/text-animations/echo-text](https://www.reactbits.dev/text-animations/echo-text) (CLI: `EchoText`)
- **Falling Text** � Text that breaks apart and tumbles into a pile you can drag, throw and swipe, then flies back into place. [https://www.reactbits.dev/text-animations/falling-text](https://www.reactbits.dev/text-animations/falling-text) (CLI: `FallingText`)
- **Fold Text** � Lines unfold into place like creased paper opening flat. [https://www.reactbits.dev/text-animations/fold-text](https://www.reactbits.dev/text-animations/fold-text) (CLI: `FoldText`)
- **Fuzzy Text** � Vibrating fuzzy text with controllable hover intensity. [https://www.reactbits.dev/text-animations/fuzzy-text](https://www.reactbits.dev/text-animations/fuzzy-text) (CLI: `FuzzyText`)
- **Glitch Text** � RGB split and distortion glitch effect with jitter effects. [https://www.reactbits.dev/text-animations/glitch-text](https://www.reactbits.dev/text-animations/glitch-text) (CLI: `GlitchText`)
- **Gradient Text** � Living gradients inside your text: a sliding sweep, a drifting mesh or a swinging conic fan. [https://www.reactbits.dev/text-animations/gradient-text](https://www.reactbits.dev/text-animations/gradient-text) (CLI: `GradientText`)
- **Masked Heading** � A headline with a drifting colour mesh or image showing through, revealed word by word. [https://www.reactbits.dev/text-animations/masked-heading](https://www.reactbits.dev/text-animations/masked-heading) (CLI: `MaskedHeading`)
- **Particle Text** � Text assembles from drifting particles that scatter and reform on demand. [https://www.reactbits.dev/text-animations/particle-text](https://www.reactbits.dev/text-animations/particle-text) (CLI: `ParticleText`)
- **Rotating Text** � Cycles through multiple phrases with 3D rotate / flip transitions. [https://www.reactbits.dev/text-animations/rotating-text](https://www.reactbits.dev/text-animations/rotating-text) (CLI: `RotatingText`)
- **Scrambled Text** � Detects cursor position and applies a distortion effect to text. [https://www.reactbits.dev/text-animations/scrambled-text](https://www.reactbits.dev/text-animations/scrambled-text) (CLI: `ScrambledText`)
- **Scroll Float** � Text gently floats / parallax shifts on scroll. [https://www.reactbits.dev/text-animations/scroll-float](https://www.reactbits.dev/text-animations/scroll-float) (CLI: `ScrollFloat`)
- **Scroll Reveal** � Text gently unblurs and reveals on scroll. [https://www.reactbits.dev/text-animations/scroll-reveal](https://www.reactbits.dev/text-animations/scroll-reveal) (CLI: `ScrollReveal`)
- **Scroll Velocity** � Text marquee animatio - speed and distortion scale with user's scroll velocity. [https://www.reactbits.dev/text-animations/scroll-velocity](https://www.reactbits.dev/text-animations/scroll-velocity) (CLI: `ScrollVelocity`)
- **Shiny Text** � A sheen of light that sweeps across text, from soft bands to chrome-like reflections. [https://www.reactbits.dev/text-animations/shiny-text](https://www.reactbits.dev/text-animations/shiny-text) (CLI: `ShinyText`)
- **Shuffle** � Animated text reveal where characters shuffle before settling. [https://www.reactbits.dev/text-animations/shuffle](https://www.reactbits.dev/text-animations/shuffle) (CLI: `Shuffle`)
- **Split Flap Text** � Mechanical split-flap departure board that clacks through to each new phrase. [https://www.reactbits.dev/text-animations/split-flap-text](https://www.reactbits.dev/text-animations/split-flap-text) (CLI: `SplitFlapText`)
- **Split Text** � Splits text into characters / words for staggered entrance animation. [https://www.reactbits.dev/text-animations/split-text](https://www.reactbits.dev/text-animations/split-text) (CLI: `SplitText`)
- **Stroke Text** � Outlined letterforms draw themselves on, then flood with fill. [https://www.reactbits.dev/text-animations/stroke-text](https://www.reactbits.dev/text-animations/stroke-text) (CLI: `StrokeText`)
- **Tech Text** � A wordmark whose letters turn into dashed vector paths under the cursor. [https://www.reactbits.dev/text-animations/tech-text](https://www.reactbits.dev/text-animations/tech-text) (CLI: `TechText`)
- **Text Cursor** � Text or emoji that trails your cursor as stamped copies, a following chain or a ribbon of letters. [https://www.reactbits.dev/text-animations/text-cursor](https://www.reactbits.dev/text-animations/text-cursor) (CLI: `TextCursor`)
- **Text Loop** � A seamless text marquee that flows along curved SVG paths. [https://www.reactbits.dev/text-animations/text-loop](https://www.reactbits.dev/text-animations/text-loop) (CLI: `TextLoop`)
- **Text Pressure** � Characters scale / warp interactively based on pointer pressure zone. [https://www.reactbits.dev/text-animations/text-pressure](https://www.reactbits.dev/text-animations/text-pressure) (CLI: `TextPressure`)
- **Text Type** � Typewriter effect with blinking cursor and adjustable typing cadence. [https://www.reactbits.dev/text-animations/text-type](https://www.reactbits.dev/text-animations/text-type) (CLI: `TextType`)
- **True Focus** � Applies dynamic blur / clarity based over a series of words in order. [https://www.reactbits.dev/text-animations/true-focus](https://www.reactbits.dev/text-animations/true-focus) (CLI: `TrueFocus`)
- **Variable Proximity** � Letter styling changes continuously with pointer distance mapping. [https://www.reactbits.dev/text-animations/variable-proximity](https://www.reactbits.dev/text-animations/variable-proximity) (CLI: `VariableProximity`)
- **Warp Text** � WebGL warp that bends and refracts the text around the pointer. [https://www.reactbits.dev/text-animations/warp-text](https://www.reactbits.dev/text-animations/warp-text) (CLI: `WarpText`)

#### Animations

- **Animated Content** � Wrapper that reveals its content on scroll with slides, blur, 3D tilts, soft wipes and staggered children. [https://www.reactbits.dev/animations/animated-content](https://www.reactbits.dev/animations/animated-content) (CLI: `AnimatedContent`)
- **Blob Cursor** � Liquid metal blob cursor that stretches, sloshes and bursts into droplets, in chrome, jelly, pearl or ink. [https://www.reactbits.dev/animations/blob-cursor](https://www.reactbits.dev/animations/blob-cursor) (CLI: `BlobCursor`)
- **Click Spark** � Bursts of sparks at every click, as dashes, comets, dots or stars, that can spill around buttons. [https://www.reactbits.dev/animations/click-spark](https://www.reactbits.dev/animations/click-spark) (CLI: `ClickSpark`)
- **Crosshair** � Crosshair cursor with live coordinates that locks onto links and buttons and measures them. [https://www.reactbits.dev/animations/crosshair](https://www.reactbits.dev/animations/crosshair) (CLI: `Crosshair`)
- **Crystalized Ball** � A glass ball with a crackling electric rim and glowing dust that swirls with the cursor. [https://www.reactbits.dev/animations/crystalized-ball](https://www.reactbits.dev/animations/crystalized-ball) (CLI: `CrystalizedBall`)
- **Cubes** � A grid of outlined 3D cubes that turn to face the cursor, spin when swept and ripple on click. [https://www.reactbits.dev/animations/cubes](https://www.reactbits.dev/animations/cubes) (CLI: `Cubes`)
- **Cursor Grid** � A crisp grid whose cells light up and fade behind the cursor, with grid styles, tiles and click pulses. [https://www.reactbits.dev/animations/cursor-grid](https://www.reactbits.dev/animations/cursor-grid) (CLI: `CursorGrid`)
- **Dither Veil** � A 1-bit dithered photo the cursor burns through to full colour, knitting back cell by cell. [https://www.reactbits.dev/animations/dither-veil](https://www.reactbits.dev/animations/dither-veil) (CLI: `DitherVeil`)
- **Elastic Mesh** � Turns text or any logo into a puffy inflated shape you can press, poke and stretch like jelly. [https://www.reactbits.dev/animations/elastic-mesh](https://www.reactbits.dev/animations/elastic-mesh) (CLI: `ElasticMesh`)
- **Electric Border** � Wraps any element in crackling strands of current that surge near the cursor and leap off in sparks. [https://www.reactbits.dev/animations/electric-border](https://www.reactbits.dev/animations/electric-border) (CLI: `ElectricBorder`)
- **Electric Logo** � Turns any logo into a living lightning outline, with arcs that leap off its edges. [https://www.reactbits.dev/animations/electric-logo](https://www.reactbits.dev/animations/electric-logo) (CLI: `ElectricLogo`)
- **Fade Content** � Wrapper that fades content in on scroll, plain or out of focus, from washed-out gray, or through grain, mist and pixel blocks. [https://www.reactbits.dev/animations/fade-content](https://www.reactbits.dev/animations/fade-content) (CLI: `FadeContent`)
- **Ghost Cursor** � A ghost of glowing smoke that floats after the cursor and curls away as it rises. [https://www.reactbits.dev/animations/ghost-cursor](https://www.reactbits.dev/animations/ghost-cursor) (CLI: `GhostCursor`)
- **Glare Hover** � A glossy light streak that sweeps across any element in the direction the cursor moves. [https://www.reactbits.dev/animations/glare-hover](https://www.reactbits.dev/animations/glare-hover) (CLI: `GlareHover`)
- **Glow Cursor** � Light that pours from the cursor, drifts softly through the air and cools as it fades. [https://www.reactbits.dev/animations/glow-cursor](https://www.reactbits.dev/animations/glow-cursor) (CLI: `GlowCursor`)
- **Gradual Blur** � Progressive edge blur for headers, footers, captions and carousels, with an optional fade to color that hides at the ends of a scroll. [https://www.reactbits.dev/animations/gradual-blur](https://www.reactbits.dev/animations/gradual-blur) (CLI: `GradualBlur`)
- **Halftone Reveal** � A halftone print of an image whose dots swell into the real photo under the cursor. [https://www.reactbits.dev/animations/halftone-reveal](https://www.reactbits.dev/animations/halftone-reveal) (CLI: `HalftoneReveal`)
- **Image Trail** � Cursor-based image trail with several built-in variants. [https://www.reactbits.dev/animations/image-trail](https://www.reactbits.dev/animations/image-trail) (CLI: `ImageTrail`)
- **Laser Flow** � A beam of light that splashes onto your content and pours over its corners. [https://www.reactbits.dev/animations/laser-flow](https://www.reactbits.dev/animations/laser-flow) (CLI: `LaserFlow`)
- **Logo Loop** � Continuously looping marquee of brand or tech logos with seamless repeat and hover pause. [https://www.reactbits.dev/animations/logo-loop](https://www.reactbits.dev/animations/logo-loop) (CLI: `LogoLoop`)
- **Magnet** � Elements magnetically ease toward the cursor then settle back with spring physics. [https://www.reactbits.dev/animations/magnet](https://www.reactbits.dev/animations/magnet) (CLI: `Magnet`)
- **Meta Balls** � Liquid metaballs that merge, stretch and pinch apart, with a cursor blob that pushes through them. [https://www.reactbits.dev/animations/meta-balls](https://www.reactbits.dev/animations/meta-balls) (CLI: `MetaBalls`)
- **Metallic Paint** � Liquid chrome that flows over your logo or text, adapted from Paper's Liquid Metal shader. [https://www.reactbits.dev/animations/metallic-paint](https://www.reactbits.dev/animations/metallic-paint) (CLI: `MetallicPaint`)
- **Noise** � Film grain overlay for photos and pages, from fine 35mm grain to dust, paper and TV static. [https://www.reactbits.dev/animations/noise](https://www.reactbits.dev/animations/noise) (CLI: `Noise`)
- **Orbit Images** � SVG Path customizable orbiting images effect. [https://www.reactbits.dev/animations/orbit-images](https://www.reactbits.dev/animations/orbit-images) (CLI: `OrbitImages`)
- **Pixel Swap** � New content builds in pixel by pixel in a springy wave that starts wherever the cursor enters. [https://www.reactbits.dev/animations/pixel-swap](https://www.reactbits.dev/animations/pixel-swap) (CLI: `PixelSwap`)
- **Pixel Trail** � Glossy pixels melt into a fluid goo trail behind the cursor, with color shifts and drips. [https://www.reactbits.dev/animations/pixel-trail](https://www.reactbits.dev/animations/pixel-trail) (CLI: `PixelTrail`)
- **Pixel Transition** � Retro pixel dissolve that covers a card in solid pixels, swaps the content underneath and clears again. [https://www.reactbits.dev/animations/pixel-transition](https://www.reactbits.dev/animations/pixel-transition) (CLI: `PixelTransition`)
- **Ribbons** � Springy ribbons that trail the cursor, in lens, comet or even shapes with an optional wave. [https://www.reactbits.dev/animations/ribbons](https://www.reactbits.dev/animations/ribbons) (CLI: `Ribbons`)
- **Ripple Distortion** � Pointer-driven water displacement that warps content and leaves a decaying wake. [https://www.reactbits.dev/animations/ripple-distortion](https://www.reactbits.dev/animations/ripple-distortion) (CLI: `RippleDistortion`)
- **Scroll Expand** � A rounded media frame that grows to full bleed as it scrolls through the viewport. [https://www.reactbits.dev/animations/scroll-expand](https://www.reactbits.dev/animations/scroll-expand) (CLI: `ScrollExpand`)
- **Shape Blur** � A crisp logo or shape that drifts out of focus under the pointer like a camera lens. [https://www.reactbits.dev/animations/shape-blur](https://www.reactbits.dev/animations/shape-blur) (CLI: `ShapeBlur`)
- **Splash Cursor** � A fluid simulation that trails the cursor in swirling ink and bursts into a splash on click. [https://www.reactbits.dev/animations/splash-cursor](https://www.reactbits.dev/animations/splash-cursor) (CLI: `SplashCursor`)
- **Star Border** � A twinkling star that travels the exact outline of any button, pill or card, trailing light and stardust. [https://www.reactbits.dev/animations/star-border](https://www.reactbits.dev/animations/star-border) (CLI: `StarBorder`)
- **Sticker Peel** � A die-cut sticker you can peel at any edge, drag, throw and swing, in gloss, matte or holographic finishes. [https://www.reactbits.dev/animations/sticker-peel](https://www.reactbits.dev/animations/sticker-peel) (CLI: `StickerPeel`)
- **Strands** � Spectral strands that twist inside a frosted glass orb and swell into a smooth bulge where they come together, like the new Siri. [https://www.reactbits.dev/animations/strands](https://www.reactbits.dev/animations/strands) (CLI: `Strands`)
- **Swarm Cursor** � A liquid swarm of particles that flows after the cursor, curls into eddies and pours around hovered buttons. [https://www.reactbits.dev/animations/swarm-cursor](https://www.reactbits.dev/animations/swarm-cursor) (CLI: `SwarmCursor`)
- **Target Cursor** � A reticle cursor whose corner brackets snap around targets, matching their shape. [https://www.reactbits.dev/animations/target-cursor](https://www.reactbits.dev/animations/target-cursor) (CLI: `TargetCursor`)

#### Components

- **Accordion Gallery** � Panels expand on hover or focus, revealing parallax imagery and captions. [https://www.reactbits.dev/components/accordion-gallery](https://www.reactbits.dev/components/accordion-gallery) (CLI: `AccordionGallery`)
- **Animated List** � A scrolling list whose rows spring into view, with a gliding selection and arrow keys. [https://www.reactbits.dev/components/animated-list](https://www.reactbits.dev/components/animated-list) (CLI: `AnimatedList`)
- **Border Glow** � Glowing mesh-gradient border that follows cursor direction and intensifies near edges. [https://www.reactbits.dev/components/border-glow](https://www.reactbits.dev/components/border-glow) (CLI: `BorderGlow`)
- **Bounce Cards** � A fan of photo cards that bounce in, then spread apart and straighten the one you hover. [https://www.reactbits.dev/components/bounce-cards](https://www.reactbits.dev/components/bounce-cards) (CLI: `BounceCards`)
- **Bubble Menu** � Floating circular expanding menu with staggered item reveal. [https://www.reactbits.dev/components/bubble-menu](https://www.reactbits.dev/components/bubble-menu) (CLI: `BubbleMenu`)
- **Card Nav** � A navigation bar that springs open into a row of cards, each with its own links. [https://www.reactbits.dev/components/card-nav](https://www.reactbits.dev/components/card-nav) (CLI: `CardNav`)
- **Card Swap** � A 3D stack of cards that sends the front card to the back on a timer, or when you fling it. [https://www.reactbits.dev/components/card-swap](https://www.reactbits.dev/components/card-swap) (CLI: `CardSwap`)
- **Carousel** � Swipeable cards for feature tours, stories and galleries, with five transitions and an autoplay timer. [https://www.reactbits.dev/components/carousel](https://www.reactbits.dev/components/carousel) (CLI: `Carousel`)
- **Chroma Grid** � A grid of grayscale photo cards where a spotlight follows the cursor and brings back color. [https://www.reactbits.dev/components/chroma-grid](https://www.reactbits.dev/components/chroma-grid) (CLI: `ChromaGrid`)
- **Circular Carousel** � A 3D ring of images with bendable cards, momentum drag, snapping and click to focus. [https://www.reactbits.dev/components/circular-carousel](https://www.reactbits.dev/components/circular-carousel) (CLI: `CircularCarousel`)
- **Circular Gallery** � A curved image gallery you can drag, scroll or tab through, with cards that open to the full image. [https://www.reactbits.dev/components/circular-gallery](https://www.reactbits.dev/components/circular-gallery) (CLI: `CircularGallery`)
- **Counter** � An odometer-style number whose digits roll to every new value, with currency, separators and locales. [https://www.reactbits.dev/components/counter](https://www.reactbits.dev/components/counter) (CLI: `Counter`)
- **Curved Input** � Arc-bent input bar with text, caret and submit button all following the curve. [https://www.reactbits.dev/components/curved-input](https://www.reactbits.dev/components/curved-input) (CLI: `CurvedInput`)
- **Decay Card** � An image card that tears and melts as the pointer moves, then pulls itself back together. [https://www.reactbits.dev/components/decay-card](https://www.reactbits.dev/components/decay-card) (CLI: `DecayCard`)
- **Depth Carousel** � Cards recede into depth on a 3D rail, with drag, keyboard and auto-advance. [https://www.reactbits.dev/components/depth-carousel](https://www.reactbits.dev/components/depth-carousel) (CLI: `DepthCarousel`)
- **Dock** � macOS style dock with smooth magnification, launch bounce, badges and context menus. [https://www.reactbits.dev/components/dock](https://www.reactbits.dev/components/dock) (CLI: `Dock`)
- **Dome Gallery** � Immersive 3D dome gallery projecting images on a hemispheric surface. [https://www.reactbits.dev/components/dome-gallery](https://www.reactbits.dev/components/dome-gallery) (CLI: `DomeGallery`)
- **Drift Wall** � An endless perspective wall of tiles drifting past, lifting on hover. [https://www.reactbits.dev/components/drift-wall](https://www.reactbits.dev/components/drift-wall) (CLI: `DriftWall`)
- **Elastic Slider** � A slider that grows under your cursor and stretches like rubber when pulled past either end, then springs back. [https://www.reactbits.dev/components/elastic-slider](https://www.reactbits.dev/components/elastic-slider) (CLI: `ElasticSlider`)
- **Flex Carousel** � An infinite image row that flows through invisible liquid glass at its edges. [https://www.reactbits.dev/components/flex-carousel](https://www.reactbits.dev/components/flex-carousel) (CLI: `FlexCarousel`)
- **Flowing Menu** � A full-height menu with a liquid band that glides between rows and reveals a scrolling marquee of each item. [https://www.reactbits.dev/components/flowing-menu](https://www.reactbits.dev/components/flowing-menu) (CLI: `FlowingMenu`)
- **Fluid Glass** � A 3D glass object that refracts your headline, image or video, follows the cursor and melts between shapes. [https://www.reactbits.dev/components/fluid-glass](https://www.reactbits.dev/components/fluid-glass) (CLI: `FluidGlass`)
- **Flying Posters** � 3D posters that twist and flip as you scroll or drag through an endless column. [https://www.reactbits.dev/components/flying-posters](https://www.reactbits.dev/components/flying-posters) (CLI: `FlyingPosters`)
- **Folder** � Folder that drops its flap open or swings open like a book, with pages you can pick. [https://www.reactbits.dev/components/folder](https://www.reactbits.dev/components/folder) (CLI: `Folder`)
- **Glass Icons** � Liquid glass icons that bend the color behind them, for app grids, docks and social links. [https://www.reactbits.dev/components/glass-icons](https://www.reactbits.dev/components/glass-icons) (CLI: `GlassIcons`)
- **Glass Surface** � Apple-style liquid glass that bends what is behind it, in a rounded panel or any logo shape. [https://www.reactbits.dev/components/glass-surface](https://www.reactbits.dev/components/glass-surface) (CLI: `GlassSurface`)
- **Gooey Nav** � A navigation bar whose active pill breaks into goo that flows over to the item you pick. [https://www.reactbits.dev/components/gooey-nav](https://www.reactbits.dev/components/gooey-nav) (CLI: `GooeyNav`)
- **Holo Card** � Collectible trading card with a real holographic foil and glitter that sparkles as it tilts. [https://www.reactbits.dev/components/holo-card](https://www.reactbits.dev/components/holo-card) (CLI: `HoloCard`)
- **Infinite Menu** � A draggable sphere of image tiles that snaps the nearest one forward and shows its title. [https://www.reactbits.dev/components/infinite-menu](https://www.reactbits.dev/components/infinite-menu) (CLI: `InfiniteMenu`)
- **Infinite Spiral** � An endlessly looping 3D helix of images with adjustable motion, depth and spacing. [https://www.reactbits.dev/components/infinite-spiral](https://www.reactbits.dev/components/infinite-spiral) (CLI: `InfiniteSpiral`)
- **Lanyard** � Swinging 3D badge on a stretchy woven band that you can drag, throw or click to flip. [https://www.reactbits.dev/components/lanyard](https://www.reactbits.dev/components/lanyard) (CLI: `Lanyard`)
- **Line Sidebar** � Static list navigation with a cursor-proximity effect that shifts and highlights nearby items. [https://www.reactbits.dev/components/line-sidebar](https://www.reactbits.dev/components/line-sidebar) (CLI: `LineSidebar`)
- **Magic Bento** � A bento grid of feature cards with live artwork, edge light that follows the cursor and a click wave. [https://www.reactbits.dev/components/magic-bento](https://www.reactbits.dev/components/magic-bento) (CLI: `MagicBento`)
- **Masonry** � A masonry gallery that springs into place, reflows as it resizes and opens images in a lightbox. [https://www.reactbits.dev/components/masonry](https://www.reactbits.dev/components/masonry) (CLI: `Masonry`)
- **Model Viewer** � A product-style 3D model viewer that frames itself and floats over a soft shadow. [https://www.reactbits.dev/components/model-viewer](https://www.reactbits.dev/components/model-viewer) (CLI: `ModelViewer`)
- **Morph Slider** � WebGL slider that melts between images with a displacement transition. [https://www.reactbits.dev/components/morph-slider](https://www.reactbits.dev/components/morph-slider) (CLI: `MorphSlider`)
- **Option Wheel** � Curved option picker that spins with scroll, drag or arrow keys, tilting items away. [https://www.reactbits.dev/components/option-wheel](https://www.reactbits.dev/components/option-wheel) (CLI: `OptionWheel`)
- **Pill Nav** � A pill navigation bar where a fill rises through each link as its label rolls over, with a sliding active dot. [https://www.reactbits.dev/components/pill-nav](https://www.reactbits.dev/components/pill-nav) (CLI: `PillNav`)
- **Pixel Card** � A card that fills with twinkling pixels on hover, rippling out from the center or the cursor. [https://www.reactbits.dev/components/pixel-card](https://www.reactbits.dev/components/pixel-card) (CLI: `PixelCard`)
- **Profile Card** � A framed profile card that tilts toward the cursor, with holographic foil shining through a tiled pattern. [https://www.reactbits.dev/components/profile-card](https://www.reactbits.dev/components/profile-card) (CLI: `ProfileCard`)
- **Reflective Card** � A metal ID card that reflects your camera or a looping video and catches the light as it tilts. [https://www.reactbits.dev/components/reflective-card](https://www.reactbits.dev/components/reflective-card) (CLI: `ReflectiveCard`)
- **Scroll Stack** � Cards pin and stack as you scroll, settling back into a dimmed deck with smooth, jitter-free motion. [https://www.reactbits.dev/components/scroll-stack](https://www.reactbits.dev/components/scroll-stack) (CLI: `ScrollStack`)
- **Specular Button** � Glass button whose edge catches the light, with a highlight that glides toward the cursor. [https://www.reactbits.dev/components/specular-button](https://www.reactbits.dev/components/specular-button) (CLI: `SpecularButton`)
- **Spotlight Card** � Card lit by a soft spotlight that follows the pointer, catches its edge and reaches nearby cards. [https://www.reactbits.dev/components/spotlight-card](https://www.reactbits.dev/components/spotlight-card) (CLI: `SpotlightCard`)
- **Stack** � Pile of cards you can drag, flick or click through, with thrown cards tucking underneath. [https://www.reactbits.dev/components/stack](https://www.reactbits.dev/components/stack) (CLI: `Stack`)
- **Staggered Menu** � Menu with staggered item animations and smooth transitions on open/close. [https://www.reactbits.dev/components/staggered-menu](https://www.reactbits.dev/components/staggered-menu) (CLI: `StaggeredMenu`)
- **Stepper** � A multi-step flow with a gliding step indicator, spring transitions and horizontal or vertical layouts. [https://www.reactbits.dev/components/stepper](https://www.reactbits.dev/components/stepper) (CLI: `Stepper`)
- **Tilted Card** � A 3D card that tilts toward the cursor, with glare, a soft shadow, floating layers and a flip side. [https://www.reactbits.dev/components/tilted-card](https://www.reactbits.dev/components/tilted-card) (CLI: `TiltedCard`)

#### Micro

- **Bell Toggle** � Pill toggle where a press rings the bell, crossfades the label and unfurls the pill. [https://www.reactbits.dev/micro/bell-toggle](https://www.reactbits.dev/micro/bell-toggle) (CLI: `BellToggle`)
- **Branched Menu** � Collapsible menu that branches each section from a trunk and traces a line to your pick. [https://www.reactbits.dev/micro/branched-menu](https://www.reactbits.dev/micro/branched-menu) (CLI: `BranchedMenu`)
- **Call Chip** � Tool-call chip whose fill wipes across as a live timer ticks, ending green or shaking red. [https://www.reactbits.dev/micro/call-chip](https://www.reactbits.dev/micro/call-chip) (CLI: `CallChip`)
- **Code Slots** � One-time code input whose digits spring into their slots, with paste and SMS autofill. [https://www.reactbits.dev/micro/code-slots](https://www.reactbits.dev/micro/code-slots) (CLI: `CodeSlots`)
- **Comet Dial** � Tick-ring dial you flick by angle, with a comet that streaks behind the lit head. [https://www.reactbits.dev/micro/comet-dial](https://www.reactbits.dev/micro/comet-dial) (CLI: `CometDial`)
- **Dodge Field** � Wrapper that makes any child dodge the pointer until it relents and glides home. [https://www.reactbits.dev/micro/dodge-field](https://www.reactbits.dev/micro/dodge-field) (CLI: `DodgeField`)
- **Flip Card** � Two-faced card that flips in 3D on a click, drag or flick and settles on a spring. [https://www.reactbits.dev/micro/flip-card](https://www.reactbits.dev/micro/flip-card) (CLI: `FlipCard`)
- **Flying Button** � Button that fires its thrusters on hover, lifts off on a WebGL smoke plume and lands back in its own cloud. [https://www.reactbits.dev/micro/flying-button](https://www.reactbits.dev/micro/flying-button) (CLI: `FlyingButton`)
- **Folder Float** � Folder whose notes spring out into a floating cloud when it opens on hover or press. [https://www.reactbits.dev/micro/folder-float](https://www.reactbits.dev/micro/folder-float) (CLI: `FolderFloat`)
- **Fuse Button** � Action button whose done state carries an undo on a burning fuse. [https://www.reactbits.dev/micro/fuse-button](https://www.reactbits.dev/micro/fuse-button) (CLI: `FuseButton`)
- **Glide Select** � Select chip whose menu pops from its corner and whose highlight glides between rows. [https://www.reactbits.dev/micro/glide-select](https://www.reactbits.dev/micro/glide-select) (CLI: `GlideSelect`)
- **Hold Button** � Hold-to-confirm button whose liquid fill rises while pressed and snaps back if you let go. [https://www.reactbits.dev/micro/hold-button](https://www.reactbits.dev/micro/hold-button) (CLI: `HoldButton`)
- **Jelly Radio** � Radio group of chips where the chosen one swells and barges its neighbours outward. [https://www.reactbits.dev/micro/jelly-radio](https://www.reactbits.dev/micro/jelly-radio) (CLI: `JellyRadio`)
- **Lattice Loader** � Agent status row with a lattice of cells that brighten in a wave beside a live stopwatch. [https://www.reactbits.dev/micro/lattice-loader](https://www.reactbits.dev/micro/lattice-loader) (CLI: `LatticeLoader`)
- **Paper Crumple** � An image that crumples into a textured 3D sheet while you hold and drag it. [https://www.reactbits.dev/micro/paper-crumple](https://www.reactbits.dev/micro/paper-crumple) (CLI: `PaperCrumple`)
- **Peek Rating** � Star rating that lifts a wave of stars up to the pointer, then commits with a pop on click. [https://www.reactbits.dev/micro/peek-rating](https://www.reactbits.dev/micro/peek-rating) (CLI: `PeekRating`)
- **Prompt Bar** � Chat composer with @ sources, / commands, a model picker, dictation and attachments. [https://www.reactbits.dev/micro/prompt-bar](https://www.reactbits.dev/micro/prompt-bar) (CLI: `PromptBar`)
- **Pulse Heart** � Like button that contracts to a dot, flips colour and pulses back as the count ticks over. [https://www.reactbits.dev/micro/pulse-heart](https://www.reactbits.dev/micro/pulse-heart) (CLI: `PulseHeart`)
- **Refine Frame** � Media frame that steps an image through generation stages without any layout shift. [https://www.reactbits.dev/micro/refine-frame](https://www.reactbits.dev/micro/refine-frame) (CLI: `RefineFrame`)
- **Rubber Segment** � Segmented control whose rubber thumb stretches across the gap and squashes into place. [https://www.reactbits.dev/micro/rubber-segment](https://www.reactbits.dev/micro/rubber-segment) (CLI: `RubberSegment`)
- **Scrub Field** � Number chip you drag to scrub, with rubber-band limits and click to type. [https://www.reactbits.dev/micro/scrub-field](https://www.reactbits.dev/micro/scrub-field) (CLI: `ScrubField`)
- **Shredder** � A list with a paper shredder at the bottom that cuts dragged rows into curling strips. [https://www.reactbits.dev/micro/shredder](https://www.reactbits.dev/micro/shredder) (CLI: `Shredder`)
- **Slide Commit** � Slide-to-confirm handle that spins while your action runs and unfurls into a done pill. [https://www.reactbits.dev/micro/slide-commit](https://www.reactbits.dev/micro/slide-commit) (CLI: `SlideCommit`)
- **Sling Button** � Send button you pull back like a slingshot and release to fire. [https://www.reactbits.dev/micro/sling-button](https://www.reactbits.dev/micro/sling-button) (CLI: `SlingButton`)
- **Slosh Gauge** � Tank gauge whose liquid chases the value, tilts as it moves and splashes when it fills. [https://www.reactbits.dev/micro/slosh-gauge](https://www.reactbits.dev/micro/slosh-gauge) (CLI: `SloshGauge`)
- **Spring Check** � Checkbox row where one spring fills the box, draws the tick and strikes through the label. [https://www.reactbits.dev/micro/spring-check](https://www.reactbits.dev/micro/spring-check) (CLI: `SpringCheck`)
- **Squish Switch** � Switch whose thumb stretches with speed and squashes against the end when you flick it. [https://www.reactbits.dev/micro/squish-switch](https://www.reactbits.dev/micro/squish-switch) (CLI: `SquishSwitch`)
- **Status Mark** � Agent task status glyph that morphs from an idle ring to a progress arc, then a check. [https://www.reactbits.dev/micro/status-mark](https://www.reactbits.dev/micro/status-mark) (CLI: `StatusMark`)
- **Swipe Row** � List row that swipes open to reveal actions and deletes on a full swipe. [https://www.reactbits.dev/micro/swipe-row](https://www.reactbits.dev/micro/swipe-row) (CLI: `SwipeRow`)
- **Swipe Toast** � Toast that swipes down to dismiss and burns a thin fuse for its remaining time. [https://www.reactbits.dev/micro/swipe-toast](https://www.reactbits.dev/micro/swipe-toast) (CLI: `SwipeToast`)
- **Tear Ticket** � Ticket whose perforated stub tears off by hand, fibre by fibre, and drops away. [https://www.reactbits.dev/micro/tear-ticket](https://www.reactbits.dev/micro/tear-ticket) (CLI: `TearTicket`)
- **Thought Line** � Reasoning trace header with a live clock that folds its steps into one line when done. [https://www.reactbits.dev/micro/thought-line](https://www.reactbits.dev/micro/thought-line) (CLI: `ThoughtLine`)
- **Voice Pill** � Mic button that swells into a capsule of live equalizer bars and a timer while recording. [https://www.reactbits.dev/micro/voice-pill](https://www.reactbits.dev/micro/voice-pill) (CLI: `VoicePill`)
- **Wake Slider** � Thumbless range slider of thin bars where drag speed raises a wake behind the handle. [https://www.reactbits.dev/micro/wake-slider](https://www.reactbits.dev/micro/wake-slider) (CLI: `WakeSlider`)
- **Warm Tooltip** � Tooltip group where the first label waits, then its siblings open instantly while warm. [https://www.reactbits.dev/micro/warm-tooltip](https://www.reactbits.dev/micro/warm-tooltip) (CLI: `WarmTooltip`)

#### Backgrounds

- **Acid Squares** � A rolling field of glossy squares that ripples under two drifting colored lights. [https://www.reactbits.dev/backgrounds/acid-squares](https://www.reactbits.dev/backgrounds/acid-squares) (CLI: `AcidSquares`)
- **Aero Shards** � Silk ribbons of thick glass shards streaming on layered depths among survey markers, catching light along their edges. [https://www.reactbits.dev/backgrounds/aero-shards](https://www.reactbits.dev/backgrounds/aero-shards) (CLI: `AeroShards`)
- **Antigravity** � A field of particles that lifts into a glowing ring around the cursor and bursts outward on click. [https://www.reactbits.dev/backgrounds/antigravity](https://www.reactbits.dev/backgrounds/antigravity) (CLI: `Antigravity`)
- **Aurora** � A soft, calm aurora that flows across the top of the page and drifts toward the cursor. [https://www.reactbits.dev/backgrounds/aurora](https://www.reactbits.dev/backgrounds/aurora) (CLI: `Aurora`)
- **Balatro** � The swirling Balatro paint shader, with crisp pixels, a cursor that stirs the paint and click whirlpools. [https://www.reactbits.dev/backgrounds/balatro](https://www.reactbits.dev/backgrounds/balatro) (CLI: `Balatro`)
- **Ballpit** � A soft-lit pit of physics balls you can shove with the cursor, grab, throw and blast apart. [https://www.reactbits.dev/backgrounds/ballpit](https://www.reactbits.dev/backgrounds/ballpit) (CLI: `Ballpit`)
- **Beams** � Glossy ribbons that ripple in the dark and catch the light, which follows your cursor. [https://www.reactbits.dev/backgrounds/beams](https://www.reactbits.dev/backgrounds/beams) (CLI: `Beams`)
- **Color Bends** � Vibrant color bends with smooth flowing animation. [https://www.reactbits.dev/backgrounds/color-bends](https://www.reactbits.dev/backgrounds/color-bends) (CLI: `ColorBends`)
- **CRT Warp** � A blocky plasma glowing on a curved CRT, with real scanlines, a phosphor mask, afterglow and a power-on intro. [https://www.reactbits.dev/backgrounds/crt-warp](https://www.reactbits.dev/backgrounds/crt-warp) (CLI: `CRTWarp`)
- **Dark Veil** � A silky veil of light that drifts in the dark and bends around the cursor. [https://www.reactbits.dev/backgrounds/dark-veil](https://www.reactbits.dev/backgrounds/dark-veil) (CLI: `DarkVeil`)
- **Dither** � Retro dithered waves with Bayer, halftone, line and noise patterns, palettes and cursor trails. [https://www.reactbits.dev/backgrounds/dither](https://www.reactbits.dev/backgrounds/dither) (CLI: `Dither`)
- **Dot Field** � A gradient dot field seen through a lens that follows the cursor, magnifying, pinching or swirling the dots. [https://www.reactbits.dev/backgrounds/dot-field](https://www.reactbits.dev/backgrounds/dot-field) (CLI: `DotField`)
- **Dot Grid** � A springy dot grid that the cursor flicks and drags through like jelly, with click shockwaves. [https://www.reactbits.dev/backgrounds/dot-grid](https://www.reactbits.dev/backgrounds/dot-grid) (CLI: `DotGrid`)
- **Faulty Terminal** � A flickering CRT terminal of glowing glyphs, with phosphor trails under the cursor and glitches on click. [https://www.reactbits.dev/backgrounds/faulty-terminal](https://www.reactbits.dev/backgrounds/faulty-terminal) (CLI: `FaultyTerminal`)
- **Ferrofluid** � A glossy sea of magnetic fluid where swells of spikes roll in and the cursor raises a crown. [https://www.reactbits.dev/backgrounds/ferrofluid](https://www.reactbits.dev/backgrounds/ferrofluid) (CLI: `Ferrofluid`)
- **Floating Lines** � Ribbons of fine glowing lines that drift in waves, part around the cursor and curl when clicked. [https://www.reactbits.dev/backgrounds/floating-lines](https://www.reactbits.dev/backgrounds/floating-lines) (CLI: `FloatingLines`)
- **Flux Lines** � Glowing flux lines tracing a churning magnetic fluid. The cursor magnet reveals and curls them. [https://www.reactbits.dev/backgrounds/flux-lines](https://www.reactbits.dev/backgrounds/flux-lines) (CLI: `FluxLines`)
- **Galaxy** � Endless flight through a twinkling starfield with warp jumps, cursor repulsion and star palettes. [https://www.reactbits.dev/backgrounds/galaxy](https://www.reactbits.dev/backgrounds/galaxy) (CLI: `Galaxy`)
- **Ghost Fibers** � Layered ribbons of fine glowing fibers that twist, fold and drift through soft depth of field. [https://www.reactbits.dev/backgrounds/ghost-fibers](https://www.reactbits.dev/backgrounds/ghost-fibers) (CLI: `GhostFibers`)
- **Gradient ASCII** � Soft gradient glows drawn in ASCII characters that scramble under the cursor. [https://www.reactbits.dev/backgrounds/gradient-ascii](https://www.reactbits.dev/backgrounds/gradient-ascii) (CLI: `GradientASCII`)
- **Gradient Blinds** � Satin gradient blinds lit by a spotlight that follows the cursor, swaying and turning toward the light. [https://www.reactbits.dev/backgrounds/gradient-blinds](https://www.reactbits.dev/backgrounds/gradient-blinds) (CLI: `GradientBlinds`)
- **Gradient Waves** � Lit satin waves rolling in from a hazy horizon, with a light that follows the cursor and swells on click. [https://www.reactbits.dev/backgrounds/gradient-waves](https://www.reactbits.dev/backgrounds/gradient-waves) (CLI: `GradientWaves`)
- **Grainient** � Flowing grainy gradients you can stir with the cursor. [https://www.reactbits.dev/backgrounds/grainient](https://www.reactbits.dev/backgrounds/grainient) (CLI: `Grainient`)
- **Grid Distortion** � Image background that breaks into a grid of blocks under the cursor and settles back into place. [https://www.reactbits.dev/backgrounds/grid-distortion](https://www.reactbits.dev/backgrounds/grid-distortion) (CLI: `GridDistortion`)
- **Grid Motion** � A tilted wall of drifting tiles that slides with the pointer and lights up where it rests. [https://www.reactbits.dev/backgrounds/grid-motion](https://www.reactbits.dev/backgrounds/grid-motion) (CLI: `GridMotion`)
- **Grid Scan** � A 3D grid room swept by a scanning light that follows your view. [https://www.reactbits.dev/backgrounds/grid-scan](https://www.reactbits.dev/backgrounds/grid-scan) (CLI: `GridScan`)
- **Hyperspeed** � Night highway of glowing light trails on a winding road that warps into hyperspace while you hold. [https://www.reactbits.dev/backgrounds/hyperspeed](https://www.reactbits.dev/backgrounds/hyperspeed) (CLI: `Hyperspeed`)
- **Iridescence** � Liquid iridescent surface with shifting folds that you can stir with the cursor. [https://www.reactbits.dev/backgrounds/iridescence](https://www.reactbits.dev/backgrounds/iridescence) (CLI: `Iridescence`)
- **Letter Glitch** � A calm field of letters that flicker, scramble and glitch in color, stirred by the cursor and torn by clicks. [https://www.reactbits.dev/backgrounds/letter-glitch](https://www.reactbits.dev/backgrounds/letter-glitch) (CLI: `LetterGlitch`)
- **Lightfall** � Streaks of light falling down a curved tunnel, bending around the cursor and stretching into warp trails on hold. [https://www.reactbits.dev/backgrounds/lightfall](https://www.reactbits.dev/backgrounds/lightfall) (CLI: `Lightfall`)
- **Lightning** � Crackling, branching lightning that bends toward the cursor and strikes wherever you click. [https://www.reactbits.dev/backgrounds/lightning](https://www.reactbits.dev/backgrounds/lightning) (CLI: `Lightning`)
- **Light Pillar** � A swirling pillar of light that ignites on load, leans toward the cursor and surges on click. [https://www.reactbits.dev/backgrounds/light-pillar](https://www.reactbits.dev/backgrounds/light-pillar) (CLI: `LightPillar`)
- **Light Rays** � Volumetric light rays from any edge, with source glow and haze. The cursor steers the beam and casts a shadow. [https://www.reactbits.dev/backgrounds/light-rays](https://www.reactbits.dev/backgrounds/light-rays) (CLI: `LightRays`)
- **Light Tunnel** � A swirling fibre-optic tunnel where comets of light race into depth, steered by the cursor. [https://www.reactbits.dev/backgrounds/light-tunnel](https://www.reactbits.dev/backgrounds/light-tunnel) (CLI: `LightTunnel`)
- **Line Waves** � Fine lines that flow in silky waves while a band of light drifts through them. [https://www.reactbits.dev/backgrounds/line-waves](https://www.reactbits.dev/backgrounds/line-waves) (CLI: `LineWaves`)
- **Liquid Chrome** � Soft ribbons of liquid chrome that swirl through a dark pool, ripple under the cursor and catch the light as it moves. [https://www.reactbits.dev/backgrounds/liquid-chrome](https://www.reactbits.dev/backgrounds/liquid-chrome) (CLI: `LiquidChrome`)
- **Liquid Ether** � A glowing liquid that swirls under the cursor, colored by how fast it flows. [https://www.reactbits.dev/backgrounds/liquid-ether](https://www.reactbits.dev/backgrounds/liquid-ether) (CLI: `LiquidEther`)
- **Magic Rings** � Glowing rings that pulse outward in a wave, swell toward the cursor and flare on click. [https://www.reactbits.dev/backgrounds/magic-rings](https://www.reactbits.dev/backgrounds/magic-rings) (CLI: `MagicRings`)
- **Magnet Lines** � A field of magnetic lines that swing toward the cursor, ripple outward and spin with every click. [https://www.reactbits.dev/backgrounds/magnet-lines](https://www.reactbits.dev/backgrounds/magnet-lines) (CLI: `MagnetLines`)
- **Micro Slats** � A wall of tiny slats that becomes a rolling sea in perspective, with glinting crests. [https://www.reactbits.dev/backgrounds/micro-slats](https://www.reactbits.dev/backgrounds/micro-slats) (CLI: `MicroSlats`)
- **Molten Metal** � Swirling caustic filaments with white-hot cores that heat up under the cursor and flare on click. [https://www.reactbits.dev/backgrounds/molten-metal](https://www.reactbits.dev/backgrounds/molten-metal) (CLI: `MoltenMetal`)
- **Orb** � A glowing ring of swirling color that breathes, trails an orbiting light and reaches toward the cursor. [https://www.reactbits.dev/backgrounds/orb](https://www.reactbits.dev/backgrounds/orb) (CLI: `Orb`)
- **Particles** � A drifting 3D field of particles with glow, twinkle, constellation lines and cursor interaction. [https://www.reactbits.dev/backgrounds/particles](https://www.reactbits.dev/backgrounds/particles) (CLI: `Particles`)
- **Pattern Waves** � A lit halftone surface of dots, lines or glyphs that moves like draped silk. [https://www.reactbits.dev/backgrounds/pattern-waves](https://www.reactbits.dev/backgrounds/pattern-waves) (CLI: `PatternWaves`)
- **Pixel Blast** � Dithered pixel clouds that drift, shimmer and light up under the cursor, with ripples, shapes and a perspective floor. [https://www.reactbits.dev/backgrounds/pixel-blast](https://www.reactbits.dev/backgrounds/pixel-blast) (CLI: `PixelBlast`)
- **Pixel Snow** � Pixel-art snowflakes drifting down in layers of depth, brushed aside by the cursor. [https://www.reactbits.dev/backgrounds/pixel-snow](https://www.reactbits.dev/backgrounds/pixel-snow) (CLI: `PixelSnow`)
- **Plasma** � Folds of satin light twisting slowly through the dark, turning to follow the cursor. [https://www.reactbits.dev/backgrounds/plasma](https://www.reactbits.dev/backgrounds/plasma) (CLI: `Plasma`)
- **Plasma Wave** � Two ribbons of plasma curling through each other, with soft glow and white-hot cores. [https://www.reactbits.dev/backgrounds/plasma-wave](https://www.reactbits.dev/backgrounds/plasma-wave) (CLI: `PlasmaWave`)
- **Prism** � Rotating prism of glowing spectral light with configurable shape, colors and motion. [https://www.reactbits.dev/backgrounds/prism](https://www.reactbits.dev/backgrounds/prism) (CLI: `Prism`)
- **Prismatic Burst** � A burst of prismatic light rays that leans toward the cursor and sends a wave of light outward on click. [https://www.reactbits.dev/backgrounds/prismatic-burst](https://www.reactbits.dev/backgrounds/prismatic-burst) (CLI: `PrismaticBurst`)
- **Radar** � A radar scope whose sweep leaves a phosphor afterglow and picks up moving contacts. [https://www.reactbits.dev/backgrounds/radar](https://www.reactbits.dev/backgrounds/radar) (CLI: `Radar`)
- **Ripple Grid** � A crisp grid that ripples like water, bending and lighting up as waves pass through it. [https://www.reactbits.dev/backgrounds/ripple-grid](https://www.reactbits.dev/backgrounds/ripple-grid) (CLI: `RippleGrid`)
- **Scanner** � Glowing interference lines swept by a scan beam, with a CRT finish, cursor lensing and click pings. [https://www.reactbits.dev/backgrounds/scanner](https://www.reactbits.dev/backgrounds/scanner) (CLI: `Scanner`)
- **Shape Grid** � A drifting grid of shapes that lights up under the cursor, with perspective tilt and rainbow trails. [https://www.reactbits.dev/backgrounds/shape-grid](https://www.reactbits.dev/backgrounds/shape-grid) (CLI: `ShapeGrid`)
- **Shape Waves** � A field of triangles, circles and squares that brighten and grow along rolling waves. [https://www.reactbits.dev/backgrounds/shape-waves](https://www.reactbits.dev/backgrounds/shape-waves) (CLI: `ShapeWaves`)
- **Side Rays** � Shafts of light that fan in from a corner or side, shimmer slowly and lean toward the cursor. [https://www.reactbits.dev/backgrounds/side-rays](https://www.reactbits.dev/backgrounds/side-rays) (CLI: `SideRays`)
- **Silk** � Flowing satin folds with glossy highlights that turn toward the cursor and ripple on click. [https://www.reactbits.dev/backgrounds/silk](https://www.reactbits.dev/backgrounds/silk) (CLI: `Silk`)
- **Sliced Waves** � Waves of colored light sliced into glowing bars, seen in depth with a focus that follows the cursor. [https://www.reactbits.dev/backgrounds/sliced-waves](https://www.reactbits.dev/backgrounds/sliced-waves) (CLI: `SlicedWaves`)
- **Soft Aurora** � Soft aurora borealis shader with 3D Perlin noise and cosine gradient palettes. [https://www.reactbits.dev/backgrounds/soft-aurora](https://www.reactbits.dev/backgrounds/soft-aurora) (CLI: `SoftAurora`)
- **Threads** � Flowing threads that fray apart and part around the cursor, from fine silk to contour lines. [https://www.reactbits.dev/backgrounds/threads](https://www.reactbits.dev/backgrounds/threads) (CLI: `Threads`)
- **Topography** � A 3D landscape drawn in glowing contour lines that rises under the cursor, with light pulses on click. [https://www.reactbits.dev/backgrounds/topography](https://www.reactbits.dev/backgrounds/topography) (CLI: `Topography`)
- **Waves** � Dense flowing lines that sway like silk, bend around the cursor and spring back into place. [https://www.reactbits.dev/backgrounds/waves](https://www.reactbits.dev/backgrounds/waves) (CLI: `Waves`)
- **Web Threads** � Glowing threads woven through luminous pinch points that light up under the cursor and carry light on click. [https://www.reactbits.dev/backgrounds/web-threads](https://www.reactbits.dev/backgrounds/web-threads) (CLI: `WebThreads`)
- **MCP Setup** � How AI agents can browse/search React Bits. [https://www.reactbits.dev/get-started/mcp](https://www.reactbits.dev/get-started/mcp)
- **Pro catalogue on reactbits.dev** � on-domain previews of every section below. [https://www.reactbits.dev/pro?utm_source=reactbits.dev&utm_medium=llms-txt&utm_campaign=free-to-pro](https://www.reactbits.dev/pro?utm_source=reactbits.dev&utm_medium=llms-txt&utm_campaign=free-to-pro)
- **Machine-readable catalogue** � the JSON this index is generated from, including every individual block and app UI variant with its own description and URL. [https://www.reactbits.dev/pro-manifest.json](https://www.reactbits.dev/pro-manifest.json)

### 3.6 Lisensi (verbatim)

Dari `https://www.reactbits.dev/get-started/introduction`:

> License
>
> Free for personal and commercial work under the MIT + Commons Clause license. Use the components
> in any app, website or product, but do not sell, sublicense or redistribute the components
> themselves.

Dari `llms.txt`:

> Everything on reactbits.dev is free and open source. There is a separate paid library, React Bits
> Pro, covering page blocks, application UI, templates and agent skills.

**Implikasi:** boleh dipakai di produk komersial (termasuk Rumah BRIDA), **tetapi dilarang**
menjual, mensublisensikan, atau me-redistribusikan komponennya sebagai komponen.

### 3.7 Keterbatasan Eksplorasi React Bits

| Aspek | Status |
|---|---|
| `registry.json` (1.274 entri) | **Terbaca penuh** dan dihitung |
| `llms.txt` (217 komponen + URL + CLI) | **Terbaca penuh** |
| Item JSON per komponen | **1 dari 419** dibaca penuh |
| Props/API per komponen | **Belum** - hanya terlihat pada 1 item |
| Demo visual / perilaku runtime | **Tidak diuji** - tidak ada browser automation |
| 201 komponen `Sound*` | Hanya teridentifikasi dari registry; **tidak** ada di `llms.txt`, halaman belum dibuka |
| React Bits Pro (230 komponen, 300 blocks, 300 app UI, 15 templates, 20 agent kit) | **Tidak dapat dibaca** - berbayar, domain terpisah `pro.reactbits.dev` |
| Kategori resmi di situs | **Tidak** diperiksa sebagai halaman terpisah; angka kategori berasal dari heading `llms.txt` |

---

## 4. Animata

### 4.1 Identitas dan Karakteristik

| Item | Detail | Status |
|---|---|---|
| Nama | Animata | Terverifikasi |
| Alamat | https://animata.design/ | Terverifikasi |
| Pembuat | "animata by codse from Nepal" | Terverifikasi dari footer |
| Popularitas | "Star 2.8k" / "2,802+ stars" | Klaim situs |
| Model | Copy-paste + CLI shadcn; "You don't need to install it as a dependency instead you can simply copy and paste the code, as shadcn/ui" | Terverifikasi (verbatim dari `/docs/setup`) |
| Styling | TailwindCSS | Terverifikasi |
| Struktur | Components, Demos, Changelog, Contributing | Terverifikasi |

### 4.2 Peta Katalog (dari `sitemap.xml`)

`sitemap.xml` memuat **213 URL** total: 1 root, 4 halaman blog, 4 halaman situs
(`/components`, `/resources`, `/credits`, `/text-animations`), dan **204 URL di bawah `/docs`**.

Dari 204 URL `/docs`, rinciannya:

| Kelompok | Jumlah |
|---|---|
| `/docs` (index) | 1 |
| `/docs/setup` | 1 |
| `/docs/<kategori>` (19 halaman kategori) | 19 |
| `/docs/<kategori>/<komponen>` (**halaman komponen**) | **154** |
| `/docs/changelog` + 13 bulan | 14 |
| `/docs/contributing` + 8 sub | 9 |
| `/docs/guides/*` | 2 |
| **Total `/docs`** | **204** |

> **Catatan angka:** sebuah saringan awal sempat menghasilkan 164 halaman komponen; angka itu
> **salah** karena 10 entri `https:` rusak ikut terhitung. Angka yang benar adalah **154**, dan
> itu konsisten dengan jumlah sidebar situs (lihat 4.3). Perbedaan ini dicatat agar tidak
> terulang.

### 4.3 Kategori dan Jumlah Komponen (19 kategori, 154 komponen)

Jumlah di bawah adalah jumlah halaman `/docs/<kategori>/<slug>` pada sitemap. Angka dalam tanda
kurung mengikuti sidebar situs dan **cocok** dengan hitungan sitemap.

| Kategori | Komponen |
|---|---|
| Background | 10 |
| Bento grid | 3 |
| Button | 13 |
| Card | 11 |
| Container | 5 |
| Floating Action Buttons (FABs) | 2 |
| Graphs & charts | 5 |
| Hero | 4 |
| Icon | 2 |
| Image | 5 |
| List | 7 |
| Overlay | 1 |
| PreLoader | 2 |
| Progress | 2 |
| Scroll | 1 |
| Skeleton | 6 |
| Tabs | 3 |
| Text | 42 |
| Widget | 30 |
| **Total** | **154** |
### 4.4 Daftar Lengkap 154 Komponen (nama file = URL)

Setiap baris adalah satu halaman dokumentasi. Nama ditampilkan dalam bentuk slug persis seperti pada URL; label tampilan di sidebar dapat berbeda (mis. slug `orbiting-items-3-d` berlabel 'Orbiting Items 3D'). Props/API hanya diverifikasi untuk komponen di 4.6.

#### Background (10)

- [background/animated-beam](https://animata.design/docs/background/animated-beam)
- [background/blurry-blob](https://animata.design/docs/background/blurry-blob)
- [background/boids-ecosystem](https://animata.design/docs/background/boids-ecosystem)
- [background/diagonal-lines](https://animata.design/docs/background/diagonal-lines)
- [background/dot](https://animata.design/docs/background/dot)
- [background/grid](https://animata.design/docs/background/grid)
- [background/interactive-grid](https://animata.design/docs/background/interactive-grid)
- [background/moving-gradient](https://animata.design/docs/background/moving-gradient)
- [background/shooting-stars](https://animata.design/docs/background/shooting-stars)
- [background/zigzag](https://animata.design/docs/background/zigzag)

#### Bento grid (3)

- [bento-grid/eight](https://animata.design/docs/bento-grid/eight)
- [bento-grid/gradient](https://animata.design/docs/bento-grid/gradient)
- [bento-grid/three](https://animata.design/docs/bento-grid/three)

#### Button (13)

- [button/ai-button](https://animata.design/docs/button/ai-button)
- [button/algolia-blue-button](https://animata.design/docs/button/algolia-blue-button)
- [button/algolia-white-button](https://animata.design/docs/button/algolia-white-button)
- [button/animated-follow-button](https://animata.design/docs/button/animated-follow-button)
- [button/duolingo](https://animata.design/docs/button/duolingo)
- [button/get-started-button](https://animata.design/docs/button/get-started-button)
- [button/ripple-button](https://animata.design/docs/button/ripple-button)
- [button/shining-button](https://animata.design/docs/button/shining-button)
- [button/slide-arrow-button](https://animata.design/docs/button/slide-arrow-button)
- [button/status-button](https://animata.design/docs/button/status-button)
- [button/swipe-button](https://animata.design/docs/button/swipe-button)
- [button/toggle-switch](https://animata.design/docs/button/toggle-switch)
- [button/work-button](https://animata.design/docs/button/work-button)

#### Card (11)

- [card/card-comment](https://animata.design/docs/card/card-comment)
- [card/card-spread](https://animata.design/docs/card/card-spread)
- [card/card-stack](https://animata.design/docs/card/card-stack)
- [card/case-study-card](https://animata.design/docs/card/case-study-card)
- [card/collab-card](https://animata.design/docs/card/collab-card)
- [card/flip-card](https://animata.design/docs/card/flip-card)
- [card/github-card-shiny](https://animata.design/docs/card/github-card-shiny)
- [card/github-card-skew](https://animata.design/docs/card/github-card-skew)
- [card/glowing-card](https://animata.design/docs/card/glowing-card)
- [card/led-board](https://animata.design/docs/card/led-board)
- [card/swap-text-card](https://animata.design/docs/card/swap-text-card)

#### Container (5)

- [container/animated-border-trail](https://animata.design/docs/container/animated-border-trail)
- [container/announcement-ribbon](https://animata.design/docs/container/announcement-ribbon)
- [container/cursor-tracker](https://animata.design/docs/container/cursor-tracker)
- [container/marquee](https://animata.design/docs/container/marquee)
- [container/sibling-focus-nav](https://animata.design/docs/container/sibling-focus-nav)

#### Floating Action Buttons (2)

- [fabs/flower-menu](https://animata.design/docs/fabs/flower-menu)
- [fabs/speed-dial](https://animata.design/docs/fabs/speed-dial)

#### Graphs & charts (5)

- [graphs/bar-chart](https://animata.design/docs/graphs/bar-chart)
- [graphs/donut-chart](https://animata.design/docs/graphs/donut-chart)
- [graphs/gauge-chart](https://animata.design/docs/graphs/gauge-chart)
- [graphs/progress](https://animata.design/docs/graphs/progress)
- [graphs/ring-chart](https://animata.design/docs/graphs/ring-chart)

#### Hero (4)

- [hero/hero-section-text-hover](https://animata.design/docs/hero/hero-section-text-hover)
- [hero/product-features](https://animata.design/docs/hero/product-features)
- [hero/shape-shifter](https://animata.design/docs/hero/shape-shifter)
- [hero/slack-intro](https://animata.design/docs/hero/slack-intro)

#### Icon (2)

- [icon/hover-interaction](https://animata.design/docs/icon/hover-interaction)
- [icon/icon-ripple](https://animata.design/docs/icon/icon-ripple)

#### Image (5)

- [image/disclose-image](https://animata.design/docs/image/disclose-image)
- [image/images-reveal](https://animata.design/docs/image/images-reveal)
- [image/skew-image](https://animata.design/docs/image/skew-image)
- [image/tilted-cover](https://animata.design/docs/image/tilted-cover)
- [image/trailing-image](https://animata.design/docs/image/trailing-image)

#### List (7)

- [list/avatar-list](https://animata.design/docs/list/avatar-list)
- [list/flipping-cards](https://animata.design/docs/list/flipping-cards)
- [list/menu-animation](https://animata.design/docs/list/menu-animation)
- [list/orbiting-items-3-d](https://animata.design/docs/list/orbiting-items-3-d)
- [list/orbiting-items](https://animata.design/docs/list/orbiting-items)
- [list/reveal-image](https://animata.design/docs/list/reveal-image)
- [list/transaction-list](https://animata.design/docs/list/transaction-list)

#### Overlay (1)

- [overlay/modal](https://animata.design/docs/overlay/modal)

#### PreLoader (2)

- [preloader/split-reveal](https://animata.design/docs/preloader/split-reveal)
- [preloader/vertical-tiles](https://animata.design/docs/preloader/vertical-tiles)

#### Progress (2)

- [progress/animatedtimeline](https://animata.design/docs/progress/animatedtimeline)
- [progress/spinner](https://animata.design/docs/progress/spinner)

#### Scroll (1)

- [scroll/stacked-sections](https://animata.design/docs/scroll/stacked-sections)

#### Skeleton (6)

- [skeleton/code](https://animata.design/docs/skeleton/code)
- [skeleton/cookie-banner](https://animata.design/docs/skeleton/cookie-banner)
- [skeleton/list](https://animata.design/docs/skeleton/list)
- [skeleton/receipt](https://animata.design/docs/skeleton/receipt)
- [skeleton/report](https://animata.design/docs/skeleton/report)
- [skeleton/wide-card](https://animata.design/docs/skeleton/wide-card)

#### Tabs (3)

- [tabs/fluid-tabs](https://animata.design/docs/tabs/fluid-tabs)
- [tabs/gooey-tabs](https://animata.design/docs/tabs/gooey-tabs)
- [tabs/shift-tabs](https://animata.design/docs/tabs/shift-tabs)

#### Text (42)

- [text/animated-gradient-text](https://animata.design/docs/text/animated-gradient-text)
- [text/blur-out-up](https://animata.design/docs/text/blur-out-up)
- [text/bold-copy](https://animata.design/docs/text/bold-copy)
- [text/bottom-up-letters](https://animata.design/docs/text/bottom-up-letters)
- [text/circular-text](https://animata.design/docs/text/circular-text)
- [text/counter](https://animata.design/docs/text/counter)
- [text/cycle-text](https://animata.design/docs/text/cycle-text)
- [text/double-underline](https://animata.design/docs/text/double-underline)
- [text/fade-through](https://animata.design/docs/text/fade-through)
- [text/focus-blur-resolve](https://animata.design/docs/text/focus-blur-resolve)
- [text/gibberish-text](https://animata.design/docs/text/gibberish-text)
- [text/glitch-text](https://animata.design/docs/text/glitch-text)
- [text/jitter-text](https://animata.design/docs/text/jitter-text)
- [text/jumping-text-instagram](https://animata.design/docs/text/jumping-text-instagram)
- [text/kinetic-center-build](https://animata.design/docs/text/kinetic-center-build)
- [text/line-by-line-slide](https://animata.design/docs/text/line-by-line-slide)
- [text/mask-reveal-up](https://animata.design/docs/text/mask-reveal-up)
- [text/metis-text](https://animata.design/docs/text/metis-text)
- [text/micro-scale-fade](https://animata.design/docs/text/micro-scale-fade)
- [text/mirror-text](https://animata.design/docs/text/mirror-text)
- [text/per-character-rise](https://animata.design/docs/text/per-character-rise)
- [text/per-word-crossfade](https://animata.design/docs/text/per-word-crossfade)
- [text/roll-text](https://animata.design/docs/text/roll-text)
- [text/scale-down-fade](https://animata.design/docs/text/scale-down-fade)
- [text/scroll-reveal](https://animata.design/docs/text/scroll-reveal)
- [text/shared-axis-y](https://animata.design/docs/text/shared-axis-y)
- [text/shared-axis-z](https://animata.design/docs/text/shared-axis-z)
- [text/shimmer-sweep](https://animata.design/docs/text/shimmer-sweep)
- [text/short-slide-down](https://animata.design/docs/text/short-slide-down)
- [text/short-slide-right](https://animata.design/docs/text/short-slide-right)
- [text/soft-blur-in](https://animata.design/docs/text/soft-blur-in)
- [text/split-text](https://animata.design/docs/text/split-text)
- [text/spring-scale-in](https://animata.design/docs/text/spring-scale-in)
- [text/swap-text](https://animata.design/docs/text/swap-text)
- [text/text-border-animation](https://animata.design/docs/text/text-border-animation)
- [text/text-explode-imessage](https://animata.design/docs/text/text-explode-imessage)
- [text/text-flip](https://animata.design/docs/text/text-flip)
- [text/ticker](https://animata.design/docs/text/ticker)
- [text/top-down-letters](https://animata.design/docs/text/top-down-letters)
- [text/typing-text](https://animata.design/docs/text/typing-text)
- [text/underline-hover-text](https://animata.design/docs/text/underline-hover-text)
- [text/wave-reveal](https://animata.design/docs/text/wave-reveal)

#### Widget (30)

- [widget/alarm-clock](https://animata.design/docs/widget/alarm-clock)
- [widget/battery-level](https://animata.design/docs/widget/battery-level)
- [widget/battery](https://animata.design/docs/widget/battery)
- [widget/calendar-event](https://animata.design/docs/widget/calendar-event)
- [widget/calorie-counter](https://animata.design/docs/widget/calorie-counter)
- [widget/clock-with-photo](https://animata.design/docs/widget/clock-with-photo)
- [widget/cycling](https://animata.design/docs/widget/cycling)
- [widget/delivery-card](https://animata.design/docs/widget/delivery-card)
- [widget/direction-card](https://animata.design/docs/widget/direction-card)
- [widget/expense-tracker](https://animata.design/docs/widget/expense-tracker)
- [widget/flight-widget](https://animata.design/docs/widget/flight-widget)
- [widget/fund-widget](https://animata.design/docs/widget/fund-widget)
- [widget/live-score](https://animata.design/docs/widget/live-score)
- [widget/mobile-detail](https://animata.design/docs/widget/mobile-detail)
- [widget/music-widget](https://animata.design/docs/widget/music-widget)
- [widget/notes](https://animata.design/docs/widget/notes)
- [widget/profile](https://animata.design/docs/widget/profile)
- [widget/reminder-widget](https://animata.design/docs/widget/reminder-widget)
- [widget/reminder](https://animata.design/docs/widget/reminder)
- [widget/score-board](https://animata.design/docs/widget/score-board)
- [widget/security-alert](https://animata.design/docs/widget/security-alert)
- [widget/shopping-list](https://animata.design/docs/widget/shopping-list)
- [widget/sleep-tracker](https://animata.design/docs/widget/sleep-tracker)
- [widget/storage-status](https://animata.design/docs/widget/storage-status)
- [widget/storage-widget](https://animata.design/docs/widget/storage-widget)
- [widget/study-timer](https://animata.design/docs/widget/study-timer)
- [widget/vpn-widget](https://animata.design/docs/widget/vpn-widget)
- [widget/water-tracker](https://animata.design/docs/widget/water-tracker)
- [widget/weather-card](https://animata.design/docs/widget/weather-card)
- [widget/weekly-progress](https://animata.design/docs/widget/weekly-progress)

### 4.5 Instalasi dan Dependensi (verbatim)

**Prasyarat** (dari `https://animata.design/docs/setup`):

> Requirements
>
> TailwindCSS : We use TailwindCSS for styling. See the TailwindCSS documentation for more information.
> Motion (Optionally required): Some complex animations require the motion package. See the Motion
> documentation for more information.
> Lucide Icons or Radix Icon (Optional): Some components use Lucide Icons or Radix Icons.

**Dependency dasar:**

```bash
npm install tailwind-merge clsx lucide-react
```

**Helper `cn`** (verbatim) - diletakkan di `libs/utils.ts`:

```ts
import { type ClassValue, clsx } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

**Struktur folder yang diasumsikan** (verbatim):

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./*"]
    }
  }
}
```

**CLI (contoh, verbatim dari halaman Card Stack):**

```bash
pnpm dlx shadcn@latest add https://animata.design/r/card/card-stack.json
```

Pola registry: `https://animata.design/r/<kategori>/<slug>.json`.

**Catatan setup penting (verbatim):**

> If you see something that has been imported but not mentioned in the documentation, then it is a
> dependency that you need to install. If it starts with `@/` then it is Animata's component else it
> is an external dependency.

> If something is not working, then the docs may be missing CSS configuration (custom `@keyframes`
> or `@theme` values).

Pernyataan situs juga mencatat: "Tailwind v4 includes animation utilities natively, so the
`tailwindcss-animate` plugin is no longer needed."

### 4.6 API Terverifikasi (2 komponen)

Hanya **2 dari 154** komponen yang API-nya dibaca penuh pada sesi ini.

**a. Ripple Button** - `https://animata.design/docs/button/ripple-button`

Item registry `button-ripple-button.json`:

- `dependencies: []`, `registryDependencies: []` (**tanpa dependency eksternal**)
- File: `components/animata/button/ripple-button.tsx` + `ripple-button.css`
- Props: `interface RippleButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> { children: React.ReactNode }`
- Perilaku: ripple dibuat dari posisi kursor (`getBoundingClientRect`), kelas `ripple-enter` /
  `ripple-leave`, animasi 250ms `ease-out`.

**b. Card Stack** - `https://animata.design/docs/card/card-stack`

- Dependency: `motion` (perintah dokumen: `npm install motion`)
- Registry memasang `card-stack.tsx` **dan** `hooks/use-prefers-reduced-motion.ts`
- Sub-komponen: `CardStack`, `CardStack.Viewport`, `CardStack.List`, `CardStack.Card`,
  `CardStack.Trigger`
- Props terverifikasi:
  - depth: jumlah kartu dalam stack (1-3)
  - `autoplay`: `boolean`, default `false`
  - `autoplayInterval`: `number`, default `4500` (ms)
  - `onItemsChange`: `(items: T[]) => void` - dipanggil setelah setiap rotasi dengan array terurut
  - `CardStack.Trigger` - `full: boolean` (default `false`), `aria-label: string` (default `"Show next card"`)

**Catatan implementasi dari dokumen (verbatim, ringkas):** `CardStack.List` memakai
`AnimatePresence` dengan `mode="sync"`; urutan tumpukan dari `zIndex` Motion (front 20, middle 5,
back 0), bukan Tailwind `z-*`; dengan `prefers-reduced-motion`, rotasi instan dan durasi menjadi nol.
### 4.7 Catatan Aksesibilitas

Animata adalah satu-satunya dari empat pustaka yang **secara eksplisit menangani reduced motion di
dokumentasi komponennya**:

- `Card Stack` memasang hook `usePrefersReducedMotion` (didasarkan pada
  `window.matchMedia("(prefers-reduced-motion: reduce)")` dengan fallback `addListener` legacy) dan
  mematikan durasi rotasi saat preferensi aktif.
- Situs menerbitkan panduan `https://animata.design/docs/guides/animated-react-text-effects` yang
  dinyatakan memuat "accessibility notes" (dari changelog 2026-09). **Isi panduan belum dibaca.**

Ini sejalan dengan aturan proyek (`prefers-reduced-motion` wajib dihormati). Namun **jangan
menganggap seluruh 154 komponen** sudah menangani reduced motion - hanya 1 komponen yang
terverifikasi.

> **Koreksi terhadap dugaan sebelumnya.** Tidak ada bukti bahwa Animata memakai Web Animations API
> secara menyeluruh, dan tidak ditemukan penjelasan "mengapa Animated Beam membuang
> `getBoundingClientRect`". Changelog `2026-09` yang dibaca **tidak** memuat kedua hal itu;
> isinya soal perbaikan konversi homepage dan panduan SEO. Klaim semacam itu **tidak dimasukkan**
> ke dokumen ini.

### 4.8 Keterbatasan Eksplorasi Animata

| Aspek | Status |
|---|---|
| `sitemap.xml` (213 URL) | **Terbaca penuh** dan dihitung |
| Daftar 154 halaman komponen + URL | **Terbaca penuh** |
| `/docs/setup` | **Terbaca penuh** |
| Changelog `2026-09` | **Terbaca penuh** |
| Halaman komponen | **2 dari 154** dibaca penuh (`ripple-button`, `card-stack`) |
| Item registry JSON | **1 dari 154** dibaca penuh (`button-ripple-button.json`) |
| Changelog lain (12 bulan lain) | **Belum dibaca** |
| `/docs/guides/*` (2 halaman) | **Belum dibaca** |
| Demo interaktif | **Tidak diuji** |
| Lisensi per komponen | **Tidak ditemukan pernyataan lisensi eksplisit** pada halaman yang dibaca. Situs menyebut MIT pada panduan teks (dari ringkasan changelog: "ten MIT presets"), tetapi **pernyataan lisensi resmi belum diverifikasi**. Jangan menganggap MIT tanpa konfirmasi. |

---

## 5. Hover.dev

### 5.1 Identitas dan Karakteristik

| Item | Detail | Status |
|---|---|---|
| Nama | Hover.dev | Terverifikasi |
| Alamat | https://www.hover.dev/ | Terverifikasi |
| Pembuat | "Made with banana by @tomisloading" | Terverifikasi dari footer |
| Badan hukum | "(c) 2024 Hover Dev, LLC. All rights reserved." | Terverifikasi dari footer |
| Stack | React + Tailwind CSS + (Framer Motion / vanilla JS / keyframes / library animasi lain) | Terverifikasi (verbatim) |
| Model | Sebagian gratis, sebagian berbayar (Pro) | Terverifikasi |
| Peta mesin | **Tidak ada registry.** Halaman di-render server (Next.js) sehingga HTML dapat dibaca | Terverifikasi |

### 5.2 Peta Kategori (30 kategori, 141 komponen)

Struktur navigasi di situs memisahkan **Components** dan **Sections**:

**Sections (12):** 3D, FAQ, Features, Form, Hero, Kanban Boards, Pricing, Sign In, Stats,
Testimonial.

**Components (18):** Accordions, Buttons, Calendars, Cards, Carousels, Countdown, Dropdown Menus,
Grids, Inputs, Links, Loaders, Modals, Navbars & Menus, Notifications, Other, Progress, Tabs,
Tables, Text, Toggles.

> **Catatan pemetaan:** kedua daftar di atas adalah label navigasi. Halaman `/components/<slug>`
> yang benar-benar ada berjumlah **30** (lihat tabel 5.3) dan itulah yang dipakai sebagai sumbu
> kategori. Label navigasi tidak selalu sama dengan slug URL (mis. label "Navbars & Menus" ->
> `/components/navigation`; "3D" -> `/components/three-d`; "Kanban Boards" -> `/components/boards`).

### 5.3 Daftar Komponen dan Status Free/Pro

Dihitung dari 30 halaman kategori. Status dibaca dari markup halaman: badge `Free` (hijau) atau
tautan `Get the code` yang mengarah ke `/pricing` (Pro).

**Ringkasan: 141 komponen - 57 Free, 84 Pro.**

| Kategori | Total | Free | Pro | URL |
|---|---|---|---|---|
| accordions | 3 |  | 3 | <https://www.hover.dev/components/accordions> |
| boards | 1 |  | 1 | <https://www.hover.dev/components/boards> |
| buttons | 18 | 7 | 11 | <https://www.hover.dev/components/buttons> |
| calendars | 1 | 0 | 1 | <https://www.hover.dev/components/calendars> |
| cards | 14 | 6 | 8 | <https://www.hover.dev/components/cards> |
| carousels | 6 | 2 | 4 | <https://www.hover.dev/components/carousels> |
| countdown | 2 |  | 2 | <https://www.hover.dev/components/countdown> |
| dropdown-menu | 3 | 3 | 0 | <https://www.hover.dev/components/dropdown-menu> |
| faq | 2 | 0 | 2 | <https://www.hover.dev/components/faq> |
| features | 7 | 2 | 5 | <https://www.hover.dev/components/features> |
| forms | 2 | 0 | 2 | <https://www.hover.dev/components/forms> |
| grids | 3 |  | 3 | <https://www.hover.dev/components/grids> |
| heros | 10 | 3 | 7 | <https://www.hover.dev/components/heros> |
| inputs | 1 | 0 | 1 | <https://www.hover.dev/components/inputs> |
| links | 7 | 5 | 2 | <https://www.hover.dev/components/links> |
| loaders | 4 | 2 | 2 | <https://www.hover.dev/components/loaders> |
| modals | 2 | 2 | 0 | <https://www.hover.dev/components/modals> |
| navigation | 11 | 2 | 9 | <https://www.hover.dev/components/navigation> |
| notifications | 2 |  | 2 | <https://www.hover.dev/components/notifications> |
| other | 12 | 8 | 4 | <https://www.hover.dev/components/other> |
| pricing | 4 | 0 | 4 | <https://www.hover.dev/components/pricing> |
| progress | 1 | 0 | 1 | <https://www.hover.dev/components/progress> |
| sign-in | 2 | 0 | 2 | <https://www.hover.dev/components/sign-in> |
| stats | 1 | 0 | 1 | <https://www.hover.dev/components/stats> |
| tables | 1 | 0 | 1 | <https://www.hover.dev/components/tables> |
| tabs | 3 | 2 | 1 | <https://www.hover.dev/components/tabs> |
| testimonials | 9 | 0 | 9 | <https://www.hover.dev/components/testimonials> |
| text | 5 | 5 | 0 | <https://www.hover.dev/components/text> |
| three-d | 2 | 2 | 0 | <https://www.hover.dev/components/three-d> |
| toggles | 2 |  | 2 | <https://www.hover.dev/components/toggles> |
| **Total** | **141** | **57** | **84** | |

#### Nama komponen per kategori

Penanda **(Free)** = kode dapat dilihat. Tanpa penanda = Pro (berbayar). Nama disalin persis dari heading halaman; typo sumber dipertahankan (mis. `Retracting Sidedar`).

**accordions** (3)

- Vertical Accordion **(Free)**
- Basic FAQ
- Accordion Solutions

**boards** (1)

- Custom Kanban **(Free)**

**buttons** (18)

- Neu Follow Button
- Wet Paint Button
- Marquee Button
- Encrypt Button **(Free)**
- Dot Expand Button
- Load Button
- Hamburger Button **(Free)**
- Magnet Button
- Dotted Button **(Free)**
- Gradient Shadow Button
- Splash Button
- Spotlight Button **(Free)**
- Rounded Slide Button
- Neumorphism Button **(Free)**
- Shiny Button
- Draw Outline Button **(Free)**
- Neubrutalism Button **(Free)**
- AI Button

**calendars** (1)

- Flip Calendar

**cards** (14)

- AI Gradient Animation Card **(Free)**
- Block In Text Card **(Free)**
- Spring Cards
- Swipe Cards **(Free)**
- Shimmer Border Card
- Tilt Shine Card
- Outline Cards
- Drag Cards **(Free)**
- Squishy Card **(Free)**
- Hover Tilt Card **(Free)**
- Shuffle Cards
- Color Change Cards
- 3D Hover Screen Card
- Reveal Cards

**carousels** (6)

- Blog Post Carousel
- Swipe Carousel **(Free)**
- Horizontal Scroll Carousel **(Free)**
- Stagger Testimonials
- Card Carousel
- Modern Carousel

**countdown** (2)

- Shifting Countdown **(Free)**
- Sticky Countdown

**dropdown-menu** (3)

- Shifting Dropdown **(Free)**
- Staggered Dropdown **(Free)**
- Flyout Link **(Free)**

**faq** (2)

- Basic FAQ
- Tabs FAQ

**features** (7)

- Commerce Backbone Features
- Code Beams **(Free)**
- Bouncy Card Features **(Free)**
- Collapse Card Features
- Tabs Features
- Swap Column Features
- Vertical Slide Features

**forms** (2)

- Terminal Contact Form
- Shifting Contact Form

**grids** (3)

- Split Flap Display
- Reveal Bento **(Free)**
- Grid Cards

**heros** (10)

- Dark Grid Hero
- Fifty Fifty Hero
- Smooth Scroll Hero **(Free)**
- Neu Hero
- Aurora Hero **(Free)**
- Shuffle Hero **(Free)**
- Image Trail Hero
- Drag Shuffle Hero
- Grid Hover Hero
- Logo Hero

**inputs** (1)

- Beam Input

**links** (7)

- Reveal Links **(Free)**
- Tilt Chip Link
- Clip Path Links **(Free)**
- Shifting Dropdown **(Free)**
- Takeover Links
- Flyout Link **(Free)**
- Hover Image Links **(Free)**

**loaders** (4)

- Path Finder Loader
- Shuffle Loader
- Bar Loader **(Free)**
- Cutout Text Loader **(Free)**

**modals** (2)

- Drag Close Drawer **(Free)**
- Spring Modal **(Free)**

**navigation** (11)

- Rounded Drawer Nav
- Flyout Navbar
- Retracting Sidedar **(Free)**
- Corner Nav
- Icon Side Nav **(Free)**
- Simple Floating Nav
- Glass Navbar
- Side Stagger Navigation
- Liquid Side Nav
- Hover Flip Nav
- Floating Bottom Nav

**notifications** (2)

- Slide In Notifications **(Free)**
- Stacked Notifications

**other** (12)

- Swap Logos
- Vanish List **(Free)**
- Logo Origami **(Free)**
- Ping Icon
- Mouse Image Trail **(Free)**
- Mouse Move Line Drawing **(Free)**
- Fuzzy Overlay **(Free)**
- Bubble Text **(Free)**
- Bar Poll **(Free)**
- Spinning Box Text **(Free)**
- Multi Bar Parallax
- Opposite Scroll Content

**pricing** (4)

- Dark Gradient Pricing
- Neu Pricing
- Squishy Pricing
- Slider Pricing

**progress** (1)

- Morph Stepped Progress

**sign-in** (2)

- Dark Grid Auth
- Slide In Auth

**stats** (1)

- Count Up Stats

**tables** (1)

- Shuffle Sort Table

**tabs** (3)

- Slide Tabs **(Free)**
- Shift Highlight Tabs
- Chip Tabs **(Free)**

**testimonials** (9)

- Hover Greyscale Logo Carousel
- Ribbon Logos
- Stagger Testimonials
- Spinning Logos
- Folding Logos
- Scrolling Testimonials
- Stacked Card Testimonials
- Shuffle Cards
- Double Scrolling Logos

**text** (5)

- Live Users Now **(Free)**
- Draw Circle Text **(Free)**
- Vanish Text **(Free)**
- Fit Text To Container **(Free)**
- Bubble Text **(Free)**

**three-d** (2)

- Floating Phone **(Free)**
- Particle Ring **(Free)**

**toggles** (2)

- Slider Toggle **(Free)**
- Fancy Dark Mode Toggle

### 5.4 Cara Penggunaan

- Komponen **Free**: tombol **VIEW CODE** membuka kode di halaman; tersedia pilihan bahasa
  (`react/javascript/tailwind/motion`, `react/typescript/tailwind/motion`, `javascript/tailwind`,
  `react/tailwind`, `javascript/tailwind/css`, dll.). Nama file sumber tertera, mis.
  `EncryptButton.jsx`, `SpotlightButton.jsx`, `TiltCard.jsx`, `SwipeCards.jsx`, `BubbleText.jsx`.
- Komponen **Pro**: hanya preview + "Get the code" yang mengarah ke `/pricing`. **Kode tidak dapat
  dibaca.**
- Tidak ada CLI maupun registry publik. Adopsi = salin manual dari halaman.

### 5.5 Harga dan Lisensi (verbatim)

Dari `https://www.hover.dev/pricing`:

> FREE for basic components, or...
>
> **Hover Pro** - `$49` /forever - `$149` + local taxes
>
> - Purchase Hover Pro Lifetime access - Buy once, use forever. No monthly subscription you'll forget to cancel.
> - All inclusive - Download and use every component and template in our library unlimited times.
> - Current & future - New components added regularly to inspire your next page or feature.
> - Priority suggestions - Any user can submit suggestions for new components, but your suggestions will be prioritized.
> - Modern tech - All components are built with React and styled with Tailwind CSS.

> [!WARNING]
> Halaman menampilkan **dua angka** (`$49 /forever` dan `$149 + local taxes`) tanpa label tier yang
> jelas pada teks yang terbaca. **Hubungan antara keduanya tidak disimpulkan di sini.** Verifikasi
> manual di halaman diperlukan sebelum mengutip harga.

**Lisensi (verbatim dari footer):**

> Components subject to copyright and may not be redistributed without the written consent of
> Hover.dev

Footer juga menautkan **Legal: License, Privacy Policy, Terms**.

**Implikasi:** komponen Free pun **tidak boleh di-redistribusikan**. Pemakaian di dalam produk
Rumah BRIDA perlu ditinjau terhadap halaman License sebelum dipakai di kode produksi.

### 5.6 Dependensi

Tidak ada manifest dependensi terpusat. Situs menyatakan (verbatim):

> Components are built with React, Tailwind CSS, and some combination of Framer Motion, vanilla JS
> animations, keyframes animations, or another popular, stable JavaScript animation library.

Dependensi **per komponen** terlihat pada dropdown varian di halaman, mis.
`react/javascript/tailwind/motion` atau `javascript/tailwind/css`. Daftar ini **belum** diekstrak
sistematis untuk seluruh 57 komponen Free.

### 5.7 Keterbatasan Akses Hover.dev

| Aspek | Status |
|---|---|
| 30 halaman kategori | **Terbaca penuh** (HTML server-rendered) |
| Nama 141 komponen + status Free/Pro | **Terverifikasi** |
| Halaman `/pricing` | **Terbaca** (teks harga terbaca, tetapi relasi dua angka tidak jelas) |
| Kode 57 komponen Free | **Tidak dibaca** - hanya nama file yang terlihat di markup |
| Kode 84 komponen Pro | **Tidak dapat diakses** |
| Halaman individual komponen | **Tidak ada** - konten ada di dalam halaman kategori |
| Props/API | **Belum** diekstrak |
| Templates | **Belum diperiksa** |
| `/faq` dan `/css-color-palette-generator` | **Belum diperiksa** |

---

## 6. Perbandingan Keempat Pustaka

### 6.1 Tabel ringkas

| Aspek | Lightswind | React Bits | Animata | Hover.dev |
|---|---|---|---|---|
| Jumlah komponen terverifikasi | 218 (registry) + 567 block (89 kategori) | 419 judul unik (217 di `llms.txt`) | 154 (19 kategori) | 141 (30 kategori) |
| Model distribusi | Copy-paste, CLI, MCP | Copy-paste, CLI (shadcn/jsrepo) | Copy-paste, CLI shadcn | Copy-paste manual |
| Registry machine-readable | Ya - `api/registry` (kode sumber lengkap di `files[].content`) | Ya - `r/registry.json` + item JSON | Ya - `r/<kategori>/<slug>.json` (tanpa index) | **Tidak ada** |
| Styling | Tailwind v3/v4 | CSS **atau** Tailwind (4 flavour) | Tailwind saja | Tailwind |
| Engine animasi utama | Framer Motion (104 item), GSAP (8), Three (8) | Motion (112), GSAP (72), ogl (40), Three (24) | Motion (opsional, per komponen) | Framer Motion / vanilla / keyframes |
| Bisa dipakai tanpa Tailwind | Sebagian (komponen bergantung class Tailwind) | **Ya** - varian `-CSS` | Tidak | Tidak |
| Lisensi | MIT (open-source); Pro/Enterprise komersial | MIT + Commons Clause | **Belum terverifikasi** | Copyright, no redistribution; Pro berbayar |
| Status berbayar | 92 item Pro dari 218 | Pro terpisah (domain lain) | Tidak ada tier berbayar yang terlihat | **84 dari 141 Pro** |
| Akses kode | Terbuka (kecuali Pro) | Terbuka | Terbuka | **Hanya 57 Free** |
| Kedalaman dokumentasi props | Props table per komponen (1 diverifikasi) | Props per komponen (1 diverifikasi) | Props table + catatan implementasi (2 diverifikasi) | Tidak ada halaman per komponen |
| Kesiapan adopsi di proyek ini | **Tertinggi** - sudah terpasang | Sedang - Tailwind sudah ada, perlu Motion/GSAP | Sedang-rendah - Tailwind sudah ada, perlu Motion | Rendah - Tailwind sudah ada, lisensi ketat |

### 6.2 Kekuatan masing-masing

**Lightswind**

- Katalog terbesar (218 komponen + 567 block) dan **satu-satunya yang sudah terintegrasi** di
  proyek (plugin Tailwind, `cn`, alias `@`, class `dark`).
- Registry memuat **kode sumber lengkap** (`files[].content`), jadi komponen dapat dievaluasi tanpa
  membuka situs.
- Memiliki CLI dan MCP server - jalur otomasi paling matang.
- Block per kategori industri (FinTech, HealthTech, Security/DevSecOps, dsb.) memudahkan
  pencarian pola halaman utuh.
- **Kelemahan:** 104/218 butuh Framer Motion; 92 item Pro; hitungan kategori situs vs registry
  tidak konsisten.

**React Bits**

- **Satu-satunya yang menyediakan varian CSS murni** - paling cocok untuk proyek yang sistem
  styling utamanya bukan Tailwind, seperti Rumah BRIDA.
- 4 flavour (JS/TS x CSS/TW) menurunkan biaya adopsi.
- Banyak komponen **tanpa dependency** sama sekali.
- `llms.txt` adalah peta paling ramah-agent dari keempat pustaka (nama + deskripsi + URL + CLI).
- **Kelemahan:** 201 komponen `Sound*` hanya di registry; kategori resmi tidak diverifikasi sebagai
  halaman; Pro di domain terpisah.

**Animata**

- Dokumentasi paling **jujur soal implementasi**: menjelaskan `AnimatePresence mode="sync"`,
  urutan `zIndex`, penanganan klik berlebih, dan `prefers-reduced-motion`.
- Satu-satunya yang **memverifikasi penanganan reduced motion** di level komponen.
- 42 preset Text + 30 Widget - kekuatan di teks dan widget dashboard.
- Registry per item memuat kode + CSS sekaligus.
- **Kelemahan:** Tailwind wajib; lisensi belum terverifikasi; hanya 2 komponen diperiksa mendalam.

**Hover.dev**

- Nama komponen paling deskriptif dan berorientasi efek (mis. "Wet Paint Button",
  "Squishy Card", "Sticker Peel").
- Bernilai sebagai **referensi pola visual**, bukan sumber kode.
- **Kelemahan:** 84/141 Pro; tidak ada registry; lisensi melarang redistribusi; tidak ada halaman
  per komponen.

### 6.3 Ringkasan keterbatasan

| Pustaka | Yang benar-benar diperiksa mendalam | Yang hanya dipetakan |
|---|---|---|
| Lightswind | Registry penuh, katalog block penuh, 1 halaman komponen | 217 halaman komponen, seluruh halaman block individual |
| React Bits | Registry penuh, `llms.txt` penuh | 418 item JSON komponen, seluruh demo |
| Animata | Sitemap penuh, setup, 1 changelog, 2 halaman komponen | 152 halaman komponen, 12 changelog, 2 guides |
| Hover.dev | 30 halaman kategori, halaman pricing | Seluruh kode komponen, templates, FAQ |

---

## 7. Indeks Referensi berdasarkan Kebutuhan

Setiap entri memetakan **kebutuhan** -> **kategori/komponen** -> **URL**. Semua nama komponen di
bawah berasal dari katalog terverifikasi di Bagian 2-5; halaman detail yang belum dibuka ditandai
sebagai kandidat, bukan rekomendasi final.

### 7.1 Hero dan background

| Sumber | Kandidat | URL |
|---|---|---|
| Lightswind blocks | Hero (13), Animated Hero (12), Background (5), Animated Background (3) | <https://lightswind.com/blocks/hero> |
| Lightswind komponen | Aurora Shader, Beam Grid Background, Interactive Grid Background, Particles Background, Shader Background, Fluid Chrome, Cyber Hive, Cosmic Dust | `https://lightswind.com/components/<slug>` (mis. `aurora-shader`) |
| React Bits | 63 Backgrounds - mis. `Aurora`, `Balatro`, `Beams`, `DarkVeil`, `DotGrid`, `FaultyTerminal`, `LightRays`, `LiquidChrome`, `PrismatiBurst` | lihat daftar 3.5 kategori **Backgrounds** |
| Animata | Background (10): `animated-beam`, `blurry-blob`, `boids-ecosystem`, `interactive-grid`, `moving-gradient`, `shooting-stars`; Hero (4) | <https://animata.design/docs/background> |
| Hover.dev | Heros (10): Dark Grid Hero, Fifty Fifty Hero, Smooth Scroll Hero (Free), Neu Hero, Aurora Hero (Free), Shuffle Hero (Free), Image Trail Hero, Drag Shuffle Hero, Grid Hover Hero, Logo Hero | <https://www.hover.dev/components/heros> |

### 7.2 Card dan efek hover

| Sumber | Kandidat | URL |
|---|---|---|
| Lightswind | Glowing Cards, Interactive Gradient Card, Magic Card, Shader Card, Orbit Card, Seasonal Hover Cards, 3D Perspective Card | <https://lightswind.com/components/glowing-cards>, <https://lightswind.com/components/interactive-gradient-card> |
| React Bits | `ChromaGrid`, `SpotlightCard`, `TiltedCard`, `BounceCards`, `CardSwap`, `ReflectiveCard`, `DecayCard`, `FlowingMenu`, `StickerPeel` | daftar 3.5 kategori **Components** |
| Animata | Card (11): `glowing-card`, `card-spread`, `card-stack`, `flip-card`, `swap-text-card`, `case-study-card`, `github-card-shiny`, `led-board` | <https://animata.design/docs/card> |
| Hover.dev | Cards (14): AI Gradient Animation Card (Free), Block In Text Card (Free), Swipe Cards (Free), Drag Cards (Free), Squishy Card (Free), Hover Tilt Card (Free); Spring Cards, Shimmer Border Card, Tilt Shine Card, Reveal Cards (Pro) | <https://www.hover.dev/components/cards> |

### 7.3 Animasi teks

| Sumber | Kandidat | URL |
|---|---|---|
| Lightswind | Text (10): Aurora Text Effect, Scroll Reveal, Shiny Text, Text Scroll Marquee, Typing Text, Rolling Text 3d, 3d Scroll Paragraph, Video Text, Looping Words, Text Particle Animation | <https://lightswind.com/components/aurora-text-effect> |
| React Bits | **Text Animations (33)** - `ASCIIText`, `BlurText`, `CircularText`, `CountUp`, `CurvedLoop`, `DecryptedText`, `DepthText`, `EchoText`, `FallingText`, `FoldText`, `GlitchText`, `GradientText`, `RotatingText`, `ScrambledText`, `ScrollFloat`, `ScrollReveal`, `ScrollVelocity`, `ShinyText`, `SplitText`, `TextCursor`, `TextPressure`, `TextType`, `TrueFocus`, `VariableProximity`, `WarpText`, `StrokeText`, `TechText`, `TextLoop`, `MaskedHeading`, `ParticleText`, `SplitFlapText` | <https://www.reactbits.dev/text-animations> |
| Animata | **Text (42)** - preset terbesar; mis. `typing-text`, `glitch-text`, `shimmer-sweep`, `split-text`, `text-flip`, `wave-reveal`, `circular-text`, `counter`, `ticker` | <https://animata.design/docs/text> |
| Hover.dev | Text (5, **semua Free**): Live Users Now, Draw Circle Text, Vanish Text, Fit Text To Container, Bubble Text | <https://www.hover.dev/components/text> |
### 7.4 Dashboard dan widget

| Sumber | Kandidat | URL |
|---|---|---|
| Lightswind blocks | Analytics (23), AI Analytics (8), Data & Admin (16), Enterprise Admin (13), App Shell & Layouts (16), Dashboard (0) | <https://lightswind.com/blocks/analytics>, <https://lightswind.com/blocks/data-admin> |
| Lightswind komponen | AI Usage Chart, Scroll Timeline, Drag Order List, Stack List, World Map, Globe | <https://lightswind.com/components/ai-usage-chart> |
| React Bits | `AnimatedList`, `ScrollStack`, `Stepper`, `SwipeRow`, `StatusMark`, `Counter`, `CountUp` | daftar 3.5 kategori **Components** |
| Animata | **Widget (30)** - `weather-card`, `alarm-clock`, `battery`, `calorie-counter`, `expense-tracker`, `flight-widget`, `fund-widget`, `live-score`, `music-widget`, `sleep-tracker`, `storage-status`, `study-timer`, `vpn-widget`, `water-tracker`, `weekly-progress`, `score-board`, `security-alert`, `delivery-card`, `direction-card`, `cycling`, `notes`, `profile`, `reminder`; **Graphs & charts (5)**: `bar-chart`, `donut-chart`, `gauge-chart`, `progress`, `ring-chart` | <https://animata.design/docs/widget>, <https://animata.design/docs/graphs> |
| Hover.dev | Boards (1): Custom Kanban (Free); Tables (1): Shuffle Sort Table (Pro); Stats (1): Count Up Stats (Pro) | <https://www.hover.dev/components/boards> |

### 7.5 Micro-interactions

| Sumber | Kandidat | URL |
|---|---|---|
| React Bits | **Micro (35)** - `BellToggle`, `SquishSwitch`, `SpringCheck`, `HoldButton`, `SwipeRow`, `SwipeToast`, `WakeSlider`, `CometDial`, `JellyRadio`, `GlideSelect`, `VoicePill`, `PromptBar`, `SloshGauge`, `TearTicket`, `PaperCrumple`, `SlingButton`, `FuseButton`, `ScrubField`, `CodeSlots`, `WarmTooltip`, `StatusMark`, `CallChip`, `ThoughtLine` | <https://www.reactbits.dev/components> (kategori Micro) |
| Lightswind | Cursor (7), Button (12): Ripple Button, Shine Button, Magnetic Button, Confetti Button, Holo Button, Liquid Glass Button, Slide To Confirm, Animated Copy Button, Toggle Theme | <https://lightswind.com/components/ripple-button> |
| Animata | Button (13): `ripple-button`, `ai-button`, `shining-button`, `duolingo`, `toggle-switch`, `swipe-button`, `status-button`, `work-button`; Tabs (3): `fluid-tabs`, `gooey-tabs`, `shift-tabs` | <https://animata.design/docs/button>, <https://animata.design/docs/button/ripple-button> |
| Hover.dev | Buttons (18): 7 Free (Encrypt, Hamburger, Dotted, Spotlight, Neumorphism, Draw Outline, Neubrutalism); Toggles (2): Slider Toggle (Free), Fancy Dark Mode Toggle (Pro) | <https://www.hover.dev/components/buttons> |

### 7.6 Navigasi dan sidebar

| Sumber | Kandidat | URL |
|---|---|---|
| Lightswind | Navigation (4): `breadcrumb`, `navigation-menu`, `pagination`, `sidebar`; Morphing Navigation, Hamburger Menu Overlay, Marquee Menu, Dock; blocks Animated Sidebar (5), Sidebar (7), Navigation (5) | <https://lightswind.com/blocks/sidebar> |
| React Bits | `BranchedMenu`, `BubbleMenu`, `CardNav`, `FlowingMenu`, `GooeyNav`, `PillNav`, `StaggeredMenu`, `LineSidebar`, `PillNav` | daftar 3.5 kategori **Components** |
| Animata | Container (5): `sibling-focus-nav`; List (7): `menu-animation`; FABs (2): `flower-menu`, `speed-dial` | <https://animata.design/docs/container> |
| Hover.dev | Navigation (11): Retracting Sidedar (Free), Icon Side Nav (Free); Flyout Navbar, Corner Nav, Glass Navbar, Liquid Side Nav, Hover Flip Nav, Floating Bottom Nav (Pro) | <https://www.hover.dev/components/navigation> |

### 7.7 Scroll animations

| Sumber | Kandidat | URL |
|---|---|---|
| Lightswind | 3D Scroll Trigger, Cinematic Scroll, Scroll Cards, Scroll List, Scroll Timeline, Scroll Reveal; blocks Animated Scroll (2), Scroll (1) | <https://lightswind.com/components/scroll-reveal> |
| React Bits | `AnimatedContent`, `ScrollFloat`, `ScrollReveal`, `ScrollVelocity`, `ScrollStack`, `ScrollExpand`, `DriftWall`, `InfiniteSpiral`, `Parallax`-style backgrounds | daftar 3.5 kategori **Animations** |
| Animata | Scroll (1): `stacked-sections`; Text: `scroll-reveal`, `line-by-line-slide`, `mask-reveal-up` | <https://animata.design/docs/scroll/stacked-sections> |
| Hover.dev | Heros: Smooth Scroll Hero (Free); Other: Opposite Scroll Content (Pro) | <https://www.hover.dev/components/other> |

### 7.8 Tabel dan visualisasi data

| Sumber | Kandidat | URL |
|---|---|---|
| Lightswind | `table`, `chart` (registry), AI Usage Chart, World Map, Globe; blocks Analytics (23), Data & Admin (16), Pipeline Visualizers (10) | <https://lightswind.com/blocks/analytics> |
| React Bits | `Counter`, `CountUp`, `Stepper`, `AnimatedList`, `SwipeRow` | daftar 3.5 |
| Animata | Graphs & charts (5): `bar-chart`, `donut-chart`, `gauge-chart`, `progress`, `ring-chart` | <https://animata.design/docs/graphs> |
| Hover.dev | Tables (1): Shuffle Sort Table (Pro); Stats (1): Count Up Stats (Pro); Progress (1): Morph Stepped Progress (Pro) | <https://www.hover.dev/components/tables> |

> **Catatan penting untuk proyek ini:** Rumah BRIDA sudah punya pola tabel sendiri
> (`.table`, pagination, loading skeleton, horizontal scroll di `App.css`/`ServiceDesign.css`).
> Komponen tabel dari pustaka luar kemungkinan **bentrok** dengan pola tersebut; prioritaskan
> komponen visualisasi terisolasi (chart/gauge) daripada mengganti tabel.
### 7.9 Efek kursor

| Sumber | Kandidat | URL |
|---|---|---|
| Lightswind | **Cursor (7)**: `canvas-confetti-cursor`, `cursor-wave`, `grain-cursor`, `particle-orbit-effect`, `smokey-cursor`, `smooth-cursor`, `sparkle-cursor` | `https://lightswind.com/components/<slug>` |
| React Bits | `BlobCursor`, `SwarmCursor`, `TargetCursor`, `Crosshair`, `GlowCursor`, `GhostCursor`, `ClickSpark`, `ImageTrail`, `PixelTrail`, `TextCursor`, `CursorGrid` | daftar 3.5 |
| Animata | Container: `cursor-tracker`; Image: `trailing-image` | <https://animata.design/docs/container/cursor-tracker> |
| Hover.dev | Other: Mouse Image Trail (Free), Mouse Move Line Drawing (Free) | <https://www.hover.dev/components/other> |

> **Peringatan aksesibilitas:** efek kursor kustom berisiko melanggar aturan proyek (touch target,
> keterbacaan, `prefers-reduced-motion`). Jangan mengganti kursor kustom tanpa kebutuhan eksplisit.

### 7.10 Kategori tambahan (dari katalog terverifikasi)

Bagian ini menampung kategori yang ada di sumber tetapi tidak termasuk 9 kebutuhan di atas.

| Kebutuhan | Sumber | Kandidat |
|---|---|---|
| Harga / pricing page | Lightswind blocks | Pricing (32), Animated Pricing (4), Billing & Plans (7) |
| Testimoni & logo klien | Lightswind blocks | Testimonials (7), Logo (16), Media Mention Bars (5) |
| FAQ | Lightswind blocks, Hover.dev | FAQ (5) / <https://www.hover.dev/components/faq> (2, keduanya Pro) |
| Form & input | Lightswind, Animata, Hover.dev | Lightswind Form (15) + Input, Input OTP, Calendar, Range Slider; Animata Button/Input; Hover.dev Forms (2, Pro) & Inputs (1, Pro) |
| Autentikasi / login | Lightswind blocks | Authentication (11), Animated Authentication (4) |
| Onboarding | Lightswind blocks | Professional Onboarding (2) |
| Loading & skeleton | Lightswind, Animata | Magic Loader, Ripple Loader, Spectrum Loader, Top Loader; Animata Skeleton (6), PreLoader (2), Progress (2) |
| Modal / overlay | Lightswind, Animata, Hover.dev | Lightswind `dialog`, `drawer`, `sheet`; Animata Overlay (1): `modal`; Hover.dev Modals (2, keduanya Free) |
| Notifikasi / toast | Lightswind, Hover.dev | `toast`, `toaster`, Animated Notification; Hover.dev Notifications (2): Slide In Notifications (Free), Stacked Notifications (Pro) |
| Galeri & image | Lightswind, Animata, React Bits | 3D Image Ring, 3D Hover Gallery, Image Reveal; Animata Image (5); React Bits `CircularGallery`, `DomeGallery`, `FlyingPosters` |
| Bento grid | Lightswind, Animata | blocks Bento Showcase (7); Animata Bento grid (3): `eight`, `gradient`, `three` |
| Timeline / changelog | Lightswind | Scroll Timeline, blocks Timeline (3), Changelogs (10) |
| Countdown | Hover.dev | Countdown (2): Shifting Countdown (Free), Sticky Countdown (Pro) |
| Kalender | Hover.dev, Lightswind | Hover.dev Calendars (1, Pro): Flip Calendar; Lightswind `calendar` |
| Suara / audio feedback | React Bits | 201 komponen `Sound*` (hanya di registry, halaman belum dibuka) |

---

## 8. Prosedur Penggunaan Referensi

Dokumen ini adalah **titik awal pencarian**, bukan sumber kebenaran akhir. Alur wajib:

1. **Terjemahkan kebutuhan menjadi kategori.** Baca deskripsi tugas, lalu cari di Bagian 7.
   Contoh: "hero beranda perlu latar bergerak" -> 7.1.
2. **Kumpulkan kandidat.** Catat 2-3 kandidat dari pustaka berbeda beserta URL-nya. Jangan langsung
   memilih yang paling menarik secara visual.
3. **Buka URL dokumentasi asli.** Verifikasi bahwa halaman ada dan komponennya masih tersedia.
   Untuk Lightswind, salin path import dari tab **How to Import**, **bukan** dari slug registry.
4. **Verifikasi sebelum memutuskan:**
   - **Kode** - baca sumbernya; pastikan bukan sekadar klaim.
   - **Props/API** - cocokkan dengan kebutuhan.
   - **Dependensi** - hitung biaya nyata (Motion/GSAP/Three/Tailwind).
   - **Lisensi** - pastikan boleh dipakai (terutama Hover.dev dan Lightswind Pro).
   - **Kompatibilitas** - React 19, CSS biasa vs Tailwind, token `data-theme` light/dark.
5. **Adaptasi ke sistem desain proyek.** Jaga navy/putih/kuning, radius maksimal 8px, kontras
   >= 4.5, touch target >= 44px, font self-host, dan `prefers-reduced-motion` (AGENTS.md Bagian 9).
6. **Implementasi hanya sesuai instruksi pengguna.** Jangan menambah dependency, jangan mengubah
   `package.json`, jangan menyentuh backend tanpa izin eksplisit. Tailwind CSS v4 dan Lightswind
   adalah pengecualian yang sudah disetujui dan sudah terpasang; dependency baru di luar itu
   (Framer Motion, GSAP, Three.js, dsb.) tetap wajib izin.
7. **Verifikasi hasil** dengan standar proyek: `npm run lint`, `npm run build`, unit/regression test,
   serta audit tampilan (AGENTS.md Bagian 11 dan 19.2 Fase 5).

### Aturan praktis per pustaka

| Jika kebutuhan... | Prioritaskan | Alasan |
|---|---|---|
| Harus tanpa Tailwind | **React Bits varian `-CSS`** | Satu-satunya yang menyediakan CSS murni |
| Harus tanpa dependency baru | **React Bits komponen `dependencies: []`** | Banyak pilihan; Lightswind mayoritas butuh Framer Motion |
| Sudah ada di proyek | **Lightswind** | Plugin, `cn`, alias `@`, class `dark` sudah siap |
| Butuh preset teks banyak | **Animata Text (42)** atau **React Bits Text Animations (33)** | Katalog terbesar |
| Butuh widget dashboard siap pakai | **Animata Widget (30)** | Paling lengkap |
| Hanya butuh referensi visual | **Hover.dev** | Kode Pro tidak dapat diakses |
| Butuh pola halaman utuh | **Lightswind Blocks (567)** | Katalog block terbesar |

---

## 9. Riwayat dan Keterbatasan Eksplorasi

### 9.1 Metode yang dipakai

Seluruh data diambil ulang dan diverifikasi pada sesi ini dari sumber primer:

| Sumber | Cara | Ukuran |
|---|---|---|
| `https://lightswind.com/api/registry` | Unduh + parse JSON lokal | 2.380.962 byte |
| `https://lightswind.com/blocks` | Unduh + parse HTML/JSON-LD | 728.387 byte |
| `https://lightswind.com/components/shine-button` | Baca halaman | 293.893 byte |
| `https://lightswind.com/pricing` | Baca halaman | 193.158 byte |
| `https://www.reactbits.dev/r/registry.json` | Unduh + parse JSON lokal | 533.021 byte |
| `https://www.reactbits.dev/llms.txt` | Unduh + parse | 94.258 byte / 674 baris |
| `https://www.reactbits.dev/get-started/introduction` | Baca halaman | 17.805 byte |
| `https://www.reactbits.dev/get-started/installation` | Baca halaman | 15.573 byte |
| `https://animata.design/sitemap.xml` | Unduh + parse XML | 24.486 byte / 213 URL |
| `https://animata.design/docs/setup` | Baca halaman | 280.174 byte |
| `https://animata.design/r/button/ripple-button.json` | Baca JSON | 4.978 byte |
| `https://animata.design/docs/card/card-stack` | Baca halaman | 815.456 byte |
| `https://animata.design/docs/changelog/2026-09` | Baca halaman | 234.377 byte |
| 30 halaman `https://www.hover.dev/components/<kategori>` | Scrape otomatis | - |
| `https://www.hover.dev/pricing` | Baca halaman | 101.026 byte |

> Catatan teknis: beberapa fetch awal ter-truncate (payload 2,4 MB dan 609 KB). Karena itu semua
> penghitungan dilakukan dengan mengunduh berkas lalu mem-parse-nya secara lokal, bukan dari
> tampilan terpotong.

### 9.2 Halaman yang diperiksa mendalam

| Pustaka | Diperiksa mendalam |
|---|---|
| Lightswind | Registry lengkap (218 item, termasuk kode sumber); katalog blocks lengkap; **1** halaman komponen (`shine-button`); halaman pricing |
| React Bits | `registry.json` lengkap (1.274 entri); `llms.txt` lengkap (217 komponen); introduction; installation |
| Animata | `sitemap.xml` lengkap; `/docs/setup`; changelog `2026-09`; **2** halaman komponen (`ripple-button`, `card-stack`); **1** item registry JSON |
| Hover.dev | **30** halaman kategori; halaman pricing |

### 9.3 Yang hanya dipetakan (tidak diperiksa mendalam)

- **Lightswind:** 217 dari 218 halaman komponen; seluruh halaman block individual; halaman
  `/components/installation` (gagal render).
- **React Bits:** 418 dari 419 item JSON komponen; seluruh demo; halaman kategori resmi di situs;
  seluruh 201 komponen `Sound*`.
- **Animata:** 152 dari 154 halaman komponen; 12 changelog lain; 2 halaman `guides`.
- **Hover.dev:** seluruh kode komponen (57 Free pun tidak dibaca); templates; `/faq`;
  `/css-color-palette-generator`.

### 9.4 Kode/demo yang tidak dapat diakses

| Kasus | Alasan |
|---|---|
| Lightswind Pro (92 item) | Berbayar |
| Lightswind `/components/installation` | Konten tidak ter-render saat diambil |
| Lightswind harga Pro | Harga dirender dinamis; tidak terbaca |
| React Bits Pro (230 komponen, 300 blocks, 300 app UI, 15 templates, 20 agent kit) | Berbayar, domain `pro.reactbits.dev` |
| Hover.dev Pro (84 dari 141) | Berbayar |
| Hover.dev kode Free | Kode dimuat lewat interaksi; hanya nama file terlihat di markup |
| Demo interaktif keempat pustaka | Tidak ada browser automation pada sesi ini |
### 9.5 Informasi yang masih membutuhkan verifikasi

Daftar terbuka - **jangan** dianggap selesai:

1. **Harga Lightswind Pro** - halaman `/pricing` tidak menampilkan angka yang terbaca.
2. **Selisih 559+ vs 340+ vs 567** pada katalog blocks Lightswind.
3. **Selisih hitungan sidebar vs registry** Lightswind (3D 30 vs 28, Components 50 vs 55,
   Background 39 vs 38, Cursor 6 vs 7).
4. **Pemetaan slug ke path import** Lightswind - status URL 218/218 teruji, tetapi **path import**
   hanya terverifikasi untuk 1 komponen (`shine-button`). 8 slug 404 perlu dicari path import-nya.
5. **Selisih 436 nama komponen vs 419 `title` unik** di React Bits.
6. **Relasi dua angka harga** di Hover.dev (`$49` vs `$149`).
7. **Lisensi Animata** - belum ada pernyataan lisensi resmi yang diverifikasi.
8. **Props/API** untuk 416 dari 419 komponen React Bits, 217 dari 218 Lightswind, 152 dari 154
   Animata, dan seluruh 141 Hover.dev.
9. **Penanganan `prefers-reduced-motion`** hanya terverifikasi pada 1 komponen Animata.
10. **201 komponen `Sound*`** React Bits - halaman dan API belum dibuka sama sekali.

### 9.6 Hal yang sengaja TIDAK diklaim

- Tidak ada klaim bahwa seluruh komponen telah diuji atau dijalankan.
- Tidak ada klaim kompatibilitas React 19 yang diuji di proyek ini untuk pustaka mana pun.
- Tidak ada klaim lisensi untuk Animata.
- Tidak ada URL komponen yang ditebak. Pola `https://lightswind.com/components/<slug>` untuk
  Lightswind **teruji pada seluruh 218 slug** (210 valid, 8 tidak).
- Tidak ada tanggal eksplorasi yang dikarang.

---

## 10. Sumber Resmi

### 10.1 Alamat utama

| Pustaka | URL |
|---|---|
| Lightswind | <https://lightswind.com/> |
| React Bits | <https://www.reactbits.dev/> |
| Animata | <https://animata.design/> |
| Hover.dev | <https://www.hover.dev/> |

### 10.2 Lightswind

| Halaman | URL |
|---|---|
| Registry JSON (semua item + kode) | <https://lightswind.com/api/registry> |
| Katalog komponen | <https://lightswind.com/components> |
| Katalog blocks | <https://lightswind.com/blocks> |
| Pengantar | <https://lightswind.com/components/introduction> |
| Instalasi | <https://lightswind.com/components/installation> |
| MCP server | <https://lightswind.com/components/mcp-server> |
| Contoh komponen | <https://lightswind.com/components/shine-button> |
| Harga | <https://lightswind.com/pricing> |
| Template | <https://lightswind.com/templates> |
| Playground | <https://lightswind.com/playground> |

### 10.3 React Bits

| Halaman | URL |
|---|---|
| Peta pustaka untuk agent | <https://www.reactbits.dev/llms.txt> |
| Registry JSON | <https://www.reactbits.dev/r/registry.json> |
| Introduction | <https://www.reactbits.dev/get-started/introduction> |
| Installation | <https://www.reactbits.dev/get-started/installation> |
| MCP setup | <https://www.reactbits.dev/get-started/mcp> |
| Katalog Pro | <https://www.reactbits.dev/pro> |
| Kategori Text Animations | <https://www.reactbits.dev/text-animations> |

### 10.4 Animata

| Halaman | URL |
|---|---|
| Sitemap | <https://animata.design/sitemap.xml> |
| Katalog komponen | <https://animata.design/components> |
| Dokumentasi | <https://animata.design/docs> |
| Setup | <https://animata.design/docs/setup> |
| Changelog | <https://animata.design/docs/changelog> |
| Contributing | <https://animata.design/docs/contributing> |
| Guides | <https://animata.design/docs/guides/animated-react-text-effects> |
| Contoh registry item | <https://animata.design/r/button/ripple-button.json> |

### 10.5 Hover.dev

| Halaman | URL |
|---|---|
| Katalog komponen | <https://www.hover.dev/components> |
| Template | <https://www.hover.dev/templates> |
| Harga | <https://www.hover.dev/pricing> |
| FAQ | <https://www.hover.dev/faq> |
| Color generator | <https://www.hover.dev/css-color-palette-generator> |

#### 30 halaman kategori Hover.dev

Accordions <https://www.hover.dev/components/accordions> |
Boards <https://www.hover.dev/components/boards> |
Buttons <https://www.hover.dev/components/buttons> |
Calendars <https://www.hover.dev/components/calendars> |
Cards <https://www.hover.dev/components/cards> |
Carousels <https://www.hover.dev/components/carousels> |
Countdown <https://www.hover.dev/components/countdown> |
Dropdown Menu <https://www.hover.dev/components/dropdown-menu> |
FAQ <https://www.hover.dev/components/faq> |
Features <https://www.hover.dev/components/features> |
Forms <https://www.hover.dev/components/forms> |
Grids <https://www.hover.dev/components/grids> |
Heros <https://www.hover.dev/components/heros> |
Inputs <https://www.hover.dev/components/inputs> |
Links <https://www.hover.dev/components/links> |
Loaders <https://www.hover.dev/components/loaders> |
Modals <https://www.hover.dev/components/modals> |
Navigation <https://www.hover.dev/components/navigation> |
Notifications <https://www.hover.dev/components/notifications> |
Other <https://www.hover.dev/components/other> |
Pricing <https://www.hover.dev/components/pricing> |
Progress <https://www.hover.dev/components/progress> |
Sign In <https://www.hover.dev/components/sign-in> |
Stats <https://www.hover.dev/components/stats> |
Tables <https://www.hover.dev/components/tables> |
Tabs <https://www.hover.dev/components/tabs> |
Testimonials <https://www.hover.dev/components/testimonials> |
Text <https://www.hover.dev/components/text> |
3D <https://www.hover.dev/components/three-d> |
Toggles <https://www.hover.dev/components/toggles>
