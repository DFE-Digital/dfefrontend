/** @param {HTMLElement} root */
export function initCopyButton(root) {
  const button = root.matches('button') ? root : root.querySelector('button')
  const targetSel = root.dataset.copyTarget
  if (!button || !targetSel) return

  const live = root.querySelector('[data-dfe-copy-live]')

  button.addEventListener('click', async () => {
    const el = document.querySelector(targetSel)
    const text = el ? el.textContent.trim() : ''
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(text)
      } else {
        throw new Error('clipboard unavailable')
      }
      const copied = button.dataset.copiedLabel || 'Copied'
      const original = button.textContent
      button.textContent = copied
      if (live) live.textContent = copied
      button.dispatchEvent(new CustomEvent('dfe:copy:copied', { bubbles: true }))
      setTimeout(() => {
        button.textContent = original
        if (live) live.textContent = ''
      }, 2500)
    } catch {
      button.dispatchEvent(new CustomEvent('dfe:copy:failed', { bubbles: true }))
    }
  })
}
