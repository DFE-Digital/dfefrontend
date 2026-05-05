# Publishing DfE Frontend for npm, NuGet and CDNs

This repo produces **versioned artefacts** so services can consume DfE Frontend without copying source into each product.

## npm (`@dfedigital/dfe-frontend`)

Packages are published under the npm scope **`@dfedigital`** (organisation **dfedigital** on [npmjs.com](https://www.npmjs.com/org/dfedigital)). Use an account with publish access to that org, or mirror the same package names to a private feed.

1. From the repository root: `npm install` then `npm run build --workspace=@dfedigital/dfe-frontend`.
2. Authenticate if needed (`npm login`, or `NPM_TOKEN` in CI for automation).

3. Publish the package (repeat for other workspaces if you ship them):

   ```bash
   # Scoped package — first publish needs public access (one-time):
   # npm publish --workspace=@dfedigital/dfe-frontend --access public

   npm publish --workspace=@dfedigital/dfe-frontend
   npm publish --workspace=@dfedigital/dfe-frontend-nunjucks
   npm publish --workspace=@dfedigital/dfe-prototype-kit-plugin
   npm publish --workspace=create-dfe-prototype
   ```

   Only **`@dfedigital/dfe-frontend`** is required for CSS/JS; the others are macros / tooling.

### What gets published

| Path | Use |
| --- | --- |
| `dist/dfe.css` / `dist/dfe.min.css` | Linked stylesheets (prod: prefer `.min.css`) |
| `dist/dfe-frontend.esm.min.js` | `<script type="module">` or bundlers |
| `dist/dfe-frontend.iife.min.js` | Legacy/global: `DfeFrontend.initAll()` on `window` |
| `dist/manifest.json` | **Subresource integrity** (`integrity="sha384-…"`) per file |
| `src/*.scss` | Sass `@use` for selective compilation |

You still need **GOV.UK Frontend** styles/scripts in the host application; DfE adds the departmental layer on top.

## NuGet (`DfEDigital.Frontend.AspNetCore`)

1. Build JS/CSS first: `npm run build --workspace=@dfedigital/dfe-frontend`.
2. Build and pack the Razor Class Library:

   ```bash
   dotnet pack packages/dfe-frontend-aspnetcore/Dfe.Frontend.AspNetCore.csproj -c Release -o ./artifacts
   ```

3. Push the `.nupkg` to your feed (examples):

   ```bash
   # nuget.org — create an API key with “Push” scope at https://www.nuget.org/account/apikeys
   dotnet nuget push ./artifacts/DfEDigital.Frontend.AspNetCore.3.0.3.nupkg --api-key YOUR_API_KEY --source https://api.nuget.org/v3/index.json

   # Azure Artifacts / GitHub Packages — use the feed URL and a PAT or az artifacts credential
   dotnet nuget push ./artifacts/DfEDigital.Frontend.AspNetCore.3.0.3.nupkg --api-key YOUR_TOKEN --source https://pkgs.dev.azure.com/ORG/_packaging/FEED/nuget/v3/index.json
   ```

   Use the **actual** filename produced under `./artifacts` (version comes from `<Version>` in the `.csproj`; package ID comes from `<PackageId>` → **`DfEDigital.Frontend.AspNetCore`**). **Recommended:** align NuGet **3.x** releases with **`@dfedigital/dfe-frontend@3.x`** on npm so CSS/JS and tag helpers stay in sync.

   **Note:** The NuGet package ID is **`DfEDigital.Frontend.AspNetCore`** (`Dfe.Frontend.AspNetCore` is reserved on nuget.org). **Static web assets are exposed under `/_content/{PackageId}/`**, so layouts must use `/_content/DfEDigital.Frontend.AspNetCore/...` (the DLL assembly name `Dfe.Frontend.AspNetCore` does not change that URL). Reference the package as:

   ```xml
   <PackageReference Include="DfEDigital.Frontend.AspNetCore" Version="3.0.3" />
   ```

Static files are copied into `wwwroot/dfe/` during build and are served from:

```text
/_content/DfEDigital.Frontend.AspNetCore/dfe/dfe.min.css
/_content/DfEDigital.Frontend.AspNetCore/dfe/dfe-frontend.esm.min.js
/_content/DfEDigital.Frontend.AspNetCore/dfe/dfe-frontend.iife.min.js
/_content/DfEDigital.Frontend.AspNetCore/dfe/manifest.json
```

Reference them from your layout with `asp-append-version="true"` (or fingerprinted static assets on .NET 10+) for cache busting.

To skip the copy step (e.g. CI without Node): `dotnet build /p:SkipDfeFrontendAssetCopy=true` — you must supply assets another way.

## CDN usage (public npm mirrors)

After **`npm publish`**, the same `dist/` files are available from public npm CDNs using a **pinned version** (immutable URL pattern):

| CDN | Example base URL |
| --- | --- |
| jsDelivr | `https://cdn.jsdelivr.net/npm/@dfedigital/dfe-frontend@VERSION/dist/` |
| unpkg | `https://unpkg.com/@dfedigital/dfe-frontend@VERSION/dist/` |

Examples:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/@dfedigital/dfe-frontend@3.0.3/dist/dfe.min.css" crossorigin="anonymous" integrity="sha384-…" />
<script type="module">
  import { initAll } from 'https://cdn.jsdelivr.net/npm/@dfedigital/dfe-frontend@3.0.3/dist/dfe-frontend.esm.min.js'
  initAll()
</script>
```

Use the **`integrity`** value from `dist/manifest.json` in the published package (or from your own mirror). Always pin **`@VERSION`** for stable caching and supply-chain control.

### Private / departmental CDN

For production you may mirror `dist/` to Azure Blob static website, AWS CloudFront + S3, or Azure Front Door. Recommended:

- Path includes **package version**: e.g. `/dfe-frontend/3.0.3/dfe.min.css`
- Long cache (`Cache-Control: immutable` or max-age 1 year) for versioned URLs
- **SRI** (`integrity`) when embedding third-party or CDN scripts

## GOV.UK assets

DfE builds do not vendor GOV.UK’s compiled CSS/JS. Host applications should load **govuk-frontend** from npm, NuGet static copies, or an approved CDN mirror of `govuk-frontend` using the same versioning rules.
