# DfEDigital.Frontend.AspNetCore (NuGet package)

The published NuGet package ID is **`DfEDigital.Frontend.AspNetCore`**. The assembly DLL remains **`Dfe.Frontend.AspNetCore`**; **HTTP paths for RCL static files use the package ID**: `/_content/DfEDigital.Frontend.AspNetCore/...`.

Razor Class Library for DfE Frontend, targeting **`net10.0`** (.NET 10). Reference it from an ASP.NET Core app on .NET 10 and register the library assembly:

```csharp
services.AddControllersWithViews()
    .AddApplicationPart(DfeFrontendAspNetCore.Assembly);
```

For Razor Pages, use `AddRazorPages().AddApplicationPart(DfeFrontendAspNetCore.Assembly)` instead.

## Static assets (NuGet / `_content`)

After building `@dfedigital/dfe-frontend` (`npm run build --workspace=@dfedigital/dfe-frontend` from the repo root), building this project copies compiled files into `wwwroot/dfe/`. They are served at:

- `/_content/DfEDigital.Frontend.AspNetCore/dfe/dfe.min.css`
- `/_content/DfEDigital.Frontend.AspNetCore/dfe/dfe-frontend.esm.min.js`
- `/_content/DfEDigital.Frontend.AspNetCore/dfe/dfe-frontend.iife.min.js`
- `/_content/DfEDigital.Frontend.AspNetCore/dfe/manifest.json` (SRI hashes)

Use `asp-append-version="true"` on `<script>` / `<link>` for fingerprinting.

Build without Node (skips copy): `dotnet build /p:SkipDfeFrontendAssetCopy=true`.

See repository **`docs/distribution.md`** for NuGet pack and CDN guidance.
