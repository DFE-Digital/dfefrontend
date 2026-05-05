# Testing and accessibility

This repository uses **three layers** aligned with WCAG 2.2 AA expectations from the specification pack.

## 1. Unit tests (Vitest)

- **`@dfedigital/dfe-frontend`**: JavaScript behaviour (e.g. table sort comparator) and **axe-core** checks on **small HTML fixtures** (`src/test/html-smoke-a11y.test.mjs`).
- **`@dfedigital/dfe-frontend-nunjucks`**: Each macro is rendered with **Nunjucks** and scanned with **axe-core** + **jsdom** (`src/test/macros-a11y.test.mjs`).

Structural rules use tags `wcag2a`, `wcag2aa`, `wcag21aa`. Fixtures inject minimal colours so **colour-contrast** can run without loading full GOV.UK CSS; production pages must still validate with real stylesheets.

Run:

```bash
npm run test
```

## 2. Browser E2E (Playwright + axe-core)

`tests/e2e/` runs **Chromium** with **`@axe-core/playwright`** on composed markup for real layout and browser semantics.

```bash
npx playwright install chromium
npm run test:e2e
```

CI installs Chromium with `--with-deps` on Ubuntu.

## 3. ASP.NET (xUnit)

`tests/Dfe.Frontend.AspNetCore.Tests/` validates Tag Helper output (encoding, landmark markup). Extend with integration tests when view components land.

```bash
npm run test:dotnet
```

## Full matrix

```bash
npm run test:all
```

## Manual / design QA

Automated checks do not replace keyboard testing, zoom to 400%, screen readers, or research sessions. Record outcomes in service accessibility statements per GDS practice.
