import { describe, it, expect } from 'vitest'
import { runAxeOnHtml, formatViolations } from './axe.mjs'

/** Representative markup matching macro/component output for smoke a11y checks */
describe('HTML fixtures — axe (WCAG 2.2 AA tagged)', () => {
  it('stat card region', async () => {
    const html = `
      <h2 class="govuk-heading-m">Dashboard</h2>
      <div class="dfe-f-stat-card">
        <p class="govuk-body-s dfe-f-stat-card__label">Open issues</p>
        <p class="dfe-f-stat-card__value">32</p>
      </div>`
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('modal dialog', async () => {
    const html = `
      <dialog id="m1" class="dfe-f-modal" open aria-labelledby="m1-title" aria-describedby="m1-description" aria-modal="true" role="dialog">
        <div class="dfe-f-modal__panel">
          <header class="dfe-f-modal__header">
            <h2 id="m1-title" class="govuk-heading-m dfe-f-modal__title">Confirm</h2>
            <button type="button" class="dfe-f-modal__close" aria-label="Close"><span class="dfe-f-modal__close-x" aria-hidden="true">×</span></button>
          </header>
          <div class="dfe-f-modal__body" id="m1-description"><p class="govuk-body">Continue?</p></div>
          <footer class="dfe-f-modal__footer">
            <button type="button" class="govuk-button govuk-button--secondary">OK</button>
          </footer>
        </div>
      </dialog>`
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('copy button with labelled target', async () => {
    const html = `
      <p id="ref">ABC123</p>
      <span data-module="dfe-f-copy-button" data-copy-target="#ref">
        <button type="button" class="govuk-button govuk-button--secondary">Copy</button>
      </span>`
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })
})
