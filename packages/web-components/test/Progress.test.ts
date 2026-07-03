import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js'; // registers <ft-progress>
import type { FtProgress } from '../src/index.js';

async function mount(markup: string): Promise<FtProgress> {
  document.body.innerHTML = markup;
  const el = document.body.querySelector('ft-progress') as FtProgress;
  await el.updateComplete;
  return el;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<ft-progress>', () => {
  it('is defined', () => {
    expect(customElements.get('ft-progress')).toBeTruthy();
  });

  it('reflects progressbar semantics on the host', async () => {
    const el = await mount('<ft-progress value="40" aria-label="Uploading"></ft-progress>');
    expect(el.getAttribute('role')).toBe('progressbar');
    expect(el.getAttribute('aria-valuenow')).toBe('40');
    expect(el.getAttribute('aria-valuemax')).toBe('100');
  });

  it('renders an SVG for the circular type', async () => {
    const el = await mount('<ft-progress type="circular" value="60" aria-label="X"></ft-progress>');
    expect(el.shadowRoot!.querySelector('svg')).toBeTruthy();
  });

  it('has no axe violations', async () => {
    await mount('<ft-progress value="60" aria-label="Loading"></ft-progress>');
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
