import { describe, it, expect } from 'vitest'
import { compareRowCells } from './table.mjs'

describe('compareRowCells', () => {
  it('orders ascending', () => {
    const mockRow = (t) => ({ cells: [{ textContent: t }] })
    const rows = [mockRow('B'), mockRow('A')]
    rows.sort((a, b) => compareRowCells(a, b, 0, 'ascending'))
    expect(rows.map((r) => r.cells[0].textContent)).toEqual(['A', 'B'])
  })

  it('uses column index when first cell is a row header (th)', () => {
    const mockRow = (name, val) => ({
      cells: [{ textContent: name }, { textContent: val }]
    })
    const rows = [mockRow('Z', '2'), mockRow('A', '10')]
    rows.sort((a, b) => compareRowCells(a, b, 1, 'ascending'))
    expect(rows.map((r) => r.cells[1].textContent)).toEqual(['2', '10'])
  })
})
