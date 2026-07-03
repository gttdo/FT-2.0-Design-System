import type { Meta, StoryObj } from '@storybook/react';
import { colorGroups, primitiveGroups, hasLightOverride, value } from '../token-data';

function Swatch({ name }: { name: string }) {
  return (
    <div style={{ width: 172 }}>
      <div
        style={{
          height: 56,
          borderRadius: 'var(--ft-radius-md)',
          background: `var(${name})`,
          border: '1px solid var(--ft-border-default)',
        }}
      />
      <div
        style={{
          marginTop: 'var(--ft-space-2)',
          fontSize: 'var(--ft-font-size-label-small)',
          fontWeight: 600,
        }}
      >
        {name.replace('--ft-', '')}
      </div>
      <code style={{ fontSize: 11, color: 'var(--ft-text-secondary)' }}>{name}</code>
      <div style={{ fontSize: 11, color: 'var(--ft-text-tertiary)' }}>
        Dark {value(name, 'dark')}
        {hasLightOverride(name) ? ` · Light ${value(name, 'light')}` : ''}
      </div>
    </div>
  );
}

function Grid({ groups }: { groups: Array<{ title: string; tokens: string[] }> }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ft-space-8)' }}>
      {groups.map((g) => (
        <section key={g.title}>
          <h3
            style={{
              margin: '0 0 var(--ft-space-4)',
              textTransform: 'capitalize',
              fontSize: 'var(--ft-font-size-heading-h4)',
            }}
          >
            {g.title}
          </h3>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--ft-space-5)' }}>
            {g.tokens.map((t) => (
              <Swatch key={t} name={t} />
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}

const meta: Meta = {
  title: 'Foundations/Colors',
  parameters: { a11y: { test: 'todo' } },
};
export default meta;
type Story = StoryObj;

/** Semantic tokens — the only colors components should consume. Re-theme with the toolbar toggle. */
export const Semantic: Story = { render: () => <Grid groups={colorGroups} /> };

/** Raw primitive ramps. Semantic tokens alias these; components should not use them directly. */
export const Primitives: Story = { render: () => <Grid groups={primitiveGroups} /> };
