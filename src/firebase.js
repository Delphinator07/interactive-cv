/*
  This project includes the Firebase SDK via the Hosting-provided scripts
  in `public/index.html` (the `/__/firebase/...` scripts). To avoid bundling
  the `firebase` npm package in the client bundle we access the global
  `firebase` object when available and initialize analytics only after
  explicit user consent.
*/

function initAnalytics() {
  try {
    if (typeof window === 'undefined') return null
    // prefer compat API if available
    if (window.firebase && typeof window.firebase.analytics === 'function') {
      return window.firebase.analytics()
    }
    // newer modular SDK when loaded onto window (rare) exposes getAnalytics
    if (window.getAnalytics && typeof window.getAnalytics === 'function') {
      try { return window.getAnalytics(window.firebase?.app()) } catch {}
    }
  } catch (e) {
    // ignore
  }
  return null
}

function getApp() {
  if (typeof window === 'undefined') return null
  return window.firebase || null
}

export { getApp as app, initAnalytics };
