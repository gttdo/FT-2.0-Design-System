import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js'; // registers <ft-text-field>
import type { FtTextField } from '../src/index.js';

async function mount(markup: string): Promise<FtTextField> {
  document.body.innerHTML = markup;
  const el = document.body.querySelector('ft-text-field') as FtTextField;
  await el.updateComplete;
  return el;
}
const input = (el: FtTextField) => el.shadowRoot!.querySelector('input')!;

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<ft-text-field>', () => {
  it('is defined', () => {
    expect(customElements.get('ft-text-field')).toBeTruthy();
  });

  it('associates the label with the input (in the shadow root)', async () => {
    const el = await mount('<ft-text-field label="Email"></ft-text-field>');
    const label = el.shadowRoot!.querySelector('label')!;
    expect(label.getAttribute('for')).toBe('input');
    expect(input(el).id).toBe('input');
  });

  it('wires aria-describedby to the helper', async () => {
    const el = await mount('<ft-text-field label="Email" helper="hi"></ft-text-field>');
    expect(input(el).getAttribute('aria-describedby')).toBe('helper');
    expect(el.shadowRoot!.getElementById('helper')!.textContent).toContain('hi');
  });

  it('sets aria-invalid + aria-required appropriately', async () => {
    const el = await mount('<ft-text-field label="Email" state="error" required></ft-text-field>');
    expect(input(el).getAttribute('aria-invalid')).toBe('true');
    expect(input(el).getAttribute('aria-required')).toBe('true');
  });

  it('disables the input for state="disabled"', async () => {
    const el = await mount('<ft-text-field label="Email" state="disabled"></ft-text-field>');
    expect(input(el).disabled).toBe(true);
  });

  it('has no axe violations', async () => {
    await mount(
      '<ft-text-field label="Email" helper="Helper text" required state="error"></ft-text-field>',
    );
    // Disable the page-level `region` rule — landmark structure is the consuming page's concern,
    // not this component's.
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
