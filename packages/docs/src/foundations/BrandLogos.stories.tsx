import type { Meta, StoryObj } from '@storybook/react';
import { LOGO_NAMES } from '@ft/brand-logos';
import { BrandLogo } from '@ft/brand-logos/react';

const meta: Meta = {
  title: 'Foundations/Brand Logos',
  parameters: { a11y: { test: 'todo' } },
};
export default meta;

/**
 * Payment/brand marks — the ONLY non-Lucide marks. Monochrome (`currentColor`), so they inherit text
 * color and re-theme with the toolbar. NOTE: Venmo is an interim placeholder pending its official
 * asset (see the tokens/brand-logos notes).
 */
export const All: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--ft-space-8)' }}>
      {LOGO_NAMES.map((name) => (
        <div key={name} style={{ textAlign: 'center', minWidth: 96 }}>
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              height: 56,
              color: 'var(--ft-text-primary)',
            }}
          >
            <BrandLogo name={name} size={32} />
          </div>
          <code style={{ fontSize: 11, color: 'var(--ft-text-secondary)' }}>{name}</code>
        </div>
      ))}
    </div>
  ),
};
