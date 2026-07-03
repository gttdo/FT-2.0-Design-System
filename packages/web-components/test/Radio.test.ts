import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js'; // registers <ft-radio>
import type { FtRadio } from '../src/index.js';

async function mount(markup: string): Promise<FtRadio> {
  document.body.innerHTML = markup;
  const el = document.body.querySelector('ft-radio') as FtRadio;
  await el.updateComplete;
  return el;
}
const input = (el: FtRadio) => el.shadowRoot!.querySelector('input')!;

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<ft-radio>', () => {
  it('is defined', () => {
    expect(customElements.get('ft-radio')).toBeTruthy();
  });

  it('renders a native radio', async () => {
    const el = await mount('<ft-radio label="A"></ft-radio>');
    expect(input(el).type).toBe('radio');
  });

  it('reflects selected as checked', async () => {
    const el = await mount('<ft-radio label="A" selected></ft-radio>');
    expect(input(el).checked).toBe(true);
  });

  it('disables the input for state="disabled"', async () => {
    const el = await mount('<ft-radio label="A" state="disabled"></ft-radio>');
    expect(input(el).disabled).toBe(true);
  });

  it('has no axe violations', async () => {
    await mount('<ft-radio label="Email" selected></ft-radio>');
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
