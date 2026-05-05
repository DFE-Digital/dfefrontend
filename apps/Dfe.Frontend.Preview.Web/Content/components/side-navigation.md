---
title: Side navigation
slug: side-navigation
status: Beta
dfeVersion: "3.0.3"
govukFrontend: "6.1.0"
javascript: "Yes"
summary: Vertical section navigation with a collapsible panel on small viewports. Pair with the sticky utility for long pages, and optional scroll tracking to highlight the section in view.
examples:
  - id: default
    title: Section navigation
    previewHtml: >-
      <nav class="dfe-f-side-navigation" aria-label="Section navigation" data-module="dfe-f-side-navigation">
        <button type="button" class="dfe-f-side-navigation__toggle" aria-controls="dfe-side-nav-example-default" aria-expanded="false">Section navigation</button>
        <ul id="dfe-side-nav-example-default" class="dfe-f-side-navigation__list" hidden>
          <li class="dfe-f-side-navigation__item dfe-f-side-navigation__item--current">
            <a class="dfe-f-side-navigation__link govuk-link govuk-link--no-visited-state govuk-link--no-underline" href="#" aria-current="page">Overview</a>
          </li>
          <li class="dfe-f-side-navigation__item">
            <a class="dfe-f-side-navigation__link govuk-link govuk-link--no-visited-state govuk-link--no-underline" href="#">Details</a>
          </li>
        </ul>
      </nav>
    nunjucks: >-
      {% from "macros/side-navigation.njk" import dfeSideNavigation %}
      {{ dfeSideNavigation({
        ariaLabel: "Section navigation",
        toggleLabel: "Section navigation",
        panelId: "dfe-side-nav-example-default",
        items: [
          { text: "Overview", href: "#", current: true },
          { text: "Details", href: "#" }
        ]
      }) }}
    html: >-
      <nav class="dfe-f-side-navigation" aria-label="Section navigation" data-module="dfe-f-side-navigation">
        <button type="button" class="dfe-f-side-navigation__toggle" aria-controls="dfe-side-nav-example-default" aria-expanded="false">Section navigation</button>
        <ul id="dfe-side-nav-example-default" class="dfe-f-side-navigation__list" hidden>
          <li class="dfe-f-side-navigation__item dfe-f-side-navigation__item--current">
            <a class="dfe-f-side-navigation__link govuk-link govuk-link--no-visited-state govuk-link--no-underline" href="#" aria-current="page">Overview</a>
          </li>
          <li class="dfe-f-side-navigation__item">
            <a class="dfe-f-side-navigation__link govuk-link govuk-link--no-visited-state govuk-link--no-underline" href="#">Details</a>
          </li>
        </ul>
      </nav>
    aspNet: >-
      <!-- Side navigation tag helper not in the ASP.NET Core RCL yet — use HTML or Nunjucks. -->
  - id: sticky
    title: Sticky aside (with utility class)
    previewHtml: >-
      <nav class="dfe-f-side-navigation dfe-f-u-sticky" style="--dfe-f-sticky-top: 0.5rem" aria-label="In this section" data-module="dfe-f-side-navigation">
        <ul class="dfe-f-side-navigation__list" id="dfe-side-nav-example-sticky">
          <li class="dfe-f-side-navigation__item dfe-f-side-navigation__item--current">
            <a class="dfe-f-side-navigation__link govuk-link govuk-link--no-visited-state govuk-link--no-underline" href="#" aria-current="page">Overview</a>
          </li>
          <li class="dfe-f-side-navigation__item">
            <a class="dfe-f-side-navigation__link govuk-link govuk-link--no-visited-state govuk-link--no-underline" href="#">Details</a>
          </li>
        </ul>
      </nav>
    nunjucks: >-
      {% from "macros/side-navigation.njk" import dfeSideNavigation %}
      {{ dfeSideNavigation({
        ariaLabel: "In this section",
        classes: "dfe-f-u-sticky",
        panelId: "dfe-side-nav-example-sticky",
        items: [
          { text: "Overview", href: "#", current: true },
          { text: "Details", href: "#" }
        ]
      }) }}
    html: >-
      <nav class="dfe-f-side-navigation dfe-f-u-sticky" style="--dfe-f-sticky-top: 0.5rem" aria-label="In this section" data-module="dfe-f-side-navigation">
        <ul class="dfe-f-side-navigation__list" id="dfe-side-nav-example-sticky">
          <li class="dfe-f-side-navigation__item dfe-f-side-navigation__item--current">
            <a class="dfe-f-side-navigation__link govuk-link govuk-link--no-visited-state govuk-link--no-underline" href="#" aria-current="page">Overview</a>
          </li>
          <li class="dfe-f-side-navigation__item">
            <a class="dfe-f-side-navigation__link govuk-link govuk-link--no-visited-state govuk-link--no-underline" href="#">Details</a>
          </li>
        </ul>
      </nav>
    aspNet: >-
      <!-- Use class dfe-f-u-sticky on the nav (or a wrapper). Set --dfe-f-sticky-top for a fixed header offset. -->
  - id: scroll-tracking
    title: Scroll tracking (in-page sections)
    previewHtml: >-
      <nav class="dfe-f-side-navigation" aria-label="On this page" data-module="dfe-f-side-navigation" data-dfe-side-navigation-track-scroll>
        <ul class="dfe-f-side-navigation__list" id="dfe-side-nav-example-scroll">
          <li class="dfe-f-side-navigation__item dfe-f-side-navigation__item--current">
            <a class="dfe-f-side-navigation__link govuk-link govuk-link--no-visited-state govuk-link--no-underline" href="#section-a">Section A</a>
          </li>
          <li class="dfe-f-side-navigation__item">
            <a class="dfe-f-side-navigation__link govuk-link govuk-link--no-visited-state govuk-link--no-underline" href="#section-b">Section B</a>
          </li>
        </ul>
      </nav>
    nunjucks: >-
      {% from "macros/side-navigation.njk" import dfeSideNavigation %}
      {{ dfeSideNavigation({
        ariaLabel: "On this page",
        panelId: "dfe-side-nav-example-scroll",
        trackScroll: true,
        items: [
          { text: "Section A", href: "#section-a", current: true },
          { text: "Section B", href: "#section-b" }
        ]
      }) }}
    html: >-
      <nav class="dfe-f-side-navigation" aria-label="On this page" data-module="dfe-f-side-navigation" data-dfe-side-navigation-track-scroll>
        <ul class="dfe-f-side-navigation__list" id="dfe-side-nav-example-scroll">
          <li class="dfe-f-side-navigation__item dfe-f-side-navigation__item--current">
            <a class="dfe-f-side-navigation__link govuk-link govuk-link--no-visited-state govuk-link--no-underline" href="#section-a">Section A</a>
          </li>
          <li class="dfe-f-side-navigation__item">
            <a class="dfe-f-side-navigation__link govuk-link govuk-link--no-visited-state govuk-link--no-underline" href="#section-b">Section B</a>
          </li>
        </ul>
      </nav>
    aspNet: >-
      <!-- Set data-dfe-side-navigation-track-scroll on the nav (or trackScroll in Nunjucks). Anchor hrefs must match in-page section ids. -->
---

## JavaScript

Toggle behaviour is provided by `dfe-f-side-navigation` in `initAll()`.

### Sticky aside

Use the **`dfe-f-u-sticky`** utility (see [Utilities](/styles/utilities)) on the `nav` or a wrapping element so the nav stays visible while the main column scrolls. Set **`--dfe-f-sticky-top`** (for example `5rem`) when a fixed header would otherwise overlap the nav.

### Scroll tracking

Add **`data-dfe-side-navigation-track-scroll`** to the nav (or pass **`trackScroll: true`** in Nunjucks) when links point to in-page anchors. The script updates the current item based on which section is in view. Section headings need `id` attributes matching the link `href` fragments.
