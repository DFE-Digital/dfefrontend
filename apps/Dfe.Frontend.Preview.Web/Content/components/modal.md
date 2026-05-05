---
title: Modal
slug: modal
status: Beta
dfeVersion: "3.0.3"
govukFrontend: "6.1.0"
javascript: "Yes"
summary: Native dialog pattern, centred on the page, with a header (title and close), body, and optional footer. Variants for confirmation, destructive delete, or information-only.
examples:
  - id: confirmation
    title: Confirmation (OK and Cancel)
    previewHtml: >-
      <button type="button" class="govuk-button" aria-controls="docs-modal-confirm">Open</button>
      <dialog id="docs-modal-confirm" class="dfe-f-modal govuk-!-margin-0" data-module="dfe-f-modal" aria-labelledby="docs-modal-confirm-title" aria-describedby="docs-modal-confirm-description" aria-modal="true" role="dialog">
        <div class="dfe-f-modal__panel">
          <header class="dfe-f-modal__header">
            <h2 id="docs-modal-confirm-title" class="govuk-heading-m dfe-f-modal__title">Save changes?</h2>
            <button type="button" class="dfe-f-modal__close" data-dfe-modal-close aria-label="Close"><span class="dfe-f-modal__close-x" aria-hidden="true">×</span></button>
          </header>
          <div class="dfe-f-modal__body" id="docs-modal-confirm-description">
            <p class="govuk-body">Your updates will be visible to other users.</p>
          </div>
          <footer class="dfe-f-modal__footer">
            <button type="button" class="govuk-button govuk-button--secondary" data-dfe-modal-close>Save</button>
            <button type="button" class="govuk-button govuk-button--secondary" data-dfe-modal-close>Cancel</button>
          </footer>
        </div>
      </dialog>
    nunjucks: >-
      <button type="button" class="govuk-button" aria-controls="docs-modal-confirm">Open</button>
      {% from "macros/modal.njk" import dfeModal %}
      {{ dfeModal({
        id: "docs-modal-confirm",
        variant: "confirmation",
        title: "Save changes?",
        text: "Your updates will be visible to other users.",
        okText: "Save",
        cancelText: "Cancel"
      }) }}
    html: >-
      <button type="button" class="govuk-button" aria-controls="docs-modal-confirm">Open</button>
      <dialog id="docs-modal-confirm" class="dfe-f-modal govuk-!-margin-0" data-module="dfe-f-modal" aria-labelledby="docs-modal-confirm-title" aria-describedby="docs-modal-confirm-description" aria-modal="true" role="dialog">
        <div class="dfe-f-modal__panel">
          <header class="dfe-f-modal__header">
            <h2 id="docs-modal-confirm-title" class="govuk-heading-m dfe-f-modal__title">Save changes?</h2>
            <button type="button" class="dfe-f-modal__close" data-dfe-modal-close aria-label="Close"><span class="dfe-f-modal__close-x" aria-hidden="true">×</span></button>
          </header>
          <div class="dfe-f-modal__body" id="docs-modal-confirm-description">
            <p class="govuk-body">Your updates will be visible to other users.</p>
          </div>
          <footer class="dfe-f-modal__footer">
            <button type="button" class="govuk-button govuk-button--secondary" data-dfe-modal-close>Save</button>
            <button type="button" class="govuk-button govuk-button--secondary" data-dfe-modal-close>Cancel</button>
          </footer>
        </div>
      </dialog>
    aspNet: >-
      @* Requires: @@addTagHelper *, Dfe.Frontend.AspNetCore *@
      <button type="button" class="govuk-button" aria-controls="docs-modal-confirm">Open</button>
      <dfe-modal id="docs-modal-confirm" variant="confirmation" title="Save changes?" text="Your updates will be visible to other users." ok-text="Save" cancel-text="Cancel"></dfe-modal>
  - id: delete
    title: Delete confirm (warning and Cancel)
    previewHtml: >-
      <button type="button" class="govuk-button" aria-controls="docs-modal-delete">Open</button>
      <dialog id="docs-modal-delete" class="dfe-f-modal govuk-!-margin-0" data-module="dfe-f-modal" aria-labelledby="docs-modal-delete-title" aria-describedby="docs-modal-delete-description" aria-modal="true" role="dialog">
        <div class="dfe-f-modal__panel">
          <header class="dfe-f-modal__header">
            <h2 id="docs-modal-delete-title" class="govuk-heading-m dfe-f-modal__title">Delete this version?</h2>
            <button type="button" class="dfe-f-modal__close" data-dfe-modal-close aria-label="Close"><span class="dfe-f-modal__close-x" aria-hidden="true">×</span></button>
          </header>
          <div class="dfe-f-modal__body" id="docs-modal-delete-description">
            <p class="govuk-body">This action cannot be undone.</p>
          </div>
          <footer class="dfe-f-modal__footer">
            <button type="button" class="govuk-button govuk-button--warning" data-dfe-modal-close>Delete</button>
            <button type="button" class="govuk-button govuk-button--secondary" data-dfe-modal-close>Cancel</button>
          </footer>
        </div>
      </dialog>
    nunjucks: >-
      <button type="button" class="govuk-button" aria-controls="docs-modal-delete">Open</button>
      {% from "macros/modal.njk" import dfeModal %}
      {{ dfeModal({
        id: "docs-modal-delete",
        variant: "delete",
        title: "Delete this version?",
        text: "This action cannot be undone."
      }) }}
    html: >-
      <button type="button" class="govuk-button" aria-controls="docs-modal-delete">Open</button>
      <dialog id="docs-modal-delete" class="dfe-f-modal govuk-!-margin-0" data-module="dfe-f-modal" aria-labelledby="docs-modal-delete-title" aria-describedby="docs-modal-delete-description" aria-modal="true" role="dialog">
        <div class="dfe-f-modal__panel">
          <header class="dfe-f-modal__header">
            <h2 id="docs-modal-delete-title" class="govuk-heading-m dfe-f-modal__title">Delete this version?</h2>
            <button type="button" class="dfe-f-modal__close" data-dfe-modal-close aria-label="Close"><span class="dfe-f-modal__close-x" aria-hidden="true">×</span></button>
          </header>
          <div class="dfe-f-modal__body" id="docs-modal-delete-description">
            <p class="govuk-body">This action cannot be undone.</p>
          </div>
          <footer class="dfe-f-modal__footer">
            <button type="button" class="govuk-button govuk-button--warning" data-dfe-modal-close>Delete</button>
            <button type="button" class="govuk-button govuk-button--secondary" data-dfe-modal-close>Cancel</button>
          </footer>
        </div>
      </dialog>
    aspNet: >-
      <button type="button" class="govuk-button" aria-controls="docs-modal-delete">Open</button>
      <dfe-modal id="docs-modal-delete" variant="delete" title="Delete this version?" text="This action cannot be undone."></dfe-modal>
  - id: information
    title: Information (close in header only)
    previewHtml: >-
      <button type="button" class="govuk-button" aria-controls="docs-modal-info">Open</button>
      <dialog id="docs-modal-info" class="dfe-f-modal govuk-!-margin-0" data-module="dfe-f-modal" aria-labelledby="docs-modal-info-title" aria-describedby="docs-modal-info-description" aria-modal="true" role="dialog">
        <div class="dfe-f-modal__panel">
          <header class="dfe-f-modal__header">
            <h2 id="docs-modal-info-title" class="govuk-heading-m dfe-f-modal__title">Service message</h2>
            <button type="button" class="dfe-f-modal__close" data-dfe-modal-close aria-label="Close"><span class="dfe-f-modal__close-x" aria-hidden="true">×</span></button>
          </header>
          <div class="dfe-f-modal__body" id="docs-modal-info-description">
            <p class="govuk-body">Planned maintenance is scheduled for Sunday.</p>
          </div>
        </div>
      </dialog>
    nunjucks: >-
      <button type="button" class="govuk-button" aria-controls="docs-modal-info">Open</button>
      {% from "macros/modal.njk" import dfeModal %}
      {{ dfeModal({
        id: "docs-modal-info",
        variant: "information",
        title: "Service message",
        text: "Planned maintenance is scheduled for Sunday."
      }) }}
    html: >-
      <button type="button" class="govuk-button" aria-controls="docs-modal-info">Open</button>
      <dialog id="docs-modal-info" class="dfe-f-modal govuk-!-margin-0" data-module="dfe-f-modal" aria-labelledby="docs-modal-info-title" aria-describedby="docs-modal-info-description" aria-modal="true" role="dialog">
        <div class="dfe-f-modal__panel">
          <header class="dfe-f-modal__header">
            <h2 id="docs-modal-info-title" class="govuk-heading-m dfe-f-modal__title">Service message</h2>
            <button type="button" class="dfe-f-modal__close" data-dfe-modal-close aria-label="Close"><span class="dfe-f-modal__close-x" aria-hidden="true">×</span></button>
          </header>
          <div class="dfe-f-modal__body" id="docs-modal-info-description">
            <p class="govuk-body">Planned maintenance is scheduled for Sunday.</p>
          </div>
        </div>
      </dialog>
    aspNet: >-
      <button type="button" class="govuk-button" aria-controls="docs-modal-info">Open</button>
      <dfe-modal id="docs-modal-info" variant="information" title="Service message" text="Planned maintenance is scheduled for Sunday."></dfe-modal>
