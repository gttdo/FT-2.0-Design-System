import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js'; // registers <ft-segmented-control>
import type { FtSegmentedControl } from '../src/index.js';

async function mount(): Promise<FtSegmentedControl> {
  document.body.innerHTML = '<ft-segmented-control label="Range"></ft-segmented-control>';
  const el = document.body.querySelector('ft-segmented-control') as FtSegmentedControl;
  el.options = [
    { label: 'Day', value: 'day' },
    { label: 'Week', value: 'week' },
    { label: 'Month', value: 'month' },
  ];
  el.value = 'week';
  await el.updateComplete;
  return el;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<ft-segmented-control>', () => {
  it('is defined', () => {
    expect(customElements.get('ft-segmented-control')).toBeTruthy();
  });

  it('renders the segments and marks the selected one', async () => {
    const el = await mount();
    const buttons = el.shadowRoot!.querySelectorAll('button');
    expect(buttons).toHaveLength(3);
    expect(buttons[1]!.getAttribute('aria-pressed')).toBe('true');
  });

  it('emits change with the selected value', async () => {
    const el = await mount();
    let detail: unknown;
    el.addEventListener('change', (e) => (detail = (e as CustomEvent).detail));
    (el.shadowRoot!.querySelectorAll('button')[2] as HTMLButtonElement).click();
    expect(detail).toEqual({ value: 'month' });
  });

  it('has no axe violations', async () => {
    await mount();
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
