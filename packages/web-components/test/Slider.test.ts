import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js'; // registers <ft-slider>
import type { FtSlider } from '../src/index.js';

async function mount(markup: string): Promise<FtSlider> {
  document.body.innerHTML = markup;
  const el = document.body.querySelector('ft-slider') as FtSlider;
  await el.updateComplete;
  return el;
}
const input = (el: FtSlider) => el.shadowRoot!.querySelector('input')!;

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<ft-slider>', () => {
  it('is defined', () => {
    expect(customElements.get('ft-slider')).toBeTruthy();
  });

  it('renders a native range with the current value', async () => {
    const el = await mount('<ft-slider value="40" label="Volume"></ft-slider>');
    expect(input(el).type).toBe('range');
    expect(input(el).value).toBe('40');
    expect(input(el).getAttribute('aria-label')).toBe('Volume');
  });

  it('disables the input for state="disabled"', async () => {
    const el = await mount('<ft-slider value="40" state="disabled" label="Volume"></ft-slider>');
    expect(input(el).disabled).toBe(true);
  });

  it('has no axe violations', async () => {
    await mount('<ft-slider value="60" label="Volume"></ft-slider>');
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
