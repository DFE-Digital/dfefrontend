const { test, expect } = require('@playwright/test')
const playwrightAxe = require('@axe-core/playwright')
const AxeBuilder = playwrightAxe.default ?? playwrightAxe.AxeBuilder

/**
 * Chromium + axe-core on a composed page (mirrors macro output patterns).
 * Supplements Vitest+jsdom tests with real browser layout / focus semantics.
 */
test.describe('E2E accessibility', () => {
  test('kitchen sink markup has no critical axe violations', async ({ page }) => {
    await page.setContent(`<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <title>fixture</title>
  <style>
    html { font-family: Arial, sans-serif; color: #0b0c0c; background: #fff; font-size: 100%; }
    a { color: #1d70b8; }
    table { border-collapse: collapse; }
    th, td { border: 1px solid #b1b4b6; padding: 8px; }
  </style>
</head>
<body>
  <a class="govuk-skip-link" href="#main">Skip to main</a>
  <main id="main">
    <h1 class="govuk-heading-xl">Fixture</h1>
    <article class="dfe-f-card"><div class="dfe-f-card__inner"><header class="dfe-f-card__header">
      <h2 class="govuk-heading-m dfe-f-card__heading"><a class="govuk-link dfe-f-card__link" href="/s">Service</a></h2>
    </header><p class="dfe-f-card__body govuk-body">Description.</p></div></article>
    <table class="govuk-table"><caption class="govuk-table__caption">Items</caption>
      <thead><tr><th scope="col">Name</th></tr></thead>
      <tbody><tr><td class="govuk-table__cell">A</td></tr></tbody>
    </table>
  </main>
</body>
</html>`)

    const results = await new AxeBuilder({ page })
      .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
      .analyze()

    expect(results.violations, JSON.stringify(results.violations, null, 2)).toEqual([])
  })
})
