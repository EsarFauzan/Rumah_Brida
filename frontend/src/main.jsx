import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/plus-jakarta-sans/wght.css'
import '@fontsource-variable/inter/wght.css'
import './index.css'
import App from './App.jsx'
// Tailwind diimpor terakhir: utility harus menang atas CSS legacy (App.css /
// ServiceDesign.css) saat specificity seri. Jangan pindahkan ke atas.
import './tailwind.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
