# DfE Frontend platform

Monorepo implementing:

- core Sass + ES modules (`@dfedigital/dfe-frontend`)
- Nunjucks macros (`@dfedigital/dfe-frontend-nunjucks`)
- GOV.UK Prototype Kit plugin (`@dfedigital/dfe-prototype-kit-plugin`)
- CLI (`create-dfe-prototype`)
- and an ASP.NET Razor Class Library (`packages/dfe-frontend-aspnetcore`).

## Prerequisites

- Node.js 20+
- .NET 10 SDK (for the ASP.NET package; `net10.0`)

## Install

```bash
npm install
```

## Build

```bash
npm run build
```

Uses Turborepo across workspaces.

## Test

```bash
npm run test
```

Vitest plus axe-core on Nunjucks output and JS fixtures. Full matrix (adds Playwright + .NET):

```bash
npm run test:all
```

Details: **`docs/testing-accessibility.md`**.

## Packages

| Package | Purpose |
| --- | --- |
| `@dfedigital/dfe-frontend` | `dfe.scss`, component Sass, `initAll()` ES modules |
| `@dfedigital/dfe-frontend-nunjucks` | `dfeCard`, `dfeTable`, `dfeMasthead`, etc. |
| `@dfedigital/dfe-prototype-kit-plugin` | `govuk-prototype-kit.config.json`, layouts, SQLite migration, admin routes |
| `create-dfe-prototype` | Wraps `govuk-prototype-kit create` and installs DfE packages from this repo |
| `DfEDigital.Frontend.AspNetCore` (NuGet) | Razor Class Library + `<dfe-card>` tag helper (baseline) |

## Design principles (summary)

- Extends **GOV.UK Frontend** v6.1.x; no forked CSS.
- Opt-in DfE branding via **`use-dfe-brand`** on `<body>` (with Inter).
- BEM namespace **`dfe-f-*`**; JS hooks `data-module="dfe-f-*"`.

## Create a prototype

**Published package** (installs `@dfedigital/dfe-frontend`, `@dfedigital/dfe-frontend-nunjucks`, and `@dfedigital/dfe-prototype-kit-plugin` from the npm registry — align CLI major.minor with those releases):

```bash
npx create-dfe-prototype@3 my-prototype
```

**From this repo** (installs the same packages via local `packages/` paths):

```bash
node packages/create-dfe-prototype/bin/create-dfe-prototype.mjs my-prototype
```

Requires network access for `govuk-prototype-kit create`. Use a [supported Node version](https://prototype-kit.service.gov.uk/docs/install/) for the kit (for example **20** or **22** — Node **21** is not listed as supported). After creation, enable the DfE plugin in **Manage your prototype** if needed; `app/routes.js` is patched to register `registerDfePrototypeRoutes` automatically.

## Publishing for other products (npm, NuGet, CDN)

Build consumable artefacts:

```bash
npm run build --workspace=@dfedigital/dfe-frontend
dotnet pack packages/dfe-frontend-aspnetcore/Dfe.Frontend.AspNetCore.csproj -c Release -o ./artifacts
```

Full guidance (pinned CDN URLs, SRI, NuGet static paths, private mirrors) is in **`docs/distribution.md`**.

