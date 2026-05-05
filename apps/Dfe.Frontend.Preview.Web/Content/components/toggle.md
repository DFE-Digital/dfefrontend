---
title: Toggle
slug: toggle
status: Beta
availableFrom: "3.0.3"
dfeVersion: "3.0.3"
govukFrontend: "6.1.0"
javascript: "Yes"
summary: Expandable disclosure panel with + / − affordance, GOV.UK summary-card–style layout on surface colours; single panel or grouped with expand/collapse all.
examples:
  - id: single
    title: Single toggle
    previewHtml: >-
      <div class="dfe-f-toggle" data-module="dfe-f-toggle">
        <div class="dfe-f-toggle__title-wrapper">
          <h2 class="dfe-f-toggle__heading">
            <button type="button" id="ex-single-button" class="dfe-f-toggle__button" aria-expanded="false" aria-controls="ex-single-content">
              <span class="dfe-f-toggle__icon" aria-hidden="true"></span>
              <span class="dfe-f-toggle__title">Application details</span>
            </button>
          </h2>
        </div>
        <div id="ex-single-content" class="dfe-f-toggle__content" hidden>
          <div class="dfe-f-toggle__body govuk-body">
            <p class="govuk-body">Use this region for supporting detail. The control is a native <code class="govuk-body">button</code> with <code class="govuk-body">aria-expanded</code> and <code class="govuk-body">aria-controls</code>.</p>
          </div>
        </div>
      </div>
    nunjucks: >-
      {% from "macros/toggle.njk" import dfeToggle %}
      {{ dfeToggle({
        id: "application-details",
        title: "Application details",
        headingLevel: 2,
        text: "Supporting copy for this section."
      }) }}
    html: >-
      <div class="dfe-f-toggle" data-module="dfe-f-toggle">
        <div class="dfe-f-toggle__title-wrapper">
          <h2 class="dfe-f-toggle__heading">
            <button type="button" id="application-details-button" class="dfe-f-toggle__button" aria-expanded="false" aria-controls="application-details-content">
              <span class="dfe-f-toggle__icon" aria-hidden="true"></span>
              <span class="dfe-f-toggle__title">Application details</span>
            </button>
          </h2>
        </div>
        <div id="application-details-content" class="dfe-f-toggle__content" hidden>
          <div class="dfe-f-toggle__body govuk-body"><p>Supporting copy for this section.</p></div>
        </div>
      </div>
    aspNet: >-
      <dfe-toggle id="application-details"
                  title="Application details"
                  heading-level="2"
                  text="Supporting copy for this section." />

  - id: group
    title: Toggle group (expand / collapse all)
    previewHtml: >-
      <div class="dfe-f-toggle-group" data-module="dfe-f-toggle-group">
        <div class="dfe-f-toggle-group__controls govuk-body-s">
          <button type="button" class="dfe-f-toggle-group__action" data-dfe-toggle-expand-all>Expand all</button>
          <span class="dfe-f-toggle-group__separator" aria-hidden="true"> · </span>
          <button type="button" class="dfe-f-toggle-group__action" data-dfe-toggle-collapse-all>Collapse all</button>
        </div>
        <div class="dfe-f-toggle-group__items">
          <div class="dfe-f-toggle" data-module="dfe-f-toggle">
            <div class="dfe-f-toggle__title-wrapper">
              <h2 class="dfe-f-toggle__heading">
                <button type="button" id="ex-g1-button" class="dfe-f-toggle__button" aria-expanded="false" aria-controls="ex-g1-content">
                  <span class="dfe-f-toggle__icon" aria-hidden="true"></span>
                  <span class="dfe-f-toggle__title">Fees</span>
                </button>
              </h2>
            </div>
            <div id="ex-g1-content" class="dfe-f-toggle__content" hidden>
              <div class="dfe-f-toggle__body govuk-body"><p class="govuk-body">Fee information.</p></div>
            </div>
          </div>
          <div class="dfe-f-toggle" data-module="dfe-f-toggle">
            <div class="dfe-f-toggle__title-wrapper">
              <h2 class="dfe-f-toggle__heading">
                <button type="button" id="ex-g2-button" class="dfe-f-toggle__button" aria-expanded="false" aria-controls="ex-g2-content">
                  <span class="dfe-f-toggle__icon" aria-hidden="true"></span>
                  <span class="dfe-f-toggle__title">Evidence</span>
                </button>
              </h2>
            </div>
            <div id="ex-g2-content" class="dfe-f-toggle__content" hidden>
              <div class="dfe-f-toggle__body govuk-body"><p class="govuk-body">Evidence requirements.</p></div>
            </div>
          </div>
        </div>
      </div>
    nunjucks: >-
      {% from "macros/toggle.njk" import dfeToggleGroup %}
      {{ dfeToggleGroup({
        toggles: [
          { id: "fees", title: "Fees", headingLevel: 2, text: "Fee information." },
          { id: "evidence", title: "Evidence", headingLevel: 2, text: "Evidence requirements." }
        ]
      }) }}
    html: >-
      <div class="dfe-f-toggle-group" data-module="dfe-f-toggle-group">
        <div class="dfe-f-toggle-group__controls govuk-body-s">
          <button type="button" class="dfe-f-toggle-group__action" data-dfe-toggle-expand-all>Expand all</button>
          <span class="dfe-f-toggle-group__separator" aria-hidden="true"> · </span>
          <button type="button" class="dfe-f-toggle-group__action" data-dfe-toggle-collapse-all>Collapse all</button>
        </div>
        <div class="dfe-f-toggle-group__items">
          <div class="dfe-f-toggle" data-module="dfe-f-toggle">
            <div class="dfe-f-toggle__title-wrapper">
              <h2 class="dfe-f-toggle__heading">
                <button type="button" id="fees-button" class="dfe-f-toggle__button" aria-expanded="false" aria-controls="fees-content">
                  <span class="dfe-f-toggle__icon" aria-hidden="true"></span>
                  <span class="dfe-f-toggle__title">Fees</span>
                </button>
              </h2>
            </div>
            <div id="fees-content" class="dfe-f-toggle__content" hidden>
              <div class="dfe-f-toggle__body govuk-body"><p>Fee information.</p></div>
            </div>
          </div>
          <div class="dfe-f-toggle" data-module="dfe-f-toggle">
            <div class="dfe-f-toggle__title-wrapper">
              <h2 class="dfe-f-toggle__heading">
                <button type="button" id="evidence-button" class="dfe-f-toggle__button" aria-expanded="false" aria-controls="evidence-content">
                  <span class="dfe-f-toggle__icon" aria-hidden="true"></span>
                  <span class="dfe-f-toggle__title">Evidence</span>
                </button>
              </h2>
            </div>
            <div id="evidence-content" class="dfe-f-toggle__content" hidden>
              <div class="dfe-f-toggle__body govuk-body"><p>Evidence requirements.</p></div>
            </div>
          </div>
        </div>
      </div>
    aspNet: >-
      <dfe-toggle-group>
        <dfe-toggle id="fees" title="Fees" heading-level="2" text="Fee information." />
        <dfe-toggle id="evidence" title="Evidence" heading-level="2" text="Evidence requirements." />
      </dfe-toggle-group>
---

## When to use

Use when users need optional detail without leaving the page. Use a **group** when several related sections share expand/collapse-all controls.

## Behaviour

- The header control is a **`button`** with **`aria-expanded`** and **`aria-controls`** pointing at the panel `id`.
- **`+`** / **`−`** are visual only (`aria-hidden` on the icon); state is exposed via **`aria-expanded`** (supported by assistive technologies).
- **Expand all** / **Collapse all** act on every **`dfe-f-toggle`** inside the group.

Initialise with **`initAll()`** from **`@dfedigital/dfe-frontend`** (or **`initToggle`** / **`initToggleGroup`**).

## Layout

Panels use **`surface-background`** and **`surface-border`**. Header and body spacing follow the **GOV.UK summary card** rhythm (title area + padded content).
