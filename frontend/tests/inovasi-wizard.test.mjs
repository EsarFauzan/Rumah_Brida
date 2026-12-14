import test from 'node:test'
import assert from 'node:assert/strict'
import { readFileSync } from 'node:fs'

const source = (path) => readFileSync(new URL(path, import.meta.url), 'utf8')
const page = source('../src/pages/InovasiInputPage.jsx')
const css = source('../src/App.css')
const serviceCss = source('../src/ServiceDesign.css')

test('halaman Input Inovasi memakai wizard empat tahap', () => {
  assert.match(page, /aria-label="Tahapan pengisian"/)
  assert.match(page, /stepIndex === 0 &&/)
  assert.match(page, /stepIndex === 1 &&/)
  assert.match(page, /stepIndex === 2 &&/)
  assert.match(page, /stepIndex === 3 &&/)
  assert.match(page, /aria-current=\{isActive \? 'step' : undefined\}/)
})

test('wizard memetakan Timeline ke tahap 3 dan Berkas Pendukung ke tahap 4', () => {
  const timelineBlock = page.match(/\{stepIndex === 2 && \([\s\S]*?className="inovasi-grid2 wiz-timeline is-wide-last"[\s\S]*?\n\s*\)\}/)?.[0]
  const filesBlock = page.match(/\{stepIndex === 3 && \([\s\S]*?className="inovasi-grid2"[\s\S]*?\n\s*\)\}/)?.[0]

  assert.ok(timelineBlock)
  assert.ok(filesBlock)
  assert.match(timelineBlock, /name="trial_date"/)
  assert.match(timelineBlock, /name="implementation_date"/)
  assert.match(timelineBlock, /name="ratification_date"/)
  assert.doesNotMatch(timelineBlock, /name="profile_pdf"|name="report_pdf"/)
  assert.match(filesBlock, /name="profile_pdf"/)
  assert.match(filesBlock, /name="report_pdf"/)
})

test('Timeline memakai grid dan gaya field yang sama dengan Informasi Utama', () => {
  const gridContainers = page.match(/className="inovasi-grid2[^"]*"/g) ?? []
  assert.equal(gridContainers.length, 4)
  assert.match(page, /{stepIndex === 0 && \([\s\S]*?className="inovasi-grid2"[\s\S]*?\n\s*\)\}/)
  assert.match(page, /{stepIndex === 2 && \([\s\S]*?className="inovasi-grid2 wiz-timeline is-wide-last"[\s\S]*?\n\s*\)\}/)
  assert.doesNotMatch(page, /inovio-timeline-fields/)
  assert.doesNotMatch(css, /inovio-timeline-fields/)
  assert.match(css, /\.wiz-timeline \.inovasi-field input\[type="date"\] \{\s*padding-left: 38px;/)
})

test('field ketiga di tahap Bentuk Inovasi dan Timeline mengisi baris penuh', () => {
  assert.match(page, /{stepIndex === 1 && \([\s\S]*?className="inovasi-grid2 is-wide-last"/)
  assert.match(page, /className="inovasi-grid2 wiz-timeline is-wide-last"/)
  assert.match(serviceCss, /\.inovasi-grid2\.is-wide-last > :last-child \{ grid-column: 1 \/ -1; \}/)
  assert.match(serviceCss, /\.inovasi-wizard \.wiz-panel \{ min-height: 0; \}/)
})

test('wizard tidak lagi memakai sidebar langkah dan panel progress lama', () => {
  assert.doesNotMatch(page, /inovasi-steps|inovasi-layout|inovasi-progress-panel|FormProgress|IntersectionObserver/)
})

test('wizard memvalidasi tahap aktif sebelum lanjut dan melompat ke tahap berisi kesalahan', () => {
  assert.match(page, /advanceStep/)
  assert.match(page, /jumpToErrorStep/)
  assert.match(page, /focusFirstError/)
})

test('wizard menjaga data dan memungkinkan kembali ke tahap sebelumnya', () => {
  assert.match(page, /Kembali/)
  assert.match(page, /goToStep\(stepIndex - 1\)/)
  assert.match(page, /prefers-reduced-motion: reduce/)
  assert.match(css, /@keyframes wiz-panel-in/)
  assert.match(css, /@media \(prefers-reduced-motion: reduce\)[\s\S]*?\.wiz-panel \{ animation: none; \}/)
})

test('wizard tetap mengirim payload dan review yang sama', () => {
  assert.match(page, /SubmissionReview title="Ringkasan Inovasi"/)
  assert.match(page, /payload\.append\('_method', 'PUT'\)/)
  assert.match(page, /validateInnovation\(form\)/)
})

test('header halaman wizard memakai padding padat dan lebar setinggi kolom wizard', () => {
  assert.match(
    css,
    /\.inovasi-wizard-page \.service-page-header \{\s*padding: 12px 20px 16px;\s*\}/
  )
  assert.match(
    css,
    /\.inovasi-wizard-page \.service-page-header \.service-page-header-inner,\s*\n?\.inovasi-wizard-page \.service-page-header\.is-narrow \.service-page-header-inner \{ max-width: 720px; \}/
  )
  assert.doesNotMatch(css, /\.inovasi-wizard-page \.service-page-header-inner \{ max-width: 760px; \}/)
})

test('header wizard flat: tanpa ornament, ikon tile, chips, atau accent', () => {
  const headerComponent = source('../src/components/ServicePageHeader.jsx')
  const designCss = source('../src/ServiceDesign.css')

  assert.doesNotMatch(headerComponent, /ornament|service-page-icon|service-page-chips|accent/)
  assert.doesNotMatch(page, /accent=|service-page-chips|service-page-meta|description=/)
  assert.doesNotMatch(designCss, /service-page-header-ornament|service-page-icon|service-page-chips/)
  assert.match(headerComponent, /service-page-kicker/)
  assert.match(designCss, /\.service-page-kicker \{/)
})

test('header wizard menyertakan motif tenun Sulawesi Tengah berlapis dengan animasi', () => {
  assert.match(css, /\.inovasi-wizard-page \.service-page-header::after \{/)
  assert.match(css, /repeating-linear-gradient\(45deg/)
  assert.match(css, /repeating-linear-gradient\(180deg/)
  assert.match(css, /repeating-linear-gradient\(135deg/)
  assert.match(css, /mask-image: linear-gradient\(to left/)
  assert.match(css, /\[data-theme='dark'\] \.inovasi-wizard-page \.service-page-header::after \{/)

  // Animasi: drift motif + aliran garis emas, keduanya dihormati reduced-motion
  assert.match(css, /@keyframes wiz-weave-drift/)
  assert.match(css, /@keyframes wiz-thread-flow/)
  assert.match(css, /animation: wiz-weave-drift 26s linear infinite/)
  assert.match(css, /animation: wiz-thread-flow 7s ease-in-out infinite/)
  const reduceBlock = css.match(/@media \(prefers-reduced-motion: reduce\) \{[\s\S]*?\.inovasi-wizard-page \.service-page-header::after,\s*\n\s*\.inovasi-wizard-page \.service-page-header::before \{ animation: none; \}/)
  assert.ok(reduceBlock, 'reduced-motion harus mematikan animasi motif dan garis emas')

  // Mobile: motif tetap ada sebagai identitas, tapi statis dan lebih ringkas
  assert.doesNotMatch(css, /@media \(max-width: 760px\) \{[^@]*?\.inovasi-wizard-page \.service-page-header::after \{ display: none;/)
})
