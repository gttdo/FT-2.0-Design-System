import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js'; // registers <ft-select>
import type { FtSelect } from '../src/index.js';

async function mount(): Promise<FtSelect> {
  document.body.innerHTML = '<ft-select label="Account" helper="Pick one"></ft-select>';
  const el = document.body.querySelector('ft-select') as FtSelect;
  el.options = [
    { value: 'a', label: 'Everyday Checking' },
    { value: 'b', label: 'Savings' },
  ];
  await el.updateComplete;
  return el;
}
const select = (el: FtSelect) => el.shadowRoot!.querySelector('select')!;

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<ft-select>', () => {
  it('is defined', () => {
    expect(customElements.get('ft-select')).toBeTruthy();
  });

  it('renders the options and associates the label', async () => {
    const el = await mount();
    expect(select(el).querySelectorAll('option')).toHaveLength(2);
    expect(el.shadowRoot!.querySelector('label')!.getAttribute('for')).toBe('select');
  });

  it('sets aria-invalid + aria-describedby appropriately', async () => {
    const el = await mount();
    el.state = 'error';
    await el.updateComplete;
    expect(select(el).getAttribute('aria-invalid')).toBe('true');
    expect(select(el).getAttribute('aria-describedby')).toBe('helper');
  });

  it('disables for state="disabled"', async () => {
    const el = await mount();
    el.state = 'disabled';
    await el.updateComplete;
    expect(select(el).disabled).toBe(true);
  });

  it('has no axe violations', async () => {
    await mount();
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
