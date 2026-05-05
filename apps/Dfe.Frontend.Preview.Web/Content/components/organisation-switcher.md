---
title: Organisation switcher
slug: organisation-switcher
status: Beta
dfeVersion: "3.0.3"
govukFrontend: "6.1.0"
javascript: "No"
summary: Shows the active organisation with an optional link to change context (multi-tenant products).
examples:
  - id: default
    title: Current organisation
    previewHtml: >-
      <div class="dfe-f-organisation-switcher">
        <div class="dfe-f-organisation-switcher__inner govuk-width-container">
          <span class="govuk-body"><strong class="govuk-!-font-weight-regular">Ancoats Green Academy</strong></span>
          <a class="govuk-link" href="#">Change organisation</a>
        </div>
      </div>
    nunjucks: >-
      {% from "macros/organisation-switcher.njk" import dfeOrganisationSwitcher %}
      {{ dfeOrganisationSwitcher({
        currentOrganisation: { name: "Ancoats Green Academy" },
        changeHref: "/organisations"
      }) }}
    html: >-
      <div class="dfe-f-organisation-switcher">
        <div class="dfe-f-organisation-switcher__inner govuk-width-container">
          <span class="govuk-body"><strong class="govuk-!-font-weight-regular">Ancoats Green Academy</strong></span>
          <a class="govuk-link" href="#">Change organisation</a>
        </div>
      </div>
    aspNet: >-
      <!-- Organisation switcher tag helper not in the ASP.NET Core RCL yet — use HTML or Nunjucks. -->
---

## When to use

Place below the header when users can work in more than one organisation or tenant.
