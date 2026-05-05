---
title: Sub navigation
slug: sub-navigation
status: Beta
dfeVersion: "3.0.3"
govukFrontend: "6.1.0"
javascript: "No"
summary: Horizontal secondary navigation (stacked on small viewports) for moving between related pages or in-page sections.
examples:
  - id: default
    title: Sub navigation
    previewHtml: >-
      <nav class="dfe-f-sub-navigation" aria-label="Sub navigation">
        <ul class="dfe-f-sub-navigation__list">
          <li class="dfe-f-sub-navigation__item">
            <a class="dfe-f-sub-navigation__link govuk-link" href="#" aria-current="page">Nav item 1</a>
          </li>
          <li class="dfe-f-sub-navigation__item">
            <a class="dfe-f-sub-navigation__link govuk-link" href="#">Nav item 2</a>
          </li>
          <li class="dfe-f-sub-navigation__item">
            <a class="dfe-f-sub-navigation__link govuk-link" href="#">Nav item 3</a>
          </li>
        </ul>
      </nav>
    nunjucks: >-
      {% from "macros/sub-navigation.njk" import dfeSubNavigation %}
      {{ dfeSubNavigation({
        ariaLabel: "Sub navigation",
        items: [
          { text: "Nav item 1", href: "#1", current: true },
          { text: "Nav item 2", href: "#2" },
          { text: "Nav item 3", href: "#3" }
        ]
      }) }}
    html: >-
      <nav class="dfe-f-sub-navigation" aria-label="Sub navigation">
        <ul class="dfe-f-sub-navigation__list">
          <li class="dfe-f-sub-navigation__item">
            <a class="dfe-f-sub-navigation__link govuk-link" href="#1" aria-current="page">Nav item 1</a>
          </li>
          <li class="dfe-f-sub-navigation__item">
            <a class="dfe-f-sub-navigation__link govuk-link" href="#2">Nav item 2</a>
          </li>
          <li class="dfe-f-sub-navigation__item">
            <a class="dfe-f-sub-navigation__link govuk-link" href="#3">Nav item 3</a>
          </li>
        </ul>
      </nav>
    aspNet: >-
      @* Requires: @@addTagHelper *, Dfe.Frontend.AspNetCore *@
      <dfe-sub-navigation aria-label="Sub navigation">
        <dfe-sub-navigation-item href="#1" text="Nav item 1" current="true"></dfe-sub-navigation-item>
        <dfe-sub-navigation-item href="#2" text="Nav item 2"></dfe-sub-navigation-item>
        <dfe-sub-navigation-item href="#3" text="Nav item 3"></dfe-sub-navigation-item>
      </dfe-sub-navigation>
---

## When to use

Use sub navigation for **secondary navigation within a section**, such as tabs across sibling pages or anchors within one long page. For vertical section navigation in a sidebar, use [Side navigation](/components/side-navigation).

Mark the current item with `aria-current="page"` on the active link (the Nunjucks macro sets this when `current` or `active` is true on an item).

### ASP.NET Core

The RCL provides `dfe-sub-navigation` and `dfe-sub-navigation-item` tag helpers (see the **ASP.NET Core** tab). Register the assembly and add `@@addTagHelper *, Dfe.Frontend.AspNetCore` (see [ASP.NET Core](/getting-started/aspnet-core)). Use `current="true"` on the active item to set `aria-current="page"`.
