import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js'; // registers <ft-icon-button>
import type { FtIconButton } from '../src/index.js';

async function mount(markup: string): Promise<FtIconButton> {
  document.body.innerHTML = markup;
  const el = document.body.querySelector('ft-icon-button') as FtIconButton;
  await el.updateComplete;
  return el;
}
const button = (el: FtIconButton) => el.shadowRoot!.querySelector('button')!;

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<ft-icon-button>', () => {
  it('is defined', () => {
    expect(customElements.get('ft-icon-button')).toBeTruthy();
  });

  it('applies label as the button aria-label', async () => {
    const el = await mount('<ft-icon-button label="Favorite"><svg></svg></ft-icon-button>');
    expect(button(el).getAttribute('aria-label')).toBe('Favorite');
  });

  it('disables the button for state="disabled"', async () => {
    const el = await mount(
      '<ft-icon-button label="A" state="disabled"><svg></svg></ft-icon-button>',
    );
    expect(button(el).disabled).toBe(true);
  });

  it('has no axe violations', async () => {
    await mount('<ft-icon-button label="Favorite" variant="primary"><svg></svg></ft-icon-button>');
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
