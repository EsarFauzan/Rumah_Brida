import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const page = source('../src/pages/ResearchProposalPage.jsx')
const css = source('../src/App.css')

test('halaman Proposal Riset memakai wizard empat tahap', () => {
  assert.match(page, /aria-label="Tahapan pengisian"/)
  assert.match(page, /stepIndex === 0 &&/)
  assert.match(page, /stepIndex === 1 &&/)
  assert.match(page, /stepIndex === 2 &&/)
  assert.match(page, /stepIndex === 3 &&/)
  assert.match(page, /aria-current=\{isActive \? 'step' : undefined\}/)
})

test('wizard Proposal Riset tidak lagi memakai sidebar dan panel progress lama', () => {
  assert.doesNotMatch(page, /FormProgress|IntersectionObserver|riset-sidebar|riset-steps/)
})

test('wizard Proposal Riset memakai grid kontrol yang sama dengan Input Inovasi', () => {
  const gridContainers = page.match(/className="inovasi-grid2"/g) ?? []
  assert.equal(gridContainers.length, 2)
  assert.match(page, /{stepIndex === 0 && \([\s\S]*?className="inovasi-grid2"[\s\S]*?\n\s*\)\}/)
  assert.match(page, /{stepIndex === 1 && \([\s\S]*?className="inovasi-grid2"[\s\S]*?\n\s*\)\}/)
  assert.match(page, /className="inovasi-chevron"/)
  assert.doesNotMatch(page, /inovasi-select-chevron/)
})

