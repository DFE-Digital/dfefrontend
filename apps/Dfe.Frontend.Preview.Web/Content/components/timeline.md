---
title: Timeline
slug: timeline
status: Beta
dfeVersion: "3.0.3"
govukFrontend: "6.1.0"
javascript: "No"
summary: Ordered list of events with title, optional date/time meta line, and optional body text.
examples:
  - id: default
    title: Activity timeline
    previewHtml: >-
      <ol class="dfe-f-timeline govuk-!-margin-0">
        <li class="dfe-f-timeline__item">
          <h3 class="govuk-heading-s dfe-f-timeline__title">Submitted</h3>
          <p class="dfe-f-timeline__meta govuk-body-s"><time datetime="2026-04-01">1 April 2026</time> · Jane Smith</p>
          <p class="govuk-body">Application received.</p>
        </li>
        <li class="dfe-f-timeline__item">
          <h3 class="govuk-heading-s dfe-f-timeline__title">Review started</h3>
          <p class="dfe-f-timeline__meta govuk-body-s"><time datetime="2026-04-03">3 April 2026</time></p>
        </li>
      </ol>
    nunjucks: >-
      {% from "macros/timeline.njk" import dfeTimeline %}
      {{ dfeTimeline({
        items: [
          {
            title: "Submitted",
            datetime: "2026-04-01",
            date: "1 April 2026",
            byline: "Jane Smith",
            text: "Application received."
          },
          {
            title: "Review started",
            datetime: "2026-04-03",
            date: "3 April 2026"
          }
        ]
      }) }}
    html: >-
      <ol class="dfe-f-timeline govuk-!-margin-0">
        <li class="dfe-f-timeline__item">
          <h3 class="govuk-heading-s dfe-f-timeline__title">Submitted</h3>
          <p class="dfe-f-timeline__meta govuk-body-s"><time datetime="2026-04-01">1 April 2026</time> · Jane Smith</p>
          <p class="govuk-body">Application received.</p>
        </li>
        <li class="dfe-f-timeline__item">
          <h3 class="govuk-heading-s dfe-f-timeline__title">Review started</h3>
          <p class="dfe-f-timeline__meta govuk-body-s"><time datetime="2026-04-03">3 April 2026</time></p>
        </li>
      </ol>
    aspNet: >-
      <!-- Timeline tag helper not in the ASP.NET Core RCL yet — use HTML or Nunjucks. -->
---

## When to use

Use to show a chronological history (case notes, audit trails, status history).
