# @dfedigital/dfe-frontend

Extends [GOV.UK Frontend](https://frontend.design-system.service.gov.uk/) with DfE components and optional `use-dfe-brand` typography and header treatment.

## Install

```bash
npm install govuk-frontend @dfedigital/dfe-frontend
```

## Sass

Compile with a load path that includes `node_modules` (Dart Sass):

```bash
sass --load-path=node_modules path/to/your.scss output.css
```

Full bundle:

```scss
@use '@dfedigital/dfe-frontend/dfe.scss';
```

Selective component stylesheet:

```scss
@use '@dfedigital/dfe-frontend/components/card.scss';
```

## JavaScript

```js
import { initAll } from '@dfedigital/dfe-frontend'

initAll()
```

### Production bundles (npm package `dist/`)

After `npm run build` in this package, **`dist/`** contains CDN- and tag-friendly builds:

| File | Use |
| --- | --- |
| `dfe.min.css` | Production stylesheet |
| `dfe-frontend.esm.min.js` | `import { initAll } from '@dfedigital/dfe-frontend/dist/dfe-frontend.esm.min.js'` or `<script type="module">` |
| `dfe-frontend.iife.min.js` | `window.DfeFrontend.initAll()` (no bundler) |
| `manifest.json` | `integrity` (sha384) for each file |

Pin a **semver** when loading from a public npm CDN (jsDelivr, unpkg). See **`docs/distribution.md`** in the repo root.

## Brand mode

Add `use-dfe-brand` to `<body>` (with `govuk-template__body`) and load Inter. DfE shell components and tokens apply as described in the platform specification.
