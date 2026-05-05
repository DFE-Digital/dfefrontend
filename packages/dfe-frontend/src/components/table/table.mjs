function parseCell(el) {
  return el ? el.textContent.trim() : ''
}

/** @internal exported for tests */
export function compareRowCells(a, b, index, direction) {
  const cellA = a.cells[index]
  const cellB = b.cells[index]
  const cmp = parseCell(cellA).localeCompare(parseCell(cellB), undefined, { numeric: true })
  return direction === 'ascending' ? cmp : -cmp
}

/** @param {HTMLTableElement} table */
export function initSortableTable(table) {
  const wrapper = table.closest('[data-module="dfe-f-table"]')
  if (!wrapper || wrapper.dataset.dfeTableSortInit === 'true') return
  wrapper.dataset.dfeTableSortInit = 'true'

  const tbody = table.querySelector('tbody') || table.tBodies?.[0]
  if (!tbody) return

  const headerRow = table.querySelector('thead tr') || table.tHead?.rows?.[0]
  const headers = headerRow?.cells
  if (!headers) return

  const liveRegion = wrapper.querySelector('[data-dfe-table-sort-live]')

  /** @type {WeakMap<HTMLButtonElement, string>} */
  const sortDirByButton = new WeakMap()

  Array.from(headers).forEach((th) => {
    const btn = th.querySelector('.dfe-f-table-sort-button')
    if (!(btn instanceof HTMLButtonElement)) return

    const aria = th.getAttribute('aria-sort')
    const initial =
      aria === 'ascending' || aria === 'descending' || aria === 'none' ? aria : 'none'
    sortDirByButton.set(btn, initial === 'none' ? 'none' : initial)
    if (!th.hasAttribute('aria-sort')) th.setAttribute('aria-sort', initial)
  })

  Array.from(headers).forEach((th, index) => {
    const btn = th.querySelector('.dfe-f-table-sort-button')
    if (!(btn instanceof HTMLButtonElement)) return

    btn.addEventListener('click', () => {
      Array.from(headers).forEach((otherTh, i) => {
        const otherBtn = otherTh.querySelector('.dfe-f-table-sort-button')
        if (!(otherBtn instanceof HTMLButtonElement)) return
        if (i !== index) {
          otherTh.setAttribute('aria-sort', 'none')
          sortDirByButton.set(otherBtn, 'none')
        }
      })

      const prev = sortDirByButton.get(btn) ?? 'none'
      const dir = prev === 'ascending' ? 'descending' : 'ascending'
      sortDirByButton.set(btn, dir)
      th.setAttribute('aria-sort', dir)

      const rows = [...tbody.querySelectorAll('tr')]
      rows.sort((a, b) => compareRowCells(a, b, index, dir))
      rows.forEach((r) => tbody.appendChild(r))

      if (liveRegion) {
        const label = btn.textContent.trim()
        liveRegion.textContent = `Sorted by ${label}, ${dir}`
      }

      table.dispatchEvent(
        new CustomEvent('dfe:table:sorted', {
          bubbles: true,
          detail: { columnIndex: index, direction: dir }
        })
      )
    })
  })
}
