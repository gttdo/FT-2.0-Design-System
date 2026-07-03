import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js'; // registers <ft-checkbox>
import type { FtCheckbox } from '../src/index.js';

async function mount(markup: string): Promise<FtCheckbox> {
  document.body.innerHTML = markup;
  const el = document.body.querySelector('ft-checkbox') as FtCheckbox;
  await el.updateComplete;
  return el;
}
const input = (el: FtCheckbox) => el.shadowRoot!.querySelector('input')!;

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<ft-checkbox>', () => {
  it('is defined', () => {
    expect(customElements.get('ft-checkbox')).toBeTruthy();
  });

  it('renders a native checkbox', async () => {
    const el = await mount('<ft-checkbox label="A"></ft-checkbox>');
    expect(input(el).type).toBe('checkbox');
  });

  it('reflects selected="checked"', async () => {
    const el = await mount('<ft-checkbox label="A" selected="checked"></ft-checkbox>');
    expect(input(el).checked).toBe(true);
    expect(input(el).getAttribute('aria-checked')).toBe('true');
  });

  it('sets the indeterminate property + aria-checked=mixed', async () => {
    const el = await mount('<ft-checkbox label="A" selected="indeterminate"></ft-checkbox>');
    expect(input(el).indeterminate).toBe(true);
    expect(input(el).getAttribute('aria-checked')).toBe('mixed');
  });

  it('disables the input for state="disabled"', async () => {
    const el = await mount('<ft-checkbox label="A" state="disabled"></ft-checkbox>');
    expect(input(el).disabled).toBe(true);
  });

  it('has no axe violations', async () => {
    await mount('<ft-checkbox label="Remember me" selected="checked"></ft-checkbox>');
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
