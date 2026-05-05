---
title: Interruption page
slug: interruption-page
status: Beta
dfeVersion: "3.0.3"
govukFrontend: "6.1.0"
javascript: "No"
summary: Full-width promotional or decision screen with strong DfE brand background, heading, body and actions.
examples:
  - id: default
    title: Interruption panel
    previewHtml: >-
      <div class="dfe-f-interruption">
        <h1 class="govuk-heading-xl dfe-f-interruption__heading">Before you continue</h1>
        <p class="govuk-body">You need a DfE Sign-in account to use this service.</p>
        <div class="dfe-f-interruption__actions">
          <a class="govuk-button govuk-button--inverse" href="#">Continue</a>
        </div>
      </div>
    nunjucks: >-
      {% from "macros/interruption-page.njk" import dfeInterruptionPage %}
      {{ dfeInterruptionPage({
        heading: "Before you continue",
        text: "You need a DfE Sign-in account to use this service.",
        actions: [
          { href: "#", classes: "govuk-button govuk-button--inverse", text: "Continue" }
        ]
      }) }}
    html: >-
      <div class="dfe-f-interruption">
        <h1 class="govuk-heading-xl dfe-f-interruption__heading">Before you continue</h1>
        <p class="govuk-body">You need a DfE Sign-in account to use this service.</p>
        <div class="dfe-f-interruption__actions">
          <a class="govuk-button govuk-button--inverse" href="#">Continue</a>
        </div>
      </div>
    aspNet: >-
      <!-- Interruption page tag helper not in the ASP.NET Core RCL yet — use HTML or Nunjucks. -->
---

## When to use

Use sparingly for mandatory branching choices or onboarding — avoid interrupting routine tasks.
