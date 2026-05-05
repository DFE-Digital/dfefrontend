/** @param {HTMLElement} toggleRoot */
function queryParts(toggleRoot) {
  const btn = toggleRoot.querySelector('.dfe-f-toggle__button')
  const panel = toggleRoot.querySelector('.dfe-f-toggle__content')
  return { btn, panel }
}

/** @param {HTMLElement} toggleRoot */
export function setToggleExpanded(toggleRoot, expanded) {
  const { btn, panel } = queryParts(toggleRoot)
  if (!(btn instanceof Element) || btn.tagName !== 'BUTTON' || !panel) return
  btn.setAttribute('aria-expanded', expanded ? 'true' : 'false')
  panel.hidden = !expanded
}

/** @param {HTMLElement} toggleRoot */
export function initToggle(toggleRoot) {
  if (!(toggleRoot instanceof HTMLElement) || toggleRoot.dataset.dfeToggleInit === 'true') return
  toggleRoot.dataset.dfeToggleInit = 'true'

  const { btn, panel } = queryParts(toggleRoot)
  if (!(btn instanceof Element) || btn.tagName !== 'BUTTON' || !panel) return

  // Sync DOM if aria-expanded and hidden disagree (e.g. partial HYDRATE)
  const expanded = btn.getAttribute('aria-expanded') === 'true'
  panel.hidden = !expanded

  btn.addEventListener('click', () => {
    const isOpen = btn.getAttribute('aria-expanded') === 'true'
    setToggleExpanded(toggleRoot, !isOpen)
  })
}

/** @param {HTMLElement} groupRoot */
export function initToggleGroup(groupRoot) {
  if (!(groupRoot instanceof HTMLElement) || groupRoot.dataset.dfeToggleGroupInit === 'true') return
  groupRoot.dataset.dfeToggleGroupInit = 'true'

  const toggles = [...groupRoot.querySelectorAll(':scope > .dfe-f-toggle-group__items .dfe-f-toggle')]
  toggles.forEach((el) => initToggle(el))

  const expandAll = groupRoot.querySelector('[data-dfe-toggle-expand-all]')
  const collapseAll = groupRoot.querySelector('[data-dfe-toggle-collapse-all]')

  expandAll?.addEventListener('click', () => {
    toggles.forEach((t) => setToggleExpanded(t, true))
  })

  collapseAll?.addEventListener('click', () => {
    toggles.forEach((t) => setToggleExpanded(t, false))
  })
}
