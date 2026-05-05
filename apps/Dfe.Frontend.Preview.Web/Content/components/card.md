---
title: Card
slug: card
status: Beta
dfeVersion: "3.0.3"
govukFrontend: "6.1.0"
javascript: Optional
summary: Use the card to give users a short summary of a service area with an optional link, optional image, or as a group in a grid.
examples:
  - id: default
    title: Default card with link
    previewHtml: >-
      <article class="dfe-f-card">
        <div class="dfe-f-card__content">
          <h2 class="govuk-heading-m dfe-f-card__heading">
            <a class="govuk-link dfe-f-card__link" href="#">Services</a>
          </h2>
          <p class="govuk-body dfe-f-card__description">Plan and manage delivery for your users.</p>
        </div>
      </article>
    nunjucks: >-
      {% from "macros/card.njk" import dfeCard %}
      {{ dfeCard({
        heading: "Services",
        headingLevel: 2,
        text: "Plan and manage delivery for your users.",
        href: "/services"
      }) }}
    html: >-
      <article class="dfe-f-card">
        <div class="dfe-f-card__content">
          <h2 class="govuk-heading-m dfe-f-card__heading">
            <a class="govuk-link dfe-f-card__link" href="/services">Services</a>
          </h2>
          <p class="govuk-body dfe-f-card__description">Plan and manage delivery for your users.</p>
        </div>
      </article>
    aspNet: >-
      <dfe-card heading="Services"
                heading-level="2"
                href="/services"
                text="Plan and manage delivery for your users."></dfe-card>

  - id: with-image
    title: Card with image
    previewHtml: >-
      <article class="dfe-f-card dfe-f-card--media">
        <div class="dfe-f-card__media">
          <img src="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='360'%3E%3Crect fill='%23f3f2f1' width='100%25' height='100%25'/%3E%3Ctext x='50%25' y='50%25' dominant-baseline='middle' text-anchor='middle' fill='%23505a5f' font-family='sans-serif' font-size='24'%3EExample image%3C/text%3E%3C/svg%3E" alt="" decoding="async" />
        </div>
        <div class="dfe-f-card__inner">
          <header class="dfe-f-card__header">
            <h2 class="govuk-heading-m dfe-f-card__heading">
              <a class="govuk-link dfe-f-card__link" href="#">Related guidance</a>
            </h2>
          </header>
          <p class="dfe-f-card__body govuk-body">Use an image to support recognition or set context for the linked content.</p>
        </div>
      </article>
    nunjucks: >-
      {% from "macros/card.njk" import dfeCard %}
      {{ dfeCard({
        heading: "Related guidance",
        headingLevel: 2,
        href: "/guidance/example",
        text: "Use an image to support recognition or set context for the linked content.",
        image: {
          src: "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='800' height='360'%3E%3Crect fill='%23f3f2f1' width='100%25' height='100%25'/%3E%3C/svg%3E",
          alt: "",
          loading: "lazy"
        }
      }) }}
    html: >-
      <article class="dfe-f-card dfe-f-card--media">
        <div class="dfe-f-card__media">
          <img src="/your-image.jpg" alt="Describe what the image shows for users who cannot see it." decoding="async" loading="lazy" />
        </div>
        <div class="dfe-f-card__inner">
          <header class="dfe-f-card__header">
            <h2 class="govuk-heading-m dfe-f-card__heading">
              <a class="govuk-link dfe-f-card__link" href="/guidance/example">Related guidance</a>
            </h2>
          </header>
          <p class="dfe-f-card__body govuk-body">Supporting text for this card.</p>
        </div>
      </article>
    aspNet: >-
      <!-- Image cards: use HTML/Nunjucks until dfe-card supports image attributes. -->

  - id: card-group
    title: Card group (equal height)
    previewHtml: >-
      <div class="govuk-grid-row dfe-f-grid-row--equal-height">
        <div class="govuk-grid-column-one-third govuk-!-margin-bottom-4">
          <article class="dfe-f-card">
            <div class="dfe-f-card__inner">
              <header class="dfe-f-card__header">
                <h3 class="govuk-heading-m dfe-f-card__heading"><a class="govuk-link dfe-f-card__link" href="#">Policies</a></h3>
              </header>
              <p class="dfe-f-card__body govuk-body">National policies and standards.</p>
            </div>
          </article>
        </div>
        <div class="govuk-grid-column-one-third govuk-!-margin-bottom-4">
          <article class="dfe-f-card">
            <div class="dfe-f-card__inner">
              <header class="dfe-f-card__header">
                <h3 class="govuk-heading-m dfe-f-card__heading"><a class="govuk-link dfe-f-card__link" href="#">Funding</a></h3>
              </header>
              <p class="dfe-f-card__body govuk-body">How funding is allocated and reported for schools and trusts.</p>
            </div>
          </article>
        </div>
        <div class="govuk-grid-column-one-third govuk-!-margin-bottom-4">
          <article class="dfe-f-card">
            <div class="dfe-f-card__inner">
              <header class="dfe-f-card__header">
                <h3 class="govuk-heading-m dfe-f-card__heading"><a class="govuk-link dfe-f-card__link" href="#">Support</a></h3>
              </header>
              <p class="dfe-f-card__body govuk-body">Help for administrators.</p>
            </div>
          </article>
        </div>
      </div>
    nunjucks: >-
      {% from "macros/card.njk" import dfeCard %}
      <div class="govuk-grid-row dfe-f-grid-row--equal-height">
        <div class="govuk-grid-column-one-third govuk-!-margin-bottom-4">
          {{ dfeCard({ heading: "Policies", headingLevel: 3, href: "/policies", text: "National policies and standards." }) }}
        </div>
        <div class="govuk-grid-column-one-third govuk-!-margin-bottom-4">
          {{ dfeCard({ heading: "Funding", headingLevel: 3, href: "/funding", text: "How funding is allocated and reported for schools and trusts." }) }}
        </div>
        <div class="govuk-grid-column-one-third govuk-!-margin-bottom-4">
          {{ dfeCard({ heading: "Support", headingLevel: 3, href: "/support", text: "Help for administrators." }) }}
        </div>
      </div>
    html: >-
      <div class="govuk-grid-row dfe-f-grid-row--equal-height">
        <div class="govuk-grid-column-one-third govuk-!-margin-bottom-4">
          <article class="dfe-f-card">
            <div class="dfe-f-card__inner">
              <header class="dfe-f-card__header">
                <h3 class="govuk-heading-m dfe-f-card__heading"><a class="govuk-link dfe-f-card__link" href="/policies">Policies</a></h3>
              </header>
              <p class="dfe-f-card__body govuk-body">National policies and standards.</p>
            </div>
          </article>
        </div>
        <div class="govuk-grid-column-one-third govuk-!-margin-bottom-4">
          <article class="dfe-f-card">
            <div class="dfe-f-card__inner">
              <header class="dfe-f-card__header">
                <h3 class="govuk-heading-m dfe-f-card__heading"><a class="govuk-link dfe-f-card__link" href="/funding">Funding</a></h3>
              </header>
              <p class="dfe-f-card__body govuk-body">How funding is allocated and reported for schools and trusts.</p>
            </div>
          </article>
        </div>
        <div class="govuk-grid-column-one-third govuk-!-margin-bottom-4">
          <article class="dfe-f-card">
            <div class="dfe-f-card__inner">
              <header class="dfe-f-card__header">
                <h3 class="govuk-heading-m dfe-f-card__heading"><a class="govuk-link dfe-f-card__link" href="/support">Support</a></h3>
              </header>
              <p class="dfe-f-card__body govuk-body">Help for administrators.</p>
            </div>
          </article>
        </div>
      </div>
    aspNet: >-
      <div class="govuk-grid-row dfe-f-grid-row--equal-height">
        <div class="govuk-grid-column-one-third govuk-!-margin-bottom-4">
          <dfe-card heading="Policies" heading-level="3" href="/policies" text="National policies and standards."></dfe-card>
        </div>
        <div class="govuk-grid-column-one-third govuk-!-margin-bottom-4">
          <dfe-card heading="Funding" heading-level="3" href="/funding" text="How funding is allocated and reported for schools and trusts."></dfe-card>
        </div>
        <div class="govuk-grid-column-one-third govuk-!-margin-bottom-4">
          <dfe-card heading="Support" heading-level="3" href="/support" text="Help for administrators."></dfe-card>
        </div>
      </div>
---

## When to use

Use this pattern to signpost users to a related service or area.

## When not to use

Do not use the card where users need to complete a linear step-by-step transaction — use task list or question patterns instead.

## Options

- **Link**: pass `href` (Nunjucks / macro) or use the `dfe-f-card__link` pattern in HTML.
- **Image**: pass `image: { src, alt, loading }` to the macro. The root element gets `dfe-f-card--media` and a `dfe-f-card__media` block is rendered above the inner content.
- **Horizontal image layout**: add class `dfe-f-card--horizontal` on the card for a side‑by‑side image and body from the tablet breakpoint up.
- **Card group**: place cards in a GOV.UK grid row and add **`dfe-f-grid-row--equal-height`** to the row so columns stretch and cards fill the column height evenly.
