---
title: Table
slug: table
status: Beta
dfeVersion: "3.0.3"
govukFrontend: "6.1.0"
javascript: "Yes"
summary: Extends GOV.UK `govuk-table` with optional condensed styling, responsive stacked layout on small screens, sortable column headers (`aria-sort` on `<th>`) with sort icons, and optional pagination.
examples:
  - id: default
    title: Default table
    previewHtml: >-
      <div class="dfe-f-table-wrapper" data-module="dfe-f-table">
        <table class="govuk-table">
          <caption class="govuk-table__caption govuk-table__caption--m" id="dfe-table-caption-example-default">Monthly spend</caption>
          <thead class="govuk-table__head">
            <tr class="govuk-table__row">
              <th scope="col" class="govuk-table__header">Department</th>
              <th scope="col" class="govuk-table__header govuk-table__header--numeric">Amount</th>
            </tr>
          </thead>
          <tbody class="govuk-table__body">
            <tr class="govuk-table__row">
              <td class="govuk-table__cell">Education</td>
              <td class="govuk-table__cell govuk-table__cell--numeric">£2.4m</td>
            </tr>
            <tr class="govuk-table__row">
              <td class="govuk-table__cell">Operations</td>
              <td class="govuk-table__cell govuk-table__cell--numeric">£890k</td>
            </tr>
          </tbody>
        </table>
      </div>
    nunjucks: >-
      {% from "macros/table.njk" import dfeTable %}
      {{ dfeTable({
        caption: "Monthly spend",
        captionId: "dfe-table-caption-example-default",
        head: [
          { text: "Department" },
          { text: "Amount", numeric: true }
        ],
        rows: [
          [{ text: "Education" }, { text: "£2.4m" }],
          [{ text: "Operations" }, { text: "£890k" }]
        ]
      }) }}
    html: >-
      <div class="dfe-f-table-wrapper" data-module="dfe-f-table">
        <table class="govuk-table">
          <caption class="govuk-table__caption govuk-table__caption--m">Monthly spend</caption>
          <thead class="govuk-table__head">
            <tr class="govuk-table__row">
              <th scope="col" class="govuk-table__header">Department</th>
              <th scope="col" class="govuk-table__header govuk-table__header--numeric">Amount</th>
            </tr>
          </thead>
          <tbody class="govuk-table__body">
            <tr class="govuk-table__row">
              <td class="govuk-table__cell">Education</td>
              <td class="govuk-table__cell govuk-table__cell--numeric">£2.4m</td>
            </tr>
          </tbody>
        </table>
      </div>
    aspNet: >-
      <!-- Use HTML or Nunjucks until a table tag helper ships in the RCL. -->

  - id: sortable
    title: Sortable columns
    previewHtml: >-
      <div class="dfe-f-table-wrapper" data-module="dfe-f-table">
        <div class="govuk-visually-hidden" aria-live="polite" data-dfe-table-sort-live></div>
        <table class="govuk-table">
          <caption class="govuk-table__caption govuk-table__caption--m" id="dfe-table-caption-sortable">Projects</caption>
          <thead class="govuk-table__head">
            <tr class="govuk-table__row">
              <th scope="col" class="govuk-table__header" aria-sort="none">
                <button type="button" class="dfe-f-table-sort-button">Name</button>
              </th>
              <th scope="col" class="govuk-table__header" aria-sort="none">
                <button type="button" class="dfe-f-table-sort-button">Phase</button>
              </th>
            </tr>
          </thead>
          <tbody class="govuk-table__body">
            <tr class="govuk-table__row">
              <td class="govuk-table__cell">Zebra discovery</td>
              <td class="govuk-table__cell">Alpha</td>
            </tr>
            <tr class="govuk-table__row">
              <td class="govuk-table__cell">Apply for funding</td>
              <td class="govuk-table__cell">Beta</td>
            </tr>
            <tr class="govuk-table__row">
              <td class="govuk-table__cell">Atlas reporting</td>
              <td class="govuk-table__cell">Live</td>
            </tr>
          </tbody>
        </table>
      </div>
    nunjucks: >-
      {% from "macros/table.njk" import dfeTable %}
      {{ dfeTable({
        caption: "Projects",
        captionId: "dfe-table-caption-sortable",
        sortable: true,
        head: [
          { text: "Name", sortable: true },
          { text: "Phase", sortable: true }
        ],
        rows: [
          [{ text: "Zebra discovery" }, { text: "Alpha" }],
          [{ text: "Apply for funding" }, { text: "Beta" }],
          [{ text: "Atlas reporting" }, { text: "Live" }]
        ]
      }) }}
    html: >-
      <div class="dfe-f-table-wrapper" data-module="dfe-f-table">
        <div class="govuk-visually-hidden" aria-live="polite" data-dfe-table-sort-live></div>
        <table class="govuk-table">
          <caption class="govuk-table__caption govuk-table__caption--m">Projects</caption>
          <thead class="govuk-table__head">
            <tr class="govuk-table__row">
              <th scope="col" class="govuk-table__header" aria-sort="none">
                <button type="button" class="dfe-f-table-sort-button">Name</button>
              </th>
              <th scope="col" class="govuk-table__header" aria-sort="none">
                <button type="button" class="dfe-f-table-sort-button">Phase</button>
              </th>
            </tr>
          </thead>
          <tbody class="govuk-table__body">
            <tr class="govuk-table__row">
              <td class="govuk-table__cell">Apply for funding</td>
              <td class="govuk-table__cell">Beta</td>
            </tr>
          </tbody>
        </table>
      </div>
    aspNet: >-
      <!-- Table tag helper not in the ASP.NET Core RCL yet — use HTML or Nunjucks. -->

  - id: condensed
    title: Condensed table
    previewHtml: >-
      <div class="dfe-f-table-wrapper" data-module="dfe-f-table">
        <table class="govuk-table govuk-table--small-text-until-tablet dfe-f-table--condensed">
          <caption class="govuk-table__caption govuk-table__caption--m" id="dfe-table-caption-condensed">Usage limits</caption>
          <thead class="govuk-table__head">
            <tr class="govuk-table__row">
              <th scope="col" class="govuk-table__header">Tier</th>
              <th scope="col" class="govuk-table__header govuk-table__header--numeric">Requests (per day)</th>
            </tr>
          </thead>
          <tbody class="govuk-table__body">
            <tr class="govuk-table__row">
              <td class="govuk-table__cell">Standard</td>
              <td class="govuk-table__cell govuk-table__cell--numeric">10,000</td>
            </tr>
            <tr class="govuk-table__row">
              <td class="govuk-table__cell">Premium</td>
              <td class="govuk-table__cell govuk-table__cell--numeric">100,000</td>
            </tr>
          </tbody>
        </table>
      </div>
    nunjucks: >-
      {% from "macros/table.njk" import dfeTable %}
      {{ dfeTable({
        caption: "Usage limits",
        captionId: "dfe-table-caption-condensed",
        condensed: true,
        head: [
          { text: "Tier" },
          { text: "Requests (per day)", numeric: true }
        ],
        rows: [
          [{ text: "Standard" }, { text: "10,000" }],
          [{ text: "Premium" }, { text: "100,000" }]
        ]
      }) }}
    html: >-
      <div class="dfe-f-table-wrapper" data-module="dfe-f-table">
        <table class="govuk-table govuk-table--small-text-until-tablet dfe-f-table--condensed">
          <caption class="govuk-table__caption govuk-table__caption--m">Usage limits</caption>
          <thead class="govuk-table__head">
            <tr class="govuk-table__row">
              <th scope="col" class="govuk-table__header">Tier</th>
              <th scope="col" class="govuk-table__header govuk-table__header--numeric">Requests (per day)</th>
            </tr>
          </thead>
          <tbody class="govuk-table__body">
            <tr class="govuk-table__row">
              <td class="govuk-table__cell">Standard</td>
              <td class="govuk-table__cell govuk-table__cell--numeric">10,000</td>
            </tr>
          </tbody>
        </table>
      </div>
    aspNet: >-
      <!-- Use HTML or Nunjucks. -->

  - id: responsive-stacked
    title: Responsive (stacked on small screens)
    previewHtml: >-
      <div class="dfe-f-table-wrapper dfe-f-table-wrapper--stacked" data-module="dfe-f-table">
        <table class="govuk-table">
          <caption class="govuk-table__caption govuk-table__caption--m" id="dfe-table-caption-stacked">Team members</caption>
          <thead class="govuk-table__head">
            <tr class="govuk-table__row">
              <th scope="col" class="govuk-table__header">Name</th>
              <th scope="col" class="govuk-table__header">Role</th>
              <th scope="col" class="govuk-table__header">Location</th>
            </tr>
          </thead>
          <tbody class="govuk-table__body">
            <tr class="govuk-table__row">
              <td class="govuk-table__cell" data-label="Name">Alex Kumar</td>
              <td class="govuk-table__cell" data-label="Role">Delivery manager</td>
              <td class="govuk-table__cell" data-label="Location">Manchester</td>
            </tr>
            <tr class="govuk-table__row">
              <td class="govuk-table__cell" data-label="Name">Sam Taylor</td>
              <td class="govuk-table__cell" data-label="Role">Developer</td>
              <td class="govuk-table__cell" data-label="Location">Leeds</td>
            </tr>
          </tbody>
        </table>
      </div>
    nunjucks: >-
      {% from "macros/table.njk" import dfeTable %}
      {{ dfeTable({
        caption: "Team members",
        captionId: "dfe-table-caption-stacked",
        responsive: true,
        head: [
          { text: "Name" },
          { text: "Role" },
          { text: "Location" }
        ],
        rows: [
          [{ text: "Alex Kumar" }, { text: "Delivery manager" }, { text: "Manchester" }],
          [{ text: "Sam Taylor" }, { text: "Developer" }, { text: "Leeds" }]
        ]
      }) }}
    html: >-
      <div class="dfe-f-table-wrapper dfe-f-table-wrapper--stacked" data-module="dfe-f-table">
        <table class="govuk-table">
          <caption class="govuk-table__caption govuk-table__caption--m">Team members</caption>
          <thead class="govuk-table__head">
            <tr class="govuk-table__row">
              <th scope="col" class="govuk-table__header">Name</th>
              <th scope="col" class="govuk-table__header">Role</th>
              <th scope="col" class="govuk-table__header">Location</th>
            </tr>
          </thead>
          <tbody class="govuk-table__body">
            <tr class="govuk-table__row">
              <td class="govuk-table__cell" data-label="Name">Alex Kumar</td>
              <td class="govuk-table__cell" data-label="Role">Delivery manager</td>
              <td class="govuk-table__cell" data-label="Location">Manchester</td>
            </tr>
          </tbody>
        </table>
      </div>
    aspNet: >-
      <!-- Use HTML or Nunjucks. -->

  - id: row-headers
    title: First column as row header
    previewHtml: >-
      <div class="dfe-f-table-wrapper dfe-f-table-wrapper--stacked" data-module="dfe-f-table">
        <table class="govuk-table">
          <caption class="govuk-table__caption govuk-table__caption--m" id="dfe-table-caption-rowhdr">Outcomes by region</caption>
          <thead class="govuk-table__head">
            <tr class="govuk-table__row">
              <th scope="col" class="govuk-table__header">Region</th>
              <th scope="col" class="govuk-table__header govuk-table__header--numeric">Met</th>
              <th scope="col" class="govuk-table__header govuk-table__header--numeric">Not met</th>
            </tr>
          </thead>
          <tbody class="govuk-table__body">
            <tr class="govuk-table__row">
              <th scope="row" class="govuk-table__header" data-label="Region">London</th>
              <td class="govuk-table__cell govuk-table__cell--numeric" data-label="Met">92%</td>
              <td class="govuk-table__cell govuk-table__cell--numeric" data-label="Not met">8%</td>
            </tr>
            <tr class="govuk-table__row">
              <th scope="row" class="govuk-table__header" data-label="Region">Scotland</th>
              <td class="govuk-table__cell govuk-table__cell--numeric" data-label="Met">88%</td>
              <td class="govuk-table__cell govuk-table__cell--numeric" data-label="Not met">12%</td>
            </tr>
          </tbody>
        </table>
      </div>
    nunjucks: >-
      {% from "macros/table.njk" import dfeTable %}
      {{ dfeTable({
        caption: "Outcomes by region",
        captionId: "dfe-table-caption-rowhdr",
        firstCellIsHeader: true,
        responsive: true,
        head: [
          { text: "Region" },
          { text: "Met", numeric: true },
          { text: "Not met", numeric: true }
        ],
        rows: [
          [{ text: "London" }, { text: "92%" }, { text: "8%" }],
          [{ text: "Scotland" }, { text: "88%" }, { text: "12%" }]
        ]
      }) }}
    html: >-
      <div class="dfe-f-table-wrapper dfe-f-table-wrapper--stacked" data-module="dfe-f-table">
        <table class="govuk-table">
          <caption class="govuk-table__caption govuk-table__caption--m">Outcomes by region</caption>
          <thead class="govuk-table__head">
            <tr class="govuk-table__row">
              <th scope="col" class="govuk-table__header">Region</th>
              <th scope="col" class="govuk-table__header govuk-table__header--numeric">Met</th>
              <th scope="col" class="govuk-table__header govuk-table__header--numeric">Not met</th>
            </tr>
          </thead>
          <tbody class="govuk-table__body">
            <tr class="govuk-table__row">
              <th scope="row" class="govuk-table__header" data-label="Region">London</th>
              <td class="govuk-table__cell govuk-table__cell--numeric" data-label="Met">92%</td>
              <td class="govuk-table__cell govuk-table__cell--numeric" data-label="Not met">8%</td>
            </tr>
          </tbody>
        </table>
      </div>
    aspNet: >-
      <!-- Use HTML or Nunjucks. -->
