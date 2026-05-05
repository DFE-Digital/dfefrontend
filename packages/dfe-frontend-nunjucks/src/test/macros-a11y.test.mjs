import { describe, it, expect } from 'vitest'
import nunjucks from 'nunjucks'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import { runAxeOnHtml, formatViolations } from '../../../dfe-frontend/src/test/axe.mjs'

const __dirname = dirname(fileURLToPath(import.meta.url))
const dfeRoot = join(__dirname, '../dfe')

const env = nunjucks.configure(dfeRoot, {
  autoescape: true,
  trimBlocks: true,
  lstripBlocks: true,
  noCache: true
})

function render(fragment) {
  return env.renderString(fragment).trim()
}

describe('Nunjucks macros — axe structural checks', () => {
  it('dfeCard', async () => {
    const html = render(`
      {% from "macros/card.njk" import dfeCard %}
      {{ dfeCard({ heading: "Services", headingLevel: 2, text: "Plan and manage.", href: "/svc" }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeStatCard', async () => {
    const html = render(`
      {% from "macros/stat-card.njk" import dfeStatCard %}
      {{ dfeStatCard({ label: "Open", value: "12" }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeTable', async () => {
    const html = render(`
      {% from "macros/table.njk" import dfeTable %}
      {{ dfeTable({
        caption: "Services",
        firstCellIsHeader: true,
        head: [{ text: "Name" }, { text: "Status" }],
        rows: [[{ text: "Apply" }, { text: "Live" }]],
        responsive: true
      }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeTable — condensed and sortable', async () => {
    const html = render(`
      {% from "macros/table.njk" import dfeTable %}
      {{ dfeTable({
        caption: "Sortable list",
        head: [{ text: "Title", sortable: true }, { text: "Count", numeric: true, sortable: true }],
        rows: [[{ text: "Beta" }, { text: "20" }], [{ text: "Alpha" }, { text: "3" }]],
        condensed: true,
        sortable: true
      }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeToggle', async () => {
    const html = render(`
      {% from "macros/toggle.njk" import dfeToggle %}
      {{ dfeToggle({ id: "toggle-a11y", title: "Details", text: "Supporting text." }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeToggleGroup', async () => {
    const html = render(`
      {% from "macros/toggle.njk" import dfeToggleGroup %}
      {{ dfeToggleGroup({ toggles: [
        { id: "tg1", title: "First", text: "Content one." },
        { id: "tg2", title: "Second", text: "Content two." }
      ] }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeHeader', async () => {
    const html = render(`
      {% from "macros/header.njk" import dfeHeader %}
      {{ dfeHeader({ serviceName: "Find products", serviceUrl: "/", navigation: [{ text: "Home", href: "/", active: true }] }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeBadge', async () => {
    const html = render(`
      {% from "macros/badge.njk" import dfeBadge %}
      {{ dfeBadge({ text: "New", colour: "blue" }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeCountBadge', async () => {
    const html = render(`
      {% from "macros/count-badge.njk" import dfeCountBadge %}
      {{ dfeCountBadge({ count: 3, label: "3 unread messages" }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeCopyButton', async () => {
    const html = render(`
      <p id="refnum">XYZ</p>
      {% from "macros/copy-button.njk" import dfeCopyButton %}
      {{ dfeCopyButton({ target: "#refnum", text: "Copy" }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeModal', async () => {
    const html = render(`
      {% from "macros/modal.njk" import dfeModal %}
      {{ dfeModal({
        id: "del",
        variant: "delete",
        title: "Delete?",
        text: "This archives the version."
      }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeSideNavigation', async () => {
    const html = render(`
      {% from "macros/side-navigation.njk" import dfeSideNavigation %}
      {{ dfeSideNavigation({
        ariaLabel: "Section",
        items: [{ text: "Overview", href: "/a", current: true }, { text: "Details", href: "/b" }]
      }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeSubNavigation', async () => {
    const html = render(`
      {% from "macros/sub-navigation.njk" import dfeSubNavigation %}
      {{ dfeSubNavigation({
        ariaLabel: "Sub navigation",
        items: [
          { text: "Nav item 1", href: "#1", current: true },
          { text: "Nav item 2", href: "#2" },
          { text: "Nav item 3", href: "#3" }
        ]
      }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeTimeline', async () => {
    const html = render(`
      {% from "macros/timeline.njk" import dfeTimeline %}
      {{ dfeTimeline({
        items: [{
          title: "Version 2",
          datetime: "2026-05-01T09:00:00Z",
          date: "1 May 2026",
          byline: "A Jones",
          text: "Created from v1."
        }]
      }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeOrganisationSwitcher', async () => {
    const html = render(`
      {% from "macros/organisation-switcher.njk" import dfeOrganisationSwitcher %}
      {{ dfeOrganisationSwitcher({
        currentOrganisation: { name: "Example Trust" },
        changeHref: "/change"
      }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeBackToTop', async () => {
    const html = render(`
      {% from "macros/back-to-top.njk" import dfeBackToTop %}
      {{ dfeBackToTop({ href: "#top", text: "Back to top" }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeInterruptionPage', async () => {
    const html = render(`
      {% from "macros/interruption-page.njk" import dfeInterruptionPage %}
      {{ dfeInterruptionPage({
        heading: "Before you continue",
        text: "Check details.",
        actions: [{ text: "Continue", href: "/next", classes: "govuk-button" }]
      }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeMasthead (product)', async () => {
    const html = render(`
      {% from "macros/masthead.njk" import dfeMasthead %}
      {{ dfeMasthead({
        variant: "product",
        title: "Service name",
        description: "Short description of the product."
      }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })

  it('dfeMasthead (page with breadcrumbs)', async () => {
    const html = render(`
      {% from "macros/masthead.njk" import dfeMasthead %}
      {{ dfeMasthead({
        variant: "page",
        breadcrumbsHtml: '<nav class="govuk-breadcrumbs" aria-label="Breadcrumb"><ol class="govuk-breadcrumbs__list"><li class="govuk-breadcrumbs__list-item"><a class="govuk-breadcrumbs__link" href="/">Home</a></li><li class="govuk-breadcrumbs__list-item">Current</li></ol></nav>'
      }) }}`)
    const r = await runAxeOnHtml(html)
    expect(r.violations, formatViolations(r)).toEqual([])
  })
})
