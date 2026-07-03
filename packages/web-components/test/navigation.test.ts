import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js';
import type { FtBreadcrumbs, FtPagination, FtStepper } from '../src/index.js';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('ft-breadcrumbs', () => {
  it('marks the last crumb as current', async () => {
    document.body.innerHTML = '<ft-breadcrumbs></ft-breadcrumbs>';
    const el = document.body.querySelector('ft-breadcrumbs') as FtBreadcrumbs;
    el.items = [{ label: 'Home', href: '#' }, { label: 'Checking' }];
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[aria-current="page"]')!.textContent).toContain(
      'Checking',
    );
  });
});

describe('ft-pagination', () => {
  it('emits change and marks current page', async () => {
    document.body.innerHTML = '<ft-pagination></ft-pagination>';
    const el = document.body.querySelector('ft-pagination') as FtPagination;
    el.page = 2;
    el.count = 10;
    await el.updateComplete;
    let detail: unknown;
    el.addEventListener('change', (e) => (detail = (e as CustomEvent).detail));
    (el.shadowRoot!.querySelector('[aria-label="Next page"]') as HTMLButtonElement).click();
    expect(detail).toEqual({ page: 3 });
    expect(el.shadowRoot!.querySelector('[aria-current="page"]')!.textContent).toContain('2');
  });
});

describe('ft-stepper', () => {
  it('increments within bounds and emits change', async () => {
    document.body.innerHTML = '<ft-stepper label="Qty"></ft-stepper>';
    const el = document.body.querySelector('ft-stepper') as FtStepper;
    el.value = 2;
    el.max = 5;
    await el.updateComplete;
    let detail: unknown;
    el.addEventListener('change', (e) => (detail = (e as CustomEvent).detail));
    (el.shadowRoot!.querySelector('[aria-label="Increase"]') as HTMLButtonElement).click();
    expect(detail).toEqual({ value: 3 });
  });

  it('have no axe violations', async () => {
    document.body.innerHTML = '<ft-stepper label="Qty" value="2"></ft-stepper>';
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
