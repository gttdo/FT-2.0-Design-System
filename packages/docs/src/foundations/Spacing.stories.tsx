import type { Meta, StoryObj } from '@storybook/react';
import { spaceSteps, radiusSteps, elevationSteps, value } from '../token-data';

const meta: Meta = {
  title: 'Foundations/Spacing',
  parameters: { a11y: { test: 'todo' } },
};
export default meta;

/** The spacing scale (mode-invariant). */
export const Scale: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ft-space-3)' }}>
      {spaceSteps.map((name) => (
        <div key={name} style={{ display: 'flex', alignItems: 'center', gap: 'var(--ft-space-4)' }}>
          <code style={{ width: 120, fontSize: 12, color: 'var(--ft-text-secondary)' }}>
            {name}
          </code>
          <div style={{ width: 56, fontSize: 12 }}>{value(name, 'dark')}</div>
          <div
            style={{ height: 16, width: `var(${name})`, background: 'var(--ft-accent-default)' }}
          />
        </div>
      ))}
    </div>
  ),
};

/** Corner radii. */
export const Radius: StoryObj = {
  render: () => (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--ft-space-5)' }}>
      {radiusSteps.map((name) => (
        <div key={name} style={{ textAlign: 'center' }}>
          <div
            style={{
              width: 88,
              height: 88,
              borderRadius: `var(${name})`,
              background: 'var(--ft-bg-surface-raised)',
              border: '1px solid var(--ft-border-default)',
            }}
          />
          <code style={{ fontSize: 11, color: 'var(--ft-text-secondary)' }}>
            {name.replace('--ft-radius-', '')} · {value(name, 'dark')}
          </code>
        </div>
      ))}
    </div>
  ),
};

/** Elevation shadows (mode-invariant). */
export const Elevation: StoryObj = {
  render: () => (
    <div
      style={{
        display: 'flex',
        flexWrap: 'wrap',
        gap: 'var(--ft-space-8)',
        padding: 'var(--ft-space-6)',
      }}
    >
      {elevationSteps.map((name) => (
        <div key={name} style={{ textAlign: 'center' }}>
          <div
            style={{
              width: 120,
              height: 88,
              borderRadius: 'var(--ft-radius-lg)',
              background: 'var(--ft-bg-surface)',
              boxShadow: `var(${name})`,
            }}
          />
          <code style={{ fontSize: 11, color: 'var(--ft-text-secondary)' }}>
            {name.replace('--ft-', '')}
          </code>
        </div>
      ))}
    </div>
  ),
};
