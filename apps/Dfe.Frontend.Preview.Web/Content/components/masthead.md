---
title: Masthead
slug: masthead
status: Beta
dfeVersion: "3.0.3"
govukFrontend: "6.1.0"
javascript: Optional
summary: Full-width contextual header — product hero on GOV.UK blue, or a surface strip for breadcrumbs, back link, or a page title on inner pages.
examples:
  - id: product
    title: Product masthead — lead line, body and inverse primary action
    previewHtml: >-
      <div class="dfe-f-masthead dfe-f-masthead--product">
        <div class="dfe-f-app-container dfe-f-app-container--wide govuk-width-container dfe-f-masthead__inner">
          <h1 class="govuk-heading-xl govuk-!-margin-bottom-4">DfE Frontend</h1>
          <p class="govuk-body">The Department for Education implementation guide for services — extending GOV.UK Frontend with departmental patterns and brand mode.</p>
          <a class="govuk-button govuk-button--inverse" href="/getting-started" data-module="govuk-button">Get started</a>
        </div>
      </div>
    nunjucks: >-
      {% from "macros/masthead.njk" import dfeMasthead %}
      {{ dfeMasthead({
        variant: "product",
        containerClasses: "dfe-f-app-container dfe-f-app-container--wide govuk-width-container",
        title: "DfE Frontend",
        description: "The Department for Education implementation guide for services — extending GOV.UK Frontend with departmental patterns and brand mode.",
        html: '<a class="govuk-button govuk-button--inverse" href="/getting-started" data-module="govuk-button">Get started</a>'
      }) }}
    html: >-
      <div class="dfe-f-masthead dfe-f-masthead--product">
        <div class="dfe-f-app-container dfe-f-app-container--wide govuk-width-container dfe-f-masthead__inner">
          <h1 class="govuk-heading-xl govuk-!-margin-bottom-4">DfE Frontend</h1>
          <p class="govuk-body">The Department for Education implementation guide for services — extending GOV.UK Frontend with departmental patterns and brand mode.</p>
          <a class="govuk-button govuk-button--inverse" href="/getting-started" data-module="govuk-button">Get started</a>
        </div>
      </div>
    aspNet: ""
  - id: page-breadcrumbs
    title: Page masthead — with breadcrumbs and H1
    previewHtml: >-
      <div class="dfe-f-masthead dfe-f-masthead--page">
        <div class="dfe-f-app-container dfe-f-app-container--wide govuk-width-container dfe-f-masthead__inner">
          <nav class="govuk-breadcrumbs" aria-label="Breadcrumb">
            <ol class="govuk-breadcrumbs__list">
              <li class="govuk-breadcrumbs__list-item"><a class="govuk-breadcrumbs__link" href="/">Home</a></li>
              <li class="govuk-breadcrumbs__list-item"><a class="govuk-breadcrumbs__link" href="/styles">Styles</a></li>
              <li class="govuk-breadcrumbs__list-item">Brand and colours</li>
            </ol>
          </nav>
          <h1 class="govuk-heading-xl govuk-!-margin-top-4 govuk-!-margin-bottom-0">Brand and colours</h1>
        </div>
      </div>
    nunjucks: >-
      {% from "macros/masthead.njk" import dfeMasthead %}
      {{ dfeMasthead({
        variant: "page",
        containerClasses: "dfe-f-app-container dfe-f-app-container--wide govuk-width-container",
        breadcrumbsHtml: '<nav class="govuk-breadcrumbs" aria-label="Breadcrumb"><ol class="govuk-breadcrumbs__list"><li class="govuk-breadcrumbs__list-item"><a class="govuk-breadcrumbs__link" href="/">Home</a></li><li class="govuk-breadcrumbs__list-item"><a class="govuk-breadcrumbs__link" href="/styles">Styles</a></li><li class="govuk-breadcrumbs__list-item">Brand and colours</li></ol></nav>',
        title: "Brand and colours"
      }) }}
    html: >-
      <div class="dfe-f-masthead dfe-f-masthead--page">
        <div class="dfe-f-app-container dfe-f-app-container--wide govuk-width-container dfe-f-masthead__inner">
          <nav class="govuk-breadcrumbs" aria-label="Breadcrumb">
            <ol class="govuk-breadcrumbs__list">
              <li class="govuk-breadcrumbs__list-item"><a class="govuk-breadcrumbs__link" href="/">Home</a></li>
              <li class="govuk-breadcrumbs__list-item"><a class="govuk-breadcrumbs__link" href="/styles">Styles</a></li>
              <li class="govuk-breadcrumbs__list-item">Brand and colours</li>
            </ol>
          </nav>
          <h1 class="govuk-heading-xl govuk-!-margin-top-4 govuk-!-margin-bottom-0">Brand and colours</h1>
        </div>
      </div>
    aspNet: ""
  - id: page-back-link
    title: Page masthead — with back link and H1
    previewHtml: >-
      <div class="dfe-f-masthead dfe-f-masthead--page">
        <div class="dfe-f-app-container dfe-f-app-container--wide govuk-width-container dfe-f-masthead__inner">
          <a href="/applications" class="govuk-back-link">Back to applications</a>
          <h1 class="govuk-heading-xl govuk-!-margin-top-4 govuk-!-margin-bottom-0">Application overview</h1>
        </div>
      </div>
    nunjucks: >-
      {% from "macros/masthead.njk" import dfeMasthead %}
      {{ dfeMasthead({
        variant: "page",
        containerClasses: "dfe-f-app-container dfe-f-app-container--wide govuk-width-container",
        backLinkHtml: '<a href="/applications" class="govuk-back-link">Back to applications</a>',
        title: "Application overview"
      }) }}
    html: >-
      <div class="dfe-f-masthead dfe-f-masthead--page">
        <div class="dfe-f-app-container dfe-f-app-container--wide govuk-width-container dfe-f-masthead__inner">
          <a href="/applications" class="govuk-back-link">Back to applications</a>
          <h1 class="govuk-heading-xl govuk-!-margin-top-4 govuk-!-margin-bottom-0">Application overview</h1>
        </div>
      </div>
    aspNet: ""
  - id: page-heading-only
    title: Page masthead — H1 only
    previewHtml: >-
      <div class="dfe-f-masthead dfe-f-masthead--page">
        <div class="dfe-f-app-container dfe-f-app-container--wide govuk-width-container dfe-f-masthead__inner">
          <h1 class="govuk-heading-xl govuk-!-margin-bottom-0">Application overview</h1>
        </div>
      </div>
    nunjucks: >-
      {% from "macros/masthead.njk" import dfeMasthead %}
      {{ dfeMasthead({
        variant: "page",
        containerClasses: "dfe-f-app-container dfe-f-app-container--wide govuk-width-container",
        title: "Application overview"
      }) }}
    html: >-
      <div class="dfe-f-masthead dfe-f-masthead--page">
        <div class="dfe-f-app-container dfe-f-app-container--wide govuk-width-container dfe-f-masthead__inner">
          <h1 class="govuk-heading-xl govuk-!-margin-bottom-0">Application overview</h1>
        </div>
      </div>
    aspNet: ""
