import { initModal } from './components/modal/modal.mjs'
import { initSortableTable } from './components/table/table.mjs'
import { initCopyButton } from './components/copy-button/copy-button.mjs'
import { initBackToTop } from './components/back-to-top/back-to-top.mjs'
import { initSideNavigation } from './components/side-navigation/side-navigation.mjs'
import { initToggle, initToggleGroup } from './components/toggle/toggle.mjs'

const MODULES = {
  'dfe-f-modal': initModal,
  'dfe-f-table': (el) => {
    const table = el.querySelector('table')
    if (table) initSortableTable(table)
  },
  'dfe-f-copy-button': initCopyButton,
  'dfe-f-back-to-top': initBackToTop,
  'dfe-f-side-navigation': initSideNavigation,
  'dfe-f-toggle': initToggle,
  'dfe-f-toggle-group': initToggleGroup
}

/**
 * Initialise all DfE frontend components under root (default `document`).
 * Idempotent per element via `data-dfe-init`.
 * @param {ParentNode} [root]
 */
export function initAll(root = document) {
  for (const [name, fn] of Object.entries(MODULES)) {
    root.querySelectorAll(`[data-module="${name}"]:not([data-dfe-init])`).forEach((el) => {
      if (!(el instanceof HTMLElement)) return
      el.dataset.dfeInit = 'true'
      fn(el)
    })
  }
}

export { initModal } from './components/modal/modal.mjs'
export { initSortableTable } from './components/table/table.mjs'
export { initCopyButton } from './components/copy-button/copy-button.mjs'
export { initBackToTop } from './components/back-to-top/back-to-top.mjs'
export { initSideNavigation } from './components/side-navigation/side-navigation.mjs'
export { initToggle, initToggleGroup, setToggleExpanded } from './components/toggle/toggle.mjs'
