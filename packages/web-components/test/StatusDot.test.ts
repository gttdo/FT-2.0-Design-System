import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js'; // registers <ft-status-dot>
import type { FtStatusDot } from '../src/index.js';

async function mount(markup: string): Promise<FtStatusDot> {
  document.body.innerHTML = markup;
  const el = document.body.querySelector('ft-status-dot') as FtStatusDot;
  await el.updateComplete;
  return el;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<ft-status-dot>', () => {
  it('is defined', () => {
    expect(customElements.get('ft-status-dot')).toBeTruthy();
  });

  it('renders its label text', async () => {
    const el = await mount('<ft-status-dot type="success" label="Active"></ft-status-dot>');
    expect(el.shadowRoot!.textContent).toContain('Active');
  });

  it('has no axe violations', async () => {
    await mount('<ft-status-dot type="error" label="Failed"></ft-status-dot>');
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
