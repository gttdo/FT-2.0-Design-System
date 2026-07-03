import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js';
import type { FtTabs, FtAccordion, FtSearchField } from '../src/index.js';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('batch 2 web components', () => {
  it('are all defined', () => {
    for (const t of [
      'ft-kpi',
      'ft-empty-state',
      'ft-tooltip',
      'ft-tabs',
      'ft-accordion',
      'ft-search-field',
    ])
      expect(customElements.get(t), t).toBeTruthy();
  });

  it('ft-tabs marks the selected tab and emits change', async () => {
    document.body.innerHTML = '<ft-tabs label="Views"></ft-tabs>';
    const el = document.body.querySelector('ft-tabs') as FtTabs;
    el.tabs = [
      { label: 'Overview', value: 'a' },
      { label: 'Activity', value: 'b' },
    ];
    el.value = 'a';
    await el.updateComplete;
    let detail: unknown;
    el.addEventListener('change', (e) => (detail = (e as CustomEvent).detail));
    (el.shadowRoot!.querySelectorAll('button')[1] as HTMLButtonElement).click();
    expect(detail).toEqual({ value: 'b' });
  });

  it('ft-accordion toggles aria-expanded', async () => {
    document.body.innerHTML = '<ft-accordion heading="Q" body="A"></ft-accordion>';
    const el = document.body.querySelector('ft-accordion') as FtAccordion;
    await el.updateComplete;
    const header = el.shadowRoot!.querySelector('button')!;
    expect(header.getAttribute('aria-expanded')).toBe('false');
    header.click();
    await el.updateComplete;
    expect(header.getAttribute('aria-expanded')).toBe('true');
  });

  it('ft-search-field renders a search input', async () => {
    document.body.innerHTML = '<ft-search-field label="Search"></ft-search-field>';
    const el = document.body.querySelector('ft-search-field') as FtSearchField;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('input')!.type).toBe('search');
  });

  it('have no axe violations', async () => {
    document.body.innerHTML =
      '<ft-kpi label="Balance" value="$1" delta="up"></ft-kpi><ft-empty-state title="Empty" message="Nothing"></ft-empty-state>';
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
