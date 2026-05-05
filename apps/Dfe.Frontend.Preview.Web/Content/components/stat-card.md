---
title: Stat card
slug: stat-card
status: Beta
dfeVersion: "3.0.3"
govukFrontend: "6.1.0"
javascript: "No"
summary: Label, headline statistic, and optional measure text — equal-height rows in `.dfe-f-card-grid`, optional GOV.UK palette tint backgrounds (`tint-95` + 4px primary bottom border).
examples:
  - id: grid
    title: Three stat cards in the card grid (equal height)
    previewHtml: >-
      <div class="dfe-f-card-grid">
        <div class="dfe-f-stat-card">
          <p class="govuk-body-s dfe-f-stat-card__label">Open issues</p>
          <p class="dfe-f-stat-card__value dfe-f-u-tabular-numbers govuk-body-l">32</p>
          <p class="govuk-body-s dfe-f-stat-card__trend" aria-live="polite">Up 4 this week</p>
        </div>
        <div class="dfe-f-stat-card">
          <p class="govuk-body-s dfe-f-stat-card__label">Closed</p>
          <p class="dfe-f-stat-card__value dfe-f-u-tabular-numbers govuk-body-l">128</p>
        </div>
        <div class="dfe-f-stat-card">
          <p class="govuk-body-s dfe-f-stat-card__label">Avg. resolution</p>
          <p class="dfe-f-stat-card__value dfe-f-u-tabular-numbers govuk-body-l">4d</p>
          <p class="govuk-body-s dfe-f-stat-card__trend" aria-live="polite">Down from 5d</p>
        </div>
      </div>
    nunjucks: >-
      {% from "macros/stat-card.njk" import dfeStatCard %}
      <div class="dfe-f-card-grid">
        {{ dfeStatCard({ label: "Open issues", value: "32", trend: { text: "Up 4 this week" } }) }}
        {{ dfeStatCard({ label: "Closed", value: "128" }) }}
        {{ dfeStatCard({ label: "Avg. resolution", value: "4d", trend: { text: "Down from 5d" } }) }}
      </div>
    html: >-
      <div class="dfe-f-card-grid">
        <div class="dfe-f-stat-card">
          <p class="govuk-body-s dfe-f-stat-card__label">Open issues</p>
          <p class="dfe-f-stat-card__value dfe-f-u-tabular-numbers govuk-body-l">32</p>
          <p class="govuk-body-s dfe-f-stat-card__trend" aria-live="polite">Up 4 this week</p>
        </div>
        <div class="dfe-f-stat-card">
          <p class="govuk-body-s dfe-f-stat-card__label">Closed</p>
          <p class="dfe-f-stat-card__value dfe-f-u-tabular-numbers govuk-body-l">128</p>
        </div>
        <div class="dfe-f-stat-card">
          <p class="govuk-body-s dfe-f-stat-card__label">Avg. resolution</p>
          <p class="dfe-f-stat-card__value dfe-f-u-tabular-numbers govuk-body-l">4d</p>
          <p class="govuk-body-s dfe-f-stat-card__trend" aria-live="polite">Down from 5d</p>
        </div>
      </div>
    aspNet: >-
      <!-- Wrap outputs in dfe-f-card-grid — stat tag helper not bundled yet. -->
  - id: tints
    title: Tinted backgrounds (palette accent bar)
    previewHtml: >-
      <div class="dfe-f-card-grid">
        <div class="dfe-f-stat-card dfe-f-stat-card--tint-blue">
          <p class="govuk-body-s dfe-f-stat-card__label">Blue</p>
          <p class="dfe-f-stat-card__value dfe-f-u-tabular-numbers govuk-body-l">12</p>
        </div>
        <div class="dfe-f-stat-card dfe-f-stat-card--tint-green">
          <p class="govuk-body-s dfe-f-stat-card__label">Green</p>
          <p class="dfe-f-stat-card__value dfe-f-u-tabular-numbers govuk-body-l">94%</p>
        </div>
        <div class="dfe-f-stat-card dfe-f-stat-card--tint-grey">
          <p class="govuk-body-s dfe-f-stat-card__label">Grey</p>
          <p class="dfe-f-stat-card__value dfe-f-u-tabular-numbers govuk-body-l">3</p>
        </div>
      </div>
    nunjucks: >-
      {% from "macros/stat-card.njk" import dfeStatCard %}
      <div class="dfe-f-card-grid">
        {{ dfeStatCard({ label: "Blue", value: "12", tint: "blue" }) }}
        {{ dfeStatCard({ label: "Green", value: "94%", tint: "green" }) }}
        {{ dfeStatCard({ label: "Grey", value: "3", tint: "grey" }) }}
      </div>
    html: >-
      <div class="dfe-f-card-grid">
        <div class="dfe-f-stat-card dfe-f-stat-card--tint-blue">
          <p class="govuk-body-s dfe-f-stat-card__label">Blue</p>
          <p class="dfe-f-stat-card__value dfe-f-u-tabular-numbers govuk-body-l">12</p>
        </div>
        <div class="dfe-f-stat-card dfe-f-stat-card--tint-green">
          <p class="govuk-body-s dfe-f-stat-card__label">Green</p>
          <p class="dfe-f-stat-card__value dfe-f-u-tabular-numbers govuk-body-l">94%</p>
        </div>
        <div class="dfe-f-stat-card dfe-f-stat-card--tint-grey">
          <p class="govuk-body-s dfe-f-stat-card__label">Grey</p>
          <p class="dfe-f-stat-card__value dfe-f-u-tabular-numbers govuk-body-l">3</p>
        </div>
      </div>
    aspNet: >-
      <!-- Apply modifier classes dfe-f-stat-card--tint-{name} or macro tint param when available. -->
  - id: default
    title: Stat card with trend
    previewHtml: >-
      <div class="dfe-f-stat-card">
        <p class="govuk-body-s dfe-f-stat-card__label">Open issues</p>
        <p class="dfe-f-stat-card__value dfe-f-u-tabular-numbers govuk-body">32</p>
        <p class="govuk-body-s dfe-f-stat-card__trend" aria-live="polite">Up 4 this week (week on week)</p>
      </div>
    nunjucks: >-
      {% from "macros/stat-card.njk" import dfeStatCard %}
      {{ dfeStatCard({
        label: "Open issues",
        value: "32",
        trend: { text: "Up 4 this week", direction: "week on week" }
      }) }}
    html: >-
      <div class="dfe-f-stat-card">
        <p class="govuk-body-s dfe-f-stat-card__label">Open issues</p>
        <p class="dfe-f-stat-card__value dfe-f-u-tabular-numbers govuk-body">32</p>
        <p class="govuk-body-s dfe-f-stat-card__trend" aria-live="polite">Up 4 this week (week on week)</p>
      </div>
    aspNet: >-
      <!-- Stat card tag helper not in the ASP.NET Core RCL yet — use HTML or Nunjucks. -->
---

## When to use

Use at the top of dashboards or summary sections so users can scan key numbers quickly.

## Layout in a grid

Wrap stat cards in **`dfe-f-card-grid`** so they use the **same gaps**, **max width per column** (`min(100%, 25rem)`), centred placement, and **equal height** in each row as [`dfe-f-card`](/components/card).

On **`govuk-grid-row`** dashboards, add **`dfe-f-grid-row--equal-height`** to the row so column children stretch; stat cards follow the same equal-height rules as cards.

## Tinted backgrounds

Optional modifier **`dfe-f-stat-card--tint-{name}`** (or macro **`tint`**: `"blue"`, `"green"`, `"teal"`, `"purple"`, `"magenta"`, `"red"`, `"orange"`, `"yellow"`, `"brown"`, `"black"`, **`grey`**) sets:

- **`govuk-colour(..., tint-95)`** background from that palette colour  
- **`1px`** neutral edge border and a **`4px solid`** bottom bar in the **primary** (`grey` uses **`black` tint-50** for the bar, aligned with outlined badges)

Default cards stay white with a neutral border.

## Options

Compact layout, linked card (`href`), suffix text, unavailable state, trend (`trend` / measure text), and **`tint`** are supported via the macro parameters.
