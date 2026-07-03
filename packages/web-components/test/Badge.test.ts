import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js'; // registers <ft-badge>
import type { FtBadge } from '../src/index.js';

async function mount(markup: string): Promise<FtBadge> {
  document.body.innerHTML = markup;
  const el = document.body.querySelector('ft-badge') as FtBadge;
  await el.updateComplete;
  return el;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<ft-badge>', () => {
  it('is defined', () => {
    expect(customElements.get('ft-badge')).toBeTruthy();
  });

  it('renders its label', async () => {
    const el = await mount('<ft-badge label="New"></ft-badge>');
    expect(el.shadowRoot!.textContent).toContain('New');
  });

  it('reflects type + emphasis as attributes for styling', async () => {
    const el = await mount('<ft-badge label="Ok" type="success" emphasis="solid"></ft-badge>');
    expect(el.getAttribute('type')).toBe('success');
    expect(el.getAttribute('emphasis')).toBe('solid');
  });

  it('has no axe violations', async () => {
    await mount('<ft-badge label="Active" type="success" emphasis="solid"></ft-badge>');
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