---

## When to use

Use for two-dimensional data. Turn on **sortable** when users need to reorder rows in the browser (sort controls show **icons** for unsorted, ascending and descending states). Use **condensed** for dense dashboards. Use **responsive** stacked layout when labels should appear beside each value on small screens. Wide tables still scroll horizontally inside `dfe-f-table-wrapper` when needed.

## Nunjucks options

| Behaviour | Parameter |
| --- | --- |
| Condensed padding and smaller body text until tablet | `condensed: true` |
| Stacked rows below tablet (`data-label` from `head`) | `responsive: true` or `responsive: 'stacked'` |
| Sortable columns | `sortable: true` and `sortable: true` on each `head` cell that sorts |
| Default sort when the page loads | `defaultSort: 'ascending'` \| `'descending'` \| `'none'` on a sortable `head` cell |
| Row headers in the first column | `firstCellIsHeader: true` |
| Right-align a numeric column | `numeric: true` on the `head` cell (and optionally override per body cell) |

## JavaScript

The wrapper must use `data-module="dfe-f-table"`. Initialise with `initAll()` from `@dfedigital/dfe-frontend` (or call `initSortableTable` on the `<table>`). Sorting updates `aria-sort` on the `<th>`, synchronises other columns to `none`, and announces changes via a visually hidden live region when `sortable` is true.

## HTML notes

- Sortable headers use a `<button class="dfe-f-table-sort-button">` inside the `<th>`; **`aria-sort`** lives on the `<th>` (not the button). Icons after the label come from CSS (`::after`) for **`none`**, **ascending**, and **descending**.
- Stacked responsive layout relies on **`data-label`** matching each column caption; the macro sets this from `head` when `responsive` is stacked.
