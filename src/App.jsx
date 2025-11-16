// src/App.jsx

import React, { Suspense, lazy } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import InteractiveCV from './pages/InteractiveCV.jsx'
import CookieConsent from './components/CookieConsent.jsx'
const DetailPage = lazy(() => import('./pages/DetailPage.jsx'))

export default function App() {
  return (
    <Suspense fallback={<div style={{padding:'2rem',textAlign:'center'}}>Caricamento…</div>}>
      <Routes>
        <Route path="/" element={<InteractiveCV />} />

        {/* Pagine di dettaglio */}
        <Route path="/experience/:slug" element={<DetailPage type="experience" />} />
        <Route path="/education/:slug" element={<DetailPage type="education" />} />
        <Route path="/certifications/:slug" element={<DetailPage type="certifications" />} />

        {/* fallback */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
      <CookieConsent />
    </Suspense>
  )
}
