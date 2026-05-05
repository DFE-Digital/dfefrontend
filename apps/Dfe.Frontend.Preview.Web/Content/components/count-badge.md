---
title: Count badge
slug: count-badge
status: Beta
dfeVersion: "3.0.3"
govukFrontend: "6.1.0"
javascript: "No"
summary: Numeric pill for unread or pending counts (caps at 99+). Rendered only when count is greater than zero.
examples:
  - id: default
    title: Count badge on navigation label
    previewHtml: >-
      <span class="govuk-body">
        Messages
        <span class="dfe-f-count-badge" aria-label="Unread messages">3</span>
      </span>
    nunjucks: >-
      {% from "macros/count-badge.njk" import dfeCountBadge %}
      <span class="govuk-body">
        Messages {{ dfeCountBadge({ count: 3, label: "Unread messages" }) }}
      </span>
    html: >-
      <span class="govuk-body">
        Messages
        <span class="dfe-f-count-badge" aria-label="Unread messages">3</span>
      </span>
    aspNet: >-
      <!-- Count badge tag helper not in the ASP.NET Core RCL yet — use HTML or Nunjucks. -->
---

## Related

Styles live alongside the **Badge** component (`.dfe-f-count-badge`). Use `dfeCountBadge` so zero counts do not output markup.
