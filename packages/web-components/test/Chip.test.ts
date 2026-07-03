import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js'; // registers <ft-chip>
import type { FtChip } from '../src/index.js';

async function mount(markup: string): Promise<FtChip> {
  document.body.innerHTML = markup;
  const el = document.body.querySelector('ft-chip') as FtChip;
  await el.updateComplete;
  return el;
}
const button = (el: FtChip) => el.shadowRoot!.querySelector('button')!;

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<ft-chip>', () => {
  it('is defined', () => {
    expect(customElements.get('ft-chip')).toBeTruthy();
  });

  it('exposes selected via aria-pressed', async () => {
    const off = await mount('<ft-chip label="A"></ft-chip>');
    expect(button(off).getAttribute('aria-pressed')).toBe('false');
    const on = await mount('<ft-chip label="A" selected></ft-chip>');
    expect(button(on).getAttribute('aria-pressed')).toBe('true');
  });

  it('disables the button for state="disabled"', async () => {
    const el = await mount('<ft-chip label="A" state="disabled"></ft-chip>');
    expect(button(el).disabled).toBe(true);
  });

  it('has no axe violations', async () => {
    await mount('<ft-chip label="Savings" selected></ft-chip>');
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