test('tahap Isi Proposal memakai kelas partitur bersama dan textarea bergrid sama', () => {
  assert.match(page, /className="wiz-chapters"/)
  assert.match(page, /className="wiz-chapter-head"/)
  assert.match(page, /const chapters = \[/)
  assert.match(page, /name: 'chapter_one'/)
  assert.match(page, /name: 'chapter_two'/)
  assert.match(page, /name: 'chapter_three'/)
  assert.match(page, /chapters\.map\(\(chapter\)/)
  assert.match(css, /\.wiz-chapters \{ display: flex; flex-direction: column;/)
  assert.match(css, /\.wiz-chapter-head \{ display: flex;/)
  assert.match(css, /\.inovasi-field textarea \{/)
})

test('tahap Berkas memakai label berkas bersama dan field unggah PDF', () => {
  assert.match(page, /className="wiz-file"[\s\S]*?className="wiz-file-label"/)
  assert.match(page, /inputId="proposal-pdf"/)
  assert.match(page, /maxMb=\{5\}/)
})

test('wizard Proposal Riset memvalidasi tahap aktif sebelum lanjut', () => {
  assert.match(page, /const advanceStep = \(\) => \{/)
  assert.match(page, /validateResearch\(form, Boolean\(existingPdfName\)\)/)
  assert.match(page, /focusFirstError/)
  assert.match(page, /goToStep\(stepIndex - 1\)/)
})

test('wizard Proposal Riset tetap mengirim payload draft dan submit yang sama', () => {
  assert.match(page, /payload\.append\('action', action\)/)
  assert.match(page, /payload\.append\('_method', 'PUT'\)/)
  assert.match(page, /SubmissionReview title="Ringkasan Proposal"/)
})

test('tombol Simpan Draft berada di baris wizard aktif dan dihilangkan di tahap akhir', () => {
  assert.match(page, /submitProposal\('draft'\)/)
  assert.match(page, /className="secondary-form-button wiz-draft"/)
  assert.doesNotMatch(page, /wiz-draft-bar|wiz-draft-hint/)
})

test('wizard Proposal Riset menghormati prefers-reduced-motion', () => {
  assert.match(page, /prefers-reduced-motion/)
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.wiz-panel \{ animation: none; \}/)
})
test('12Y: latar tenun Sulteng terpadu pada Proposal Riset dan Input Inovasi', () => {
  // Import dan CSS var gambar tersuntik dari JSX, bukan URL hardcoded.
  assert.match(page, /import tenunSultengLight from '\.\.\/assets\/image\/tenun-sulteng-light\.jpg'/)
  assert.match(page, /import tenunSultengDark from '\.\.\/assets\/image\/tenun-sulteng-dark\.jpg'/)
  assert.match(page, /'--tenun-light': `url\(\$\{tenunSultengLight\}\)`/)
  assert.match(page, /'--tenun-dark': `url\(\$\{tenunSultengDark\}\)`/)
  assert.match(page, /research-page inovasi-wizard-page tenun-bg/)

  const inovasi = source('../src/pages/InovasiInputPage.jsx')
  assert.match(inovasi, /import tenunSultengLight from '\.\.\/assets\/image\/tenun-sulteng-light\.jpg'/)
  assert.match(inovasi, /import tenunSultengDark from '\.\.\/assets\/image\/tenun-sulteng-dark\.jpg'/)
  assert.match(inovasi, /'--tenun-light': `url\(\$\{tenunSultengLight\}\)`/)
  assert.match(inovasi, /'--tenun-dark': `url\(\$\{tenunSultengDark\}\)`/)
  assert.match(inovasi, /inovasi-page research-page inovasi-wizard-page tenun-bg/)

  // CSS: varian light/dark via data-theme, attachment fixed, scroll di mobile.
  assert.match(css, /\.research-page\.tenun-bg \{[\s\S]*?background-image: var\(--tenun-light\);/)
  assert.match(css, /\[data-theme='dark'\] \.research-page\.tenun-bg \{[\s\S]*?background-image: var\(--tenun-dark\);/)
  assert.match(css, /\.research-page\.tenun-bg \{[\s\S]*?background-attachment: fixed;/)
  assert.match(css, /\.research-page\.tenun-bg \{[\s\S]*?padding-top: 18px;/)
  assert.match(css, /\.research-page\.tenun-bg::before \{[\s\S]*?pointer-events: none;/)
  assert.match(css, /@media \(max-width: 760px\) \{[\s\S]*?\.research-page\.tenun-bg \{ background-attachment: scroll; padding-top: 14px; \}/)

  // Satu wadah glass: judul (.wiz-head) punya band sendiri, kartu menyatu.
  assert.doesNotMatch(page, /ServicePageHeader/)
  assert.match(css, /\.research-page\.tenun-bg \.wiz-card \{[\s\S]*?backdrop-filter: blur\(18px\) saturate\(1\.4\);/)
  assert.match(css, /\.research-page\.tenun-bg \.wiz-head \{[\s\S]*?backdrop-filter: blur\(14px\) saturate\(1\.3\);/)
  assert.match(css, /\.research-page\.tenun-bg \.wiz-card \{[\s\S]*?box-shadow: 0 18px 40px rgba\(16, 42, 78, \.14\), inset 0 1px 0 rgba\(255, 255, 255, \.5\);/)
})

test('12Z: halaman Hasil Riset memakai latar tenun + satu kartu glass seperti Info Inovasi', () => {
  const hasil = source('../src/pages/ResearchResultsPage.jsx')
  const inovasi = source('../src/pages/InovasiInfoPage.jsx')

  assert.match(hasil, /research-results-page research-results-page-modern tenun-page/)
  assert.match(hasil, /className="wiz-head tenun-list-head"/)
  assert.match(hasil, /import tenunSultengLight from '\.\.\/assets\/image\/tenun-sulteng-light\.jpg'/)
  assert.doesNotMatch(hasil, /ServicePageHeader/)

  assert.match(inovasi, /if-page tenun-page/)
  assert.match(inovasi, /className="wiz-head tenun-list-head"/)
  assert.doesNotMatch(inovasi, /ServicePageHeader/)

  assert.match(css, /\.research-results-page-modern\.tenun-page,\s*\.if-page\.tenun-page \{[\s\S]*?background-image: var\(--tenun-light\);/)
  assert.match(css, /\.research-results-page-modern\.tenun-page \.research-results-container,\s*\.if-page\.tenun-page \.if-container \{[\s\S]*?backdrop-filter: blur\(18px\) saturate\(1\.4\);/)
  assert.match(css, /\.research-results-page-modern\.tenun-page \.research-results-table tbody tr,\s*\.if-page\.tenun-page \.if-table tbody tr \{ background: transparent; \}/)
  assert.match(css, /@supports not \(\(backdrop-filter: blur\(1px\)\) or \(-webkit-backdrop-filter: blur\(1px\)\)\) \{\s*\.research-results-page-modern\.tenun-page \.research-results-container,\s*\.if-page\.tenun-page \.if-container \{ background: var\(--surface\); \}/)
})

test('12AA: halaman Info Publik memakai kelas tenun-page, bukan hero + kartu terpisah', () => {
  const inovasiDocs = source('../src/pages/PublicInformationPage.jsx')
  const hasilRiset = source('../src/pages/PublicResearchResultsPage.jsx')

  // Selektor dua kelas (.public-info-page.tenun-page) menang atas rule halaman lama.
  assert.match(inovasiDocs, /className="public-info-page tenun-page"/)
  assert.match(hasilRiset, /className="public-info-page tenun-page"/)
  assert.doesNotMatch(inovasiDocs, /public-info-hero|public-info-total/)
  assert.doesNotMatch(hasilRiset, /public-info-hero|public-info-total/)
})

test('12AA: band head tenun-list-head + aset tenun disuntik sebagai CSS var', () => {
  const docs = [
    source('../src/pages/PublicInformationPage.jsx'),
    source('../src/pages/PublicResearchResultsPage.jsx'),
  ]

  for (const doc of docs) {
    assert.match(doc, /import tenunSultengLight from '\.\.\/assets\/image\/tenun-sulteng-light\.jpg'/)
    assert.match(doc, /import tenunSultengDark from '\.\.\/assets\/image\/tenun-sulteng-dark\.jpg'/)
    assert.match(doc, /'--tenun-light': `url\(\$\{tenunSultengLight\}\)`/)
    assert.match(doc, /'--tenun-dark': `url\(\$\{tenunSultengDark\}\)`/)
    assert.match(doc, /className="wiz-head tenun-list-head"/)
    assert.match(doc, /className="wiz-breadcrumb"/)
    assert.match(doc, /className="wiz-kicker"/)
    assert.doesNotMatch(doc, /ServicePageHeader/)
  }
})

test('12AA: CSS latar tenun light/dark, attachment fixed dan scroll di mobile', () => {
  assert.match(css, /\.public-info-page\.tenun-page \{[\s\S]*?padding-top: 18px;/)
  assert.match(css, /\.public-info-page\.tenun-page \{[\s\S]*?background-image: var\(--tenun-light\);[\s\S]*?background-attachment: fixed;/)
  assert.match(css, /\[data-theme='dark'\] \.public-info-page\.tenun-page \{[\s\S]*?background-image: var\(--tenun-dark\);/)
  assert.match(css, /\.public-info-page\.tenun-page::before \{[\s\S]*?pointer-events: none;/)
  assert.match(css, /@media \(max-width: 760px\) \{[\s\S]*?\.public-info-page\.tenun-page \{ background-attachment: scroll; padding-top: 14px; \}/)
})

test('12AA: satu kartu glass selebar band head, baris tabel transparan', () => {
  assert.match(css, /\.public-info-page\.tenun-page \.public-info-container \{[\s\S]*?max-width: 1100px;[\s\S]*?margin: 0 auto 80px;[\s\S]*?padding: 24px 32px 32px;/)
  assert.match(css, /\.public-info-page\.tenun-page \.public-info-container \{[\s\S]*?backdrop-filter: blur\(18px\) saturate\(1\.4\);/)
  assert.match(css, /\.public-info-page\.tenun-page \.public-info-container \{[\s\S]*?box-shadow: 0 18px 40px rgba\(16, 42, 78, \.14\)/)
  assert.match(css, /\.public-info-page\.tenun-page \.public-info-table tbody tr \{ background: transparent; \}/)
  assert.match(css, /\.public-info-page\.tenun-page > \* \{ position: relative; z-index: 1; \}/)
})

test('12AA: fallback kartu solid tanpa backdrop-filter dan saat transparansi dikurangi', () => {
  assert.match(css, /@supports not \(\(backdrop-filter: blur\(1px\)\) or \(-webkit-backdrop-filter: blur\(1px\)\)\) \{\s*\.public-info-page\.tenun-page \.public-info-container,\s*\.public-info-page\.tenun-page \.public-info-search,/)
  assert.match(css, /@media \(prefers-reduced-transparency: reduce\) \{\s*\.public-info-page\.tenun-page \.public-info-container,\s*\.public-info-page\.tenun-page \.public-info-search,/)
})
