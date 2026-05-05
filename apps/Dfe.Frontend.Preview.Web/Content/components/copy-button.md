---
title: Copy button
slug: copy-button
status: Beta
dfeVersion: "3.0.3"
govukFrontend: "6.1.0"
javascript: "Yes"
summary: Secondary button that copies text from another element into the clipboard, with optional feedback label.
examples:
  - id: default
    title: Copy reference ID
    previewHtml: >-
      <p class="govuk-body" id="copy-target-copy-btn">FIPS-12345</p>
      <span class="dfe-f-copy-button" data-module="dfe-f-copy-button" data-copy-target="#copy-target-copy-btn">
        <button type="button" class="govuk-button govuk-button--secondary">Copy reference</button>
        <span class="govuk-visually-hidden" data-dfe-copy-live aria-live="polite"></span>
      </span>
    nunjucks: >-
      {% from "macros/copy-button.njk" import dfeCopyButton %}
      <p class="govuk-body" id="ref-id">FIPS-12345</p>
      {{ dfeCopyButton({ target: "#ref-id", text: "Copy reference" }) }}
    html: >-
      <p class="govuk-body" id="copy-target-copy-btn">FIPS-12345</p>
      <span class="dfe-f-copy-button" data-module="dfe-f-copy-button" data-copy-target="#copy-target-copy-btn">
        <button type="button" class="govuk-button govuk-button--secondary">Copy reference</button>
        <span class="govuk-visually-hidden" data-dfe-copy-live aria-live="polite"></span>
      </span>
    aspNet: >-
      <!-- Copy button tag helper not in the ASP.NET Core RCL yet — use HTML or Nunjucks. -->
---

## JavaScript

Requires `data-module="dfe-f-copy-button"` and `initAll()` from `/dfe-frontend`.