---

## When to use

Use the **product** variant (`dfe-f-masthead--product`) for the main entry or campaign-style header — GOV.UK primary blue from `govuk-colour("blue")`, with inverse white text and links so contrast stays acceptable. Pair with an inverse primary button for the main call to action when you need one.

Use the **page** variant (`dfe-f-masthead--page`) under the global header or service navigation when you need a full-width strip for context:

- **Breadcrumbs and heading** — trail plus the page `h1` (typical for nested guidance or settings).
- **Back link and heading** — `govuk-back-link` plus the page `h1` (return to a parent flow such as a list).
- **Heading only** — a single `h1` when breadcrumbs or a back link live elsewhere (for example in `main`).

Background uses [surface-background](https://design-system.service.gov.uk/styles/colour/) via `govuk-functional-colour("surface-background")`; text and links follow normal GOV.UK patterns.

Optional **`containerClasses`** on the Nunjucks macro defaults to `govuk-width-container`. Use `dfe-f-app-container dfe-f-app-container--wide govuk-width-container` on the same element as `dfe-f-masthead__inner` when you want the wider (1100px) content width to match the rest of your layout.

## Sass API

Colours resolve through GOV.UK Frontend helpers — update GOV.UK when you bump `govuk-frontend`, rather than hard-coding hex values.
