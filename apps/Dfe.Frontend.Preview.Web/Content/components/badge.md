---
title: Badge
slug: badge
status: Beta
dfeVersion: "3.0.3"
govukFrontend: "6.1.0"
javascript: "No"
summary: Small status label with optional colour variants and an optional compact size (`0.875rem`).
examples:
  - id: variants
    title: Status badges
    previewHtml: >-
      <p class="govuk-body">
        <span class="dfe-f-badge">Default</span>
        <span class="dfe-f-badge dfe-f-badge--green">Active</span>
        <span class="dfe-f-badge dfe-f-badge--red">Overdue</span>
      </p>
    nunjucks: >-
      {% from "macros/badge.njk" import dfeBadge %}
      {{ dfeBadge({ text: "Default" }) }}
      {{ dfeBadge({ text: "Active", colour: "green" }) }}
      {{ dfeBadge({ text: "Overdue", colour: "red" }) }}
    html: >-
      <p class="govuk-body">
        <span class="dfe-f-badge">Default</span>
        <span class="dfe-f-badge dfe-f-badge--green">Active</span>
        <span class="dfe-f-badge dfe-f-badge--red">Overdue</span>
      </p>
    aspNet: >-
      <!-- Badge tag helper not in the ASP.NET Core RCL yet — use HTML or Nunjucks. -->

  - id: small
    title: Small badges
    previewHtml: >-
      <p class="govuk-body">
        <span class="dfe-f-badge dfe-f-badge--small">Default</span>
        <span class="dfe-f-badge dfe-f-badge--small dfe-f-badge--green">Active</span>
        <span class="dfe-f-badge dfe-f-badge--small dfe-f-badge--red">Overdue</span>
      </p>
    nunjucks: >-
      {% from "macros/badge.njk" import dfeBadge %}
      {{ dfeBadge({ text: "Default", small: true }) }}
      {{ dfeBadge({ text: "Active", colour: "green", small: true }) }}
      {{ dfeBadge({ text: "Overdue", colour: "red", small: true }) }}
    html: >-
      <p class="govuk-body">
        <span class="dfe-f-badge dfe-f-badge--small">Default</span>
        <span class="dfe-f-badge dfe-f-badge--small dfe-f-badge--green">Active</span>
        <span class="dfe-f-badge dfe-f-badge--small dfe-f-badge--red">Overdue</span>
      </p>
    aspNet: >-
      <!-- Badge tag helper not in the ASP.NET Core RCL yet — use HTML or Nunjucks. -->
---

## Related

See [Count badge](/components/count-badge) for the numeric pill (`dfeCountBadge`).
