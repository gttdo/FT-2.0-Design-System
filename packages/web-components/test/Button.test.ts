import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js'; // registers <ft-button>
import type { FtButton } from '../src/index.js';

async function mount(html: string): Promise<FtButton> {
  document.body.innerHTML = html;
  const el = document.body.querySelector('ft-button') as FtButton;
  await el.updateComplete;
  return el;
}

const innerButton = (el: FtButton) => el.shadowRoot!.querySelector('button')!;

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<ft-button>', () => {
  it('is defined as a custom element', () => {
    expect(customElements.get('ft-button')).toBeTruthy();
  });

  it('renders a real <button> with the label in its shadow root', async () => {
    const el = await mount('<ft-button label="Continue"></ft-button>');
    const btn = innerButton(el);
    expect(btn).toBeTruthy();
    expect(btn.textContent).toContain('Continue');
  });

  it('defaults size/variant/state and reflects them as attributes', async () => {
    const el = await mount('<ft-button label="Go"></ft-button>');
    expect(el.getAttribute('size')).toBe('medium');
    expect(el.getAttribute('variant')).toBe('primary');
    expect(el.getAttribute('type')).toBe(null); // type is not reflected
    expect(innerButton(el).getAttribute('type')).toBe('button');
  });

  it('disables the inner button when state="disabled"', async () => {
    const el = await mount('<ft-button label="Nope" state="disabled"></ft-button>');
    expect(innerButton(el).disabled).toBe(true);
  });

  it('shows a slotted icon only when show-icon is set, hidden from a11y', async () => {
    const without = await mount('<ft-button label="A"></ft-button>');
    expect(without.shadowRoot!.querySelector('.icon')).toBeNull();

    const withIcon = await mount(
      '<ft-button label="A" show-icon><svg slot="icon"></svg></ft-button>',
    );
    const iconWrap = withIcon.shadowRoot!.querySelector('.icon')!;
    expect(iconWrap).toBeTruthy();
    expect(iconWrap.getAttribute('aria-hidden')).toBe('true');
  });

  it('has no axe violations across variants', async () => {
    await mount(
      '<div>' +
        '<ft-button label="Primary" variant="primary"></ft-button>' +
        '<ft-button label="Secondary" variant="secondary"></ft-button>' +
        '<ft-button label="Ghost" variant="ghost"></ft-button>' +
        '</div>',
    );
    const results = await axe.run(document.body);
    expect(results.violations).toEqual([]);
  });
});
