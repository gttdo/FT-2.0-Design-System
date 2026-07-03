import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js';
import type { FtMenu, FtModal, FtMobileBottomNav } from '../src/index.js';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('batch 3 web components', () => {
  it('are all defined', () => {
    for (const t of [
      'ft-toast',
      'ft-menu',
      'ft-modal',
      'ft-coach-tip',
      'ft-mobile-top-app-bar',
      'ft-mobile-bottom-nav',
    ])
      expect(customElements.get(t), t).toBeTruthy();
  });

  it('ft-menu marks the selected item and emits select', async () => {
    document.body.innerHTML = '<ft-menu label="Accounts"></ft-menu>';
    const el = document.body.querySelector('ft-menu') as FtMenu;
    el.items = [
      { label: 'Checking', value: 'c' },
      { label: 'Savings', value: 's', selected: true },
    ];
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[aria-checked="true"]')!.textContent).toContain('Savings');
    let detail: unknown;
    el.addEventListener('select', (e) => (detail = (e as CustomEvent).detail));
    (el.shadowRoot!.querySelectorAll('button')[0] as HTMLButtonElement).click();
    expect(detail).toEqual({ value: 'c' });
  });

  it('ft-modal renders a dialog only when open and closes', async () => {
    document.body.innerHTML = '<ft-modal heading="Confirm"></ft-modal>';
    const el = document.body.querySelector('ft-modal') as FtModal;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[role="dialog"]')).toBeNull();
    el.open = true;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[role="dialog"]')).toBeTruthy();
    (el.shadowRoot!.querySelector('[aria-label="Close"]') as HTMLButtonElement).click();
    expect(el.open).toBe(false);
  });

  it('ft-mobile-bottom-nav marks the active item', async () => {
    document.body.innerHTML = '<ft-mobile-bottom-nav></ft-mobile-bottom-nav>';
    const el = document.body.querySelector('ft-mobile-bottom-nav') as FtMobileBottomNav;
    el.items = [
      { label: 'Home', value: 'home' },
      { label: 'More', value: 'more' },
    ];
    el.value = 'home';
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[aria-current="page"]')!.textContent).toContain('Home');
  });

  it('have no axe violations', async () => {
    document.body.innerHTML =
      '<ft-toast message="Saved"></ft-toast><ft-coach-tip heading="Tip" body="Body"></ft-coach-tip>';
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
