import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js';
import type { FtKPIRow, FtTabsPanel } from '../src/index.js';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('organisms batch 3 web components', () => {
  it('are all defined', () => {
    for (const t of [
      'ft-settings-list',
      'ft-settings-list-item',
      'ft-kpi-row',
      'ft-product-card',
      'ft-article-card',
      'ft-tabs-panel',
      'ft-form',
    ])
      expect(customElements.get(t), t).toBeTruthy();
  });

  it('ft-settings-list-item renders a link row with a value', async () => {
    document.body.innerHTML =
      '<ft-settings-list-item heading="Language" value="English" href="/lang"></ft-settings-list-item>';
    const el = document.body.querySelector('ft-settings-list-item') as HTMLElement & {
      updateComplete: Promise<unknown>;
    };
    await el.updateComplete;
    const link = el.shadowRoot!.querySelector('a')!;
    expect(link.getAttribute('href')).toBe('/lang');
    expect(link.textContent).toContain('English');
  });

  it('ft-kpi-row renders one ft-kpi per item', async () => {
    document.body.innerHTML = '<ft-kpi-row></ft-kpi-row>';
    const el = document.body.querySelector('ft-kpi-row') as FtKPIRow;
    el.items = [
      { id: '1', label: 'Total', value: '$1', deltaType: 'positive' },
      { id: '2', label: 'Spend', value: '$2' },
    ];
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll('ft-kpi')).toHaveLength(2);
  });

  it('ft-tabs-panel re-emits change from its tabs', async () => {
    document.body.innerHTML = '<ft-tabs-panel value="overview"></ft-tabs-panel>';
    const el = document.body.querySelector('ft-tabs-panel') as FtTabsPanel;
    el.tabs = [
      { label: 'Overview', value: 'overview' },
      { label: 'Activity', value: 'activity' },
    ];
    await el.updateComplete;
    let detail: unknown;
    el.addEventListener('change', (e) => (detail = (e as CustomEvent).detail));
    const tabs = el.shadowRoot!.querySelector('ft-tabs')!;
    const activity = Array.from(tabs.shadowRoot!.querySelectorAll('[role="tab"]')).find((t) =>
      t.textContent!.includes('Activity'),
    ) as HTMLElement;
    activity.click();
    expect(detail).toEqual({ value: 'activity' });
  });

  it('have no axe violations', async () => {
    document.body.innerHTML =
      '<ft-product-card eyebrow="AUTO LOAN" heading="Refinance and save" description="Move your loan." rate="5.49%" unit="APR*"></ft-product-card>' +
      '<ft-article-card meta="ARTICLE" heading="Build your fund" excerpt="Steps." href="/a"></ft-article-card>';
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
