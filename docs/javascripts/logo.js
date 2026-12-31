// The logo tie moves when pressed, the same as in the JobBox app and websites: three quick presses always play it;
// a normal click plays it only when it has rested for 10 minutes in this tab.
;(() => {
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
    const logo = event.target.closest?.('.md-logo')?.querySelector('.tie-mark')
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
    const logo = event.target.closest?.('.tie-mark')
    if (logo) delete logo.dataset.playing
  })
})()
