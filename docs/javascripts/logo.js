// The logo tie moves when pressed, the same as in the JobBox app and websites: three quick presses always play it;
// a normal click plays it only when it has rested for 10 minutes in this tab.
;(() => {
  // The Christmas cap on the logo: 1 December to 5 January, by the visitor's date. Same dates as the app and websites.
  const today = new Date()
  if (today.getMonth() === 11 || (today.getMonth() === 0 && today.getDate() <= 5)) document.documentElement.dataset.xmas = ''

  const MAX_GAP_MS = 500
  const REST_MS = 10 * 60 * 1000
  const LAST_PLAYED_KEY = 'jobbox-tie-last-played'
  let presses = 0
  let lastPress = -Infinity

  function hasRested() {
    try {
      return Date.now() - Number(sessionStorage.getItem(LAST_PLAYED_KEY)) >= REST_MS
    } catch {
      return false
    }
  }

  window.addEventListener('click', (event) => {
    const logo = event.target.closest?.('.md-logo')?.querySelector('.jobbox-logo')
    if (!logo) return
    presses = event.timeStamp - lastPress <= MAX_GAP_MS ? presses + 1 : 1
    lastPress = event.timeStamp
    if (presses >= 3) presses = 0
    else if (!hasRested()) return
    if ('playing' in logo.dataset || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    logo.dataset.playing = ''
    try {
      sessionStorage.setItem(LAST_PLAYED_KEY, String(Date.now()))
    } catch {
      // No storage: only the three quick presses play it.
    }
  }, true)

  document.addEventListener('animationend', (event) => {
    const logo = event.target.closest?.('.jobbox-logo')
    if (logo) delete logo.dataset.playing
  })
})()
