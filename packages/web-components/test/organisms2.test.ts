import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js';
import type { FtTopNavigationBar, FtDataTable, FtSidebar } from '../src/index.js';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('organisms batch 2 web components', () => {
  it('are all defined', () => {
    for (const t of [
      'ft-top-navigation-bar',
      'ft-data-table',
      'ft-rate-card',
      'ft-footer',
      'ft-sidebar',
      'ft-hero',
    ])
      expect(customElements.get(t), t).toBeTruthy();
  });

  it('ft-top-navigation-bar marks the active link', async () => {
    document.body.innerHTML = '<ft-top-navigation-bar></ft-top-navigation-bar>';
    const el = document.body.querySelector('ft-top-navigation-bar') as FtTopNavigationBar;
    el.links = [
      { label: 'Accounts', href: '/a', active: true },
      { label: 'Move Money', href: '/m' },
    ];
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[aria-current="page"]')!.textContent).toContain(
      'Accounts',
    );
  });

  it('ft-data-table renders header cells and a row per record', async () => {
    document.body.innerHTML = '<ft-data-table></ft-data-table>';
    const el = document.body.querySelector('ft-data-table') as FtDataTable;
    el.columns = [
      { key: 'date', header: 'Date' },
      { key: 'amount', header: 'Amount', align: 'end' },
    ];
    el.rows = [
      { id: '1', date: 'Jun 14', amount: '−$42.18' },
      { id: '2', date: 'Jun 13', amount: '+$2,450.00' },
    ];
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll('thead th')).toHaveLength(2);
    expect(el.shadowRoot!.querySelectorAll('tbody tr')).toHaveLength(2);
  });

  it('ft-sidebar marks the active item', async () => {
    document.body.innerHTML = '<ft-sidebar></ft-sidebar>';
    const el = document.body.querySelector('ft-sidebar') as FtSidebar;
    el.items = [
      { label: 'Dashboard', href: '/d', active: true },
      { label: 'Accounts', href: '/a' },
    ];
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[aria-current="page"]')!.textContent).toContain(
      'Dashboard',
    );
  });

  it('have no axe violations', async () => {
    document.body.innerHTML =
      '<ft-rate-card eyebrow="AUTO LOAN" rate="5.49%" unit="APR*" detail="As low as"></ft-rate-card>' +
      '<ft-hero headline="Banking that moves you" subtext="One membership."></ft-hero>';
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
