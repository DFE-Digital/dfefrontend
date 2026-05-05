/**
 * DOM fixtures + axe-core for structural WCAG checks (HTML fragments).
 * Color contrast needs author CSS; we inject minimal safe colours so contrast rules can pass without full GOV.UK CSS.
 */
import { JSDOM } from 'jsdom'
import axe from 'axe-core'

const BASE_STYLE = `
<style>
  html { font-family: Arial, Helvetica, sans-serif; font-size: 100%; color: #0b0c0c; background: #ffffff; }
  a.govuk-link, a { color: #1d70b8; }
  .govuk-button { background: #00703c; color: #ffffff; border: 2px solid transparent; padding: 8px 16px; font-size: 1.1875rem; }
  .govuk-button--secondary { background: #f3f2f1; color: #0b0c0c; }
  .govuk-button--warning { background: #d4351c; color: #ffffff; }
  table { border-collapse: collapse; }
  th, td { border: 1px solid #b1b4b6; padding: 8px; }
  dialog { border: 1px solid #0b0c0c; padding: 1rem; background: #fff; color: #0b0c0c; }
  .dfe-f-interruption { background: #1d70b8; color: #ffffff; padding: 2rem; }
  .dfe-f-interruption .govuk-body,
  .dfe-f-interruption .govuk-heading-xl { color: #ffffff; }
  .dfe-f-interruption .govuk-link:not(.govuk-button) { color: #ffffff; }
  .govuk-button--inverse { background: #ffffff; color: #1d70b8; }
</style>
`

/**
 * @param {string} bodyInner HTML inside body (usually inside main)
 * @param {import('axe-core').RunOptions} [axeOptions]
 */
export async function runAxeOnHtml(bodyInner, axeOptions = {}) {
  const html = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8"/>
<title>fixture</title>
${BASE_STYLE}
</head>
<body>
<a class="govuk-skip-link" href="#main">Skip to main content</a>
<main id="main">
${bodyInner}
</main>
</body>
</html>`
  const dom = new JSDOM(html, {
    url: 'http://localhost/',
    pretendToBeVisual: true,
    includeNodeLocations: true
  })
  const { window } = dom
  const doc = window.document
  // axe color-contrast uses canvas for ligature detection; jsdom has no canvas unless native addon is installed.
  const CanvasProto = window.HTMLCanvasElement?.prototype
  if (CanvasProto && typeof CanvasProto.getContext === 'function') {
    const ctxStub = {
      measureText: () => ({ width: 12 }),
      fillText: () => {},
      fillRect: () => {},
      clearRect: () => {},
      getImageData: () => ({ data: new window.Uint8ClampedArray(16) })
    }
    CanvasProto.getContext = function stubGetContext() {
      return ctxStub
    }
  }
  const results = await axe.run(doc.documentElement, {
    runOnly: { type: 'tag', values: ['wcag2a', 'wcag2aa', 'wcag21aa'] },
    ...axeOptions
  })
  return results
}

export function formatViolations(results) {
  return results.violations
    .map((v) => `${v.id}: ${v.help}\n  ${v.nodes.map((n) => n.html).join('\n  ')}`)
    .join('\n')
}
