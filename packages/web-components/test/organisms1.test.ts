import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js';
import type { FtCard, FtTransactionList } from '../src/index.js';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('organisms batch 1 web components', () => {
  it('are all defined', () => {
    for (const t of [
      'ft-card',
      'ft-section-header',
      'ft-account-card',
      'ft-transaction-row',
      'ft-transaction-list',
    ])
      expect(customElements.get(t), t).toBeTruthy();
  });

  it('ft-card reflects the variant class', async () => {
    document.body.innerHTML = '<ft-card variant="outlined">Body</ft-card>';
    const el = document.body.querySelector('ft-card') as FtCard;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('.card')!.classList.contains('outlined')).toBe(true);
  });

  it('ft-transaction-list renders a row per item', async () => {
    document.body.innerHTML = '<ft-transaction-list heading="Activity"></ft-transaction-list>';
    const el = document.body.querySelector('ft-transaction-list') as FtTransactionList;
    el.items = [
      { id: '1', merchant: 'Whole Foods', meta: 'Jun 14', amount: '−$42.18' },
      { id: '2', merchant: 'Payroll', amount: '+$2,450', amountType: 'positive' },
    ];
    await el.updateComplete;
    expect(el.shadowRoot!.querySelectorAll('li')).toHaveLength(2);
    expect(el.shadowRoot!.querySelector('.amount.positive')!.textContent).toContain('$2,450');
  });

  it('have no axe violations', async () => {
    document.body.innerHTML =
      '<ft-section-header heading="Recent activity" subtitle="Last 30 days"></ft-section-header>' +
      '<ft-account-card name="Everyday Checking" balance="$12,480.55"></ft-account-card>';
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
