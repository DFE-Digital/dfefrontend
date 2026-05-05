---
title: Back to top
slug: back-to-top
status: Beta
dfeVersion: "3.0.3"
govukFrontend: "6.1.0"
javascript: "Yes"
summary: Link styled for returning to the top of long pages; optional smooth-scroll enhancement via JS.
examples:
  - id: default
    title: Back to top link
    previewHtml: >-
      <div class="govuk-inset-text govuk-!-margin-bottom-4 govuk-!-font-size-16">
        On a long page, place this link after your main content so users can return to the top without scrolling.
      </div>
      <p class="govuk-body govuk-!-margin-bottom-2"><a class="dfe-f-back-to-top govuk-link govuk-link--no-visited-state" href="#top" data-module="dfe-f-back-to-top">Back to top</a></p>
    nunjucks: >-
      {% from "macros/back-to-top.njk" import dfeBackToTop %}
      {{ dfeBackToTop({ href: "#top", text: "Back to top" }) }}
    html: >-
      <a class="dfe-f-back-to-top govuk-link govuk-link--no-visited-state" href="#top" data-module="dfe-f-back-to-top">Back to top</a>
    aspNet: >-
      <!-- Back to top tag helper not in the ASP.NET Core RCL yet — use HTML or Nunjucks. -->
---

## JavaScript

Include `data-module="dfe-f-back-to-top"` and call `initAll()` from `/dfe-frontend`.
