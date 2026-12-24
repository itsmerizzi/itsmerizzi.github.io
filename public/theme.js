// Loaded synchronously in <head> so the right theme is set before the first paint.
;(function () {
  var root = document.documentElement
  var system = matchMedia('(prefers-color-scheme: dark)')
  function apply() {
    var saved = null
    try {
      saved = localStorage.getItem('theme')
    } catch (e) {
      // Storage blocked: follow the system.
    }
    root.classList.toggle('dark', saved ? saved === 'dark' : system.matches)
  }
  apply()
  system.addEventListener('change', apply)
})()
