/**
 * @vitest-environment jsdom
 */
import { describe, it, expect, afterEach } from 'vitest'
import { initToggle, initToggleGroup, setToggleExpanded } from './toggle.mjs'

afterEach(() => {
  document.body.innerHTML = ''
})

describe('toggle', () => {
  it('expands and collapses on button click', () => {
    document.body.innerHTML = `<div class="dfe-f-toggle" data-module="dfe-f-toggle">
      <div class="dfe-f-toggle__title-wrapper"><h2 class="dfe-f-toggle__heading">
      <button type="button" class="dfe-f-toggle__button" aria-expanded="false" aria-controls="t1-content" id="t1-button">
      <span class="dfe-f-toggle__icon" aria-hidden="true"></span><span class="dfe-f-toggle__title">T</span></button></h2></div>
      <div id="t1-content" class="dfe-f-toggle__content" hidden><div class="dfe-f-toggle__body">Body</div></div></div>`

    const root = document.querySelector('.dfe-f-toggle')
    const btn = document.querySelector('.dfe-f-toggle__button')
    const panel = document.getElementById('t1-content')
    initToggle(root)

    btn.click()
    expect(btn.getAttribute('aria-expanded')).toBe('true')
    expect(panel.hasAttribute('hidden')).toBe(false)

    btn.click()
    expect(btn.getAttribute('aria-expanded')).toBe('false')
    expect(panel.hasAttribute('hidden')).toBe(true)
  })

  it('setToggleExpanded updates aria and hidden', () => {
    document.body.innerHTML = `<div class="dfe-f-toggle"><button type="button" class="dfe-f-toggle__button" aria-expanded="false" aria-controls="p"></button>
      <div id="p" class="dfe-f-toggle__content" hidden></div></div>`
    const root = document.querySelector('.dfe-f-toggle')

    setToggleExpanded(root, true)
    expect(document.querySelector('.dfe-f-toggle__button').getAttribute('aria-expanded')).toBe('true')
    expect(document.getElementById('p').hidden).toBe(false)
  })

  it('expand all opens every toggle in group', () => {
    document.body.innerHTML = `<div class="dfe-f-toggle-group" data-module="dfe-f-toggle-group">
      <button type="button" data-dfe-toggle-expand-all>Expand</button>
      <button type="button" data-dfe-toggle-collapse-all>Collapse</button>
      <div class="dfe-f-toggle-group__items">
        <div class="dfe-f-toggle"><button type="button" class="dfe-f-toggle__button" aria-expanded="false" aria-controls="a"></button><div id="a" class="dfe-f-toggle__content" hidden></div></div>
        <div class="dfe-f-toggle"><button type="button" class="dfe-f-toggle__button" aria-expanded="false" aria-controls="b"></button><div id="b" class="dfe-f-toggle__content" hidden></div></div>
      </div></div>`

    const group = document.querySelector('.dfe-f-toggle-group')
    initToggleGroup(group)
    document.querySelector('[data-dfe-toggle-expand-all]').click()
    expect(document.querySelectorAll('.dfe-f-toggle__button[aria-expanded="true"]').length).toBe(2)
  })
})
