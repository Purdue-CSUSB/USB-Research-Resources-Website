import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

// Self-hosted rather than pulled from Google Fonts: vercel.json sets font-src 'self' data:,
// so a CDN request would be blocked outright. These packages ship woff2 files that Vite
// fingerprints into dist/assets/, which keeps them same-origin. Only the weights actually
// used are imported.
//   Fraunces      - display and headings
//   Inter         - body copy and UI
//   IBM Plex Mono - labels, numbers, metadata
import '@fontsource/fraunces/500.css'
import '@fontsource/fraunces/600.css'
import '@fontsource/fraunces/700.css'
import '@fontsource/fraunces/500-italic.css'
import '@fontsource/inter/400.css'
import '@fontsource/inter/500.css'
import '@fontsource/inter/600.css'
import '@fontsource/inter/700.css'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'

import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