---

## Structure

- **`dfe-f-modal__panel`** — outer surface (border and background).
- **`dfe-f-modal__header`** — title and **close** control (top right). Close uses `data-dfe-modal-close` and `aria-label="Close"`.
- **`dfe-f-modal__body`** — main content; when present, the dialog has **`aria-describedby`** pointing at the body `id`.
- **`dfe-f-modal__footer`** — primary actions (not used for the **information** variant).

## Variants (Nunjucks / tag helper)

| Variant | Footer |
| --- | --- |
| **`confirmation`** (default) | **OK** and **Cancel** as secondary buttons (`okText` / `cancelText`) — no default primary styling. |
| **`delete`** | **Delete** warning button (`deleteText`) and **Cancel**. |
| **`information`** | No footer — users dismiss with the header close control only. |

Pass **`actions`** in Nunjucks to override the footer with fully custom buttons (same as earlier releases).

## JavaScript

Call `initAll()` or `initModal` on the `<dialog>`. Use **`data-module="dfe-f-modal"`** on the dialog. Open from any control whose **`aria-controls`** matches the dialog **`id`**. Close via **`data-dfe-modal-close`**, or **Escape** (native `cancel` event — focus trap does not block it).

On open, focus moves to the **dialog** (not the footer buttons). Tab moves to the first focusable control inside the dialog; Shift+Tab wraps within the dialog while it is open.
