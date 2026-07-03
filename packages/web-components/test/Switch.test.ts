import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js'; // registers <ft-switch>
import type { FtSwitch } from '../src/index.js';

async function mount(markup: string): Promise<FtSwitch> {
  document.body.innerHTML = markup;
  const el = document.body.querySelector('ft-switch') as FtSwitch;
  await el.updateComplete;
  return el;
}
const input = (el: FtSwitch) => el.shadowRoot!.querySelector('input')!;

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<ft-switch>', () => {
  it('is defined', () => {
    expect(customElements.get('ft-switch')).toBeTruthy();
  });

  it('exposes the switch role', async () => {
    const el = await mount('<ft-switch label="A"></ft-switch>');
    expect(input(el).getAttribute('role')).toBe('switch');
  });

  it('reflects value as checked (on)', async () => {
    const el = await mount('<ft-switch label="A" value></ft-switch>');
    expect(input(el).checked).toBe(true);
  });

  it('disables the input for state="disabled"', async () => {
    const el = await mount('<ft-switch label="A" state="disabled"></ft-switch>');
    expect(input(el).disabled).toBe(true);
  });

  it('has no axe violations', async () => {
    await mount('<ft-switch label="Notifications" value></ft-switch>');
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
