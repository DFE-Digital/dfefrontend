/** @param {HTMLElement} root */
export function initBackToTop(root) {
  if (root.dataset.dfeBackToTopInit === 'true') return
  root.dataset.dfeBackToTopInit = 'true'

  const fixed = root.classList.contains('dfe-f-back-to-top--fixed')
  if (!fixed) return

  root.hidden = true
  const mq = window.matchMedia('(prefers-reduced-motion: reduce)')

  const onScroll = () => {
    if (mq.matches) {
      root.hidden = false
      return
    }
    root.hidden = window.scrollY < 240
  }

  window.addEventListener('scroll', onScroll, { passive: true })
  onScroll()
}
