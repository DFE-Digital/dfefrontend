/** @param {HTMLElement} root */
export function initModal(root) {
  const dialog = root.tagName === 'DIALOG' ? root : root.querySelector('dialog')
  if (!dialog || !(dialog instanceof HTMLDialogElement)) return

  if (!dialog.hasAttribute('tabindex')) {
    dialog.setAttribute('tabindex', '-1')
  }

  const openers = document.querySelectorAll(`[aria-controls="${dialog.id}"]`)
  let lastFocus = null

  /** @type {((e: KeyboardEvent) => void) | null} */
  let tabTrapHandler = null

  function trapFocus() {
    if (tabTrapHandler) {
      dialog.removeEventListener('keydown', tabTrapHandler)
      tabTrapHandler = null
    }

    const selector =
      'a[href], button:not([disabled]), textarea, input, select, [tabindex]:not([tabindex="-1"])'

    const focusables = Array.from(dialog.querySelectorAll(selector)).filter(
      (el) => el instanceof HTMLElement
    )

    if (!focusables.length) return

    const first = focusables[0]
    const last = focusables[focusables.length - 1]

    tabTrapHandler = (e) => {
      if (e.key !== 'Tab') return
      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault()
          last.focus()
        }
      } else if (document.activeElement === last) {
        e.preventDefault()
        first.focus()
      }
    }
    dialog.addEventListener('keydown', tabTrapHandler)
  }

  const open = () => {
    lastFocus = document.activeElement
    if (typeof dialog.showModal === 'function') {
      dialog.showModal()
    }
    dialog.dispatchEvent(new CustomEvent('dfe:modal:opened', { bubbles: true, detail: { id: dialog.id } }))
    trapFocus()
    if (typeof dialog.focus === 'function') {
      dialog.focus({ preventScroll: true })
    }
  }

  const close = () => {
    if (tabTrapHandler) {
      dialog.removeEventListener('keydown', tabTrapHandler)
      tabTrapHandler = null
    }
    if (dialog.open) dialog.close()
    dialog.dispatchEvent(new CustomEvent('dfe:modal:closed', { bubbles: true, detail: { id: dialog.id } }))
  }

  openers.forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.preventDefault()
      open()
    })
  })

  dialog.querySelectorAll('[data-dfe-modal-close]').forEach((el) => {
    el.addEventListener('click', () => close())
  })

  dialog.addEventListener('cancel', (e) => {
    e.preventDefault()
    close()
  })

  dialog.addEventListener('close', () => {
    if (tabTrapHandler) {
      dialog.removeEventListener('keydown', tabTrapHandler)
      tabTrapHandler = null
    }
    if (lastFocus && typeof lastFocus.focus === 'function') lastFocus.focus()
  })
}
