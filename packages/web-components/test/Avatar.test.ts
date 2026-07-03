import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js'; // registers <ft-avatar>
import type { FtAvatar } from '../src/index.js';

async function mount(markup: string): Promise<FtAvatar> {
  document.body.innerHTML = markup;
  const el = document.body.querySelector('ft-avatar') as FtAvatar;
  await el.updateComplete;
  return el;
}
const img = (el: FtAvatar) => el.shadowRoot!.querySelector('[role="img"]')!;

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<ft-avatar>', () => {
  it('is defined', () => {
    expect(customElements.get('ft-avatar')).toBeTruthy();
  });

  it('exposes an image role labelled by the initials', async () => {
    const el = await mount('<ft-avatar initials="AL"></ft-avatar>');
    expect(img(el).getAttribute('aria-label')).toBe('AL');
  });

  it('prefers the explicit label', async () => {
    const el = await mount('<ft-avatar initials="AL" label="Ada Lovelace"></ft-avatar>');
    expect(img(el).getAttribute('aria-label')).toBe('Ada Lovelace');
  });

  it('renders the built-in glyph for the icon type', async () => {
    const el = await mount('<ft-avatar type="icon" label="Guest"></ft-avatar>');
    expect(el.shadowRoot!.querySelector('svg')).toBeTruthy();
  });

  it('has no axe violations', async () => {
    await mount('<ft-avatar initials="AL" label="Ada Lovelace" size="large"></ft-avatar>');
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
