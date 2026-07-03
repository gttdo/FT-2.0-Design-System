import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js'; // registers group elements + atoms

afterEach(() => {
  document.body.innerHTML = '';
});

describe('group web components', () => {
  it('are defined', () => {
    expect(customElements.get('ft-checkbox-group')).toBeTruthy();
    expect(customElements.get('ft-radio-group')).toBeTruthy();
    expect(customElements.get('ft-chip-group')).toBeTruthy();
  });

  it('checkbox group exposes role=group and the radio group role=radiogroup', async () => {
    document.body.innerHTML =
      '<ft-checkbox-group label="A"></ft-checkbox-group><ft-radio-group label="B"></ft-radio-group>';
    const cg = document.body.querySelector('ft-checkbox-group')!;
    const rg = document.body.querySelector('ft-radio-group')!;
    expect(cg.getAttribute('role')).toBe('group');
    expect(rg.getAttribute('role')).toBe('radiogroup');
  });

  it('renders the group label', async () => {
    document.body.innerHTML = '<ft-chip-group label="Filter by"></ft-chip-group>';
    const el = document.body.querySelector('ft-chip-group')! as HTMLElement & {
      updateComplete: Promise<unknown>;
    };
    await el.updateComplete;
    expect(el.shadowRoot!.textContent).toContain('Filter by');
  });

  it('have no axe violations', async () => {
    document.body.innerHTML =
      '<ft-checkbox-group label="Notifications"><ft-checkbox label="Email"></ft-checkbox></ft-checkbox-group>';
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
