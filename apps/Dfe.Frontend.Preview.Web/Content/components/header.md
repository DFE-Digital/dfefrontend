---
title: Header
slug: header
status: Beta
dfeVersion: "3.0.3"
govukFrontend: "6.1.0"
javascript: "No"
summary: Department for Education header with optional service name, service navigation links, and optional search region.
examples:
  - id: header-only
    title: Header (only)
    previewHtml: >-
      <header class="govuk-header dfe-f-header" role="banner" data-module="govuk-header">
        <div class="govuk-header__container govuk-width-container">
          <div class="govuk-header__logo">
            <a href="/" class="govuk-header__homepage-link govuk-header__link govuk-header__link--homepage">
              <img src="/_content/DfEDigital.Frontend.AspNetCore/dfe/dfe-logo-white.png" alt="Department for Education" class="govuk-header__logotype dfe-f-header__logo-img" decoding="async" />
            </a>
          </div>
        </div>
      </header>
    nunjucks: >-
      {% from "macros/header.njk" import dfeHeader %}
      {{ dfeHeader({}) }}
    html: >-
      <header class="govuk-header dfe-f-header" role="banner" data-module="govuk-header">
        <div class="govuk-header__container govuk-width-container">
          <div class="govuk-header__logo">
            <a href="/" class="govuk-header__homepage-link govuk-header__link govuk-header__link--homepage">
              <img src="/_content/DfEDigital.Frontend.AspNetCore/dfe/dfe-logo-white.png" alt="Department for Education" class="govuk-header__logotype dfe-f-header__logo-img" decoding="async" />
            </a>
          </div>
        </div>
      </header>
    aspNet: >-
      <!-- Header tag helper not in the ASP.NET Core RCL yet — use HTML or Nunjucks. -->
  - id: with-service-navigation
    title: Header with service nav (and service name)
    previewHtml: >-
      <header class="govuk-header dfe-f-header" role="banner" data-module="govuk-header">
        <div class="govuk-header__container govuk-width-container">
          <div class="govuk-header__logo">
            <a href="/" class="govuk-header__homepage-link govuk-header__link govuk-header__link--homepage">
              <img src="/_content/DfEDigital.Frontend.AspNetCore/dfe/dfe-logo-white.png" alt="Department for Education" class="govuk-header__logotype" decoding="async" />
            </a>
          </div>
        </div>
        <div class="dfe-f-header__service-nav">
          <section aria-label="Service information" class="govuk-service-navigation" data-module="govuk-service-navigation">
            <div class="govuk-width-container">
              <div class="govuk-service-navigation__container">
                <span class="govuk-service-navigation__service-name">
                  <a href="/app" class="govuk-service-navigation__link">My service</a>
                </span>
                <nav aria-label="Menu" class="govuk-service-navigation__wrapper">
                  <button type="button" class="govuk-service-navigation__toggle govuk-js-service-navigation-toggle" aria-controls="dfe-header-navigation" hidden aria-hidden="true">Menu</button>
                  <ul class="govuk-service-navigation__list" id="dfe-header-navigation">
                    <li class="govuk-service-navigation__item govuk-service-navigation__item--active">
                      <a class="govuk-service-navigation__link" href="#" aria-current="true"><strong class="govuk-service-navigation__active-fallback">Dashboard</strong></a>
                    </li>
                    <li class="govuk-service-navigation__item">
                      <a class="govuk-service-navigation__link" href="#">Products</a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </section>
        </div>
      </header>
    nunjucks: >-
      {% from "macros/header.njk" import dfeHeader %}
      {{ dfeHeader({
        serviceName: "My service",
        serviceUrl: "/app",
        navigation: [
          { text: "Dashboard", href: "#", active: true },
          { text: "Products", href: "#" }
        ]
      }) }}
    html: >-
      <header class="govuk-header dfe-f-header" role="banner" data-module="govuk-header">
        <div class="govuk-header__container govuk-width-container">
          <div class="govuk-header__logo">
            <a href="/" class="govuk-header__homepage-link govuk-header__link govuk-header__link--homepage">
              <img src="/_content/DfEDigital.Frontend.AspNetCore/dfe/dfe-logo-white.png" alt="Department for Education" class="govuk-header__logotype" decoding="async" />
            </a>
          </div>
        </div>
        <div class="dfe-f-header__service-nav">
          <section aria-label="Service information" class="govuk-service-navigation" data-module="govuk-service-navigation">
            <div class="govuk-width-container">
              <div class="govuk-service-navigation__container">
                <span class="govuk-service-navigation__service-name">
                  <a href="/app" class="govuk-service-navigation__link">My service</a>
                </span>
                <nav aria-label="Menu" class="govuk-service-navigation__wrapper">
                  <button type="button" class="govuk-service-navigation__toggle govuk-js-service-navigation-toggle" aria-controls="dfe-header-navigation" hidden aria-hidden="true">Menu</button>
                  <ul class="govuk-service-navigation__list" id="dfe-header-navigation">
                    <li class="govuk-service-navigation__item govuk-service-navigation__item--active">
                      <a class="govuk-service-navigation__link" href="#" aria-current="true"><strong class="govuk-service-navigation__active-fallback">Dashboard</strong></a>
                    </li>
                    <li class="govuk-service-navigation__item">
                      <a class="govuk-service-navigation__link" href="#">Products</a>
                    </li>
                  </ul>
                </nav>
              </div>
            </div>
          </section>
        </div>
      </header>
    aspNet: >-
      <!-- Header tag helper not in the ASP.NET Core RCL yet — use HTML or Nunjucks. -->
---

## When to use

Use as the primary masthead for DfE-branded services built on GOV.UK Frontend header patterns.
