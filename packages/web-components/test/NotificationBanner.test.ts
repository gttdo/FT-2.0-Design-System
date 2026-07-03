import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js'; // registers <ft-notification-banner>
import type { FtNotificationBanner } from '../src/index.js';

async function mount(markup: string): Promise<FtNotificationBanner> {
  document.body.innerHTML = markup;
  const el = document.body.querySelector('ft-notification-banner') as FtNotificationBanner;
  await el.updateComplete;
  return el;
}

afterEach(() => {
  document.body.innerHTML = '';
});

describe('<ft-notification-banner>', () => {
  it('is defined', () => {
    expect(customElements.get('ft-notification-banner')).toBeTruthy();
  });

  it('renders its message', async () => {
    const el = await mount(
      '<ft-notification-banner type="success" message="Saved"></ft-notification-banner>',
    );
    expect(el.shadowRoot!.textContent).toContain('Saved');
  });

  it('reflects role by type', async () => {
    const ok = await mount(
      '<ft-notification-banner type="success" message="ok"></ft-notification-banner>',
    );
    expect(ok.getAttribute('role')).toBe('status');
    const bad = await mount(
      '<ft-notification-banner type="error" message="bad"></ft-notification-banner>',
    );
    expect(bad.getAttribute('role')).toBe('alert');
  });

  it('has no axe violations', async () => {
    await mount(
      '<ft-notification-banner type="warning" message="Careful"></ft-notification-banner>',
    );
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
