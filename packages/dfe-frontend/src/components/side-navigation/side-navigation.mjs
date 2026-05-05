/**
 * Mobile menu toggle for side navigation.
 * Resolves the controlled panel from (in order):
 * 1) `aria-controls` id (e.g. list with id="side-navigation")
 * 2) `.dfe-f-side-navigation__panel` inside root
 *
 * Scroll spy (in-page / “contents” lists): opt in with `data-dfe-side-navigation-track-scroll`
 * on the same root — highlights `dfe-f-side-navigation__item--current` from `#anchor` links.
 *
 * @param {HTMLElement} root — Usually `<nav class="dfe-f-side-navigation" data-module="dfe-f-side-navigation">`
 */
export function initSideNavigation(root) {
  initSideNavigationToggle(root)
  initSideNavigationScrollSpy(root)
}

function initSideNavigationToggle(root) {
  const toggle =
    root.querySelector('.dfe-f-side-navigation__toggle') ||
    root.querySelector('.dfe-vertical-nav__toggle')
  if (!toggle) return

  const controlsId = toggle.getAttribute('aria-controls')
  let panel = null
  if (controlsId) {
    const scoped = root.querySelector(`#${CSS.escape(controlsId)}`)
    panel = scoped instanceof HTMLElement ? scoped : document.getElementById(controlsId)
  }
  if (!panel) {
    panel =
      root.querySelector('.dfe-f-side-navigation__panel') ||
      root.querySelector('.dfe-vertical-nav__section')
  }
  if (!(panel instanceof HTMLElement)) return

  toggle.addEventListener('click', () => {
    const open = panel.hidden
    panel.hidden = !open
    toggle.setAttribute('aria-expanded', open ? 'true' : 'false')
  })
}

/**
 * Updates current item for navs that only link to in-page IDs (`href="#section"`).
 * @param {HTMLElement} root
 */
function initSideNavigationScrollSpy(root) {
  if (!root.hasAttribute('data-dfe-side-navigation-track-scroll')) return
  if (root.getAttribute('data-dfe-side-navigation-track-scroll') === 'false') return

  const links = [...root.querySelectorAll('a.dfe-f-side-navigation__link[href^="#"]')]
  /** @type {{ target: HTMLElement, li: HTMLElement, a: HTMLAnchorElement }[]} */
  const items = []
  for (const a of links) {
    const href = a.getAttribute('href')
    if (!href || href.length < 2) continue
    const id = decodeURIComponent(href.slice(1))
    if (!id) continue
    const target = document.getElementById(id)
    const li = a.closest('.dfe-f-side-navigation__item')
    if (target instanceof HTMLElement && li instanceof HTMLElement) {
      items.push({ target, li, a })
    }
  }
  if (!items.length) return

  const scrollOffsetPx = () => {
    const raw = root.getAttribute('data-dfe-side-navigation-scroll-offset')
    if (raw != null && raw !== '') {
      const n = Number.parseInt(raw, 10)
      if (!Number.isNaN(n)) return n
    }
    return 80
  }

  /** @type {HTMLElement | null} */
  let activeLi = null

  const applyCurrent = (chosen) => {
    if (chosen && chosen.li === activeLi) return
    for (const { li, a } of items) {
      li.classList.remove('dfe-f-side-navigation__item--current')
      a.removeAttribute('aria-current')
    }
    activeLi = null
    if (!chosen) return
    chosen.li.classList.add('dfe-f-side-navigation__item--current')
    chosen.a.setAttribute('aria-current', 'location')
    activeLi = chosen.li
  }

  const updateCurrent = () => {
    const offset = scrollOffsetPx()
    /** @type {{ target: HTMLElement, li: HTMLElement, a: HTMLAnchorElement } | null} */
    let chosen = null
    for (let i = items.length - 1; i >= 0; i--) {
      const entry = items[i]
      if (entry.target.getBoundingClientRect().top <= offset) {
        chosen = entry
        break
      }
    }
    if (!chosen) chosen = items[0]
    applyCurrent(chosen)
  }

  let ticking = false
  const onScrollOrResize = () => {
    if (ticking) return
    ticking = true
    requestAnimationFrame(() => {
      updateCurrent()
      ticking = false
    })
  }

  window.addEventListener('scroll', onScrollOrResize, { passive: true })
  window.addEventListener('resize', onScrollOrResize, { passive: true })
  updateCurrent()
}
