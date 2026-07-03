import React from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import { typeStyles, typeVar, value } from '../token-data';

function Ramp() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--ft-space-6)' }}>
      {typeStyles.map((style) => (
        <div key={style}>
          <div style={{ fontSize: 11, color: 'var(--ft-text-tertiary)', marginBottom: 4 }}>
            {style} · {value(`--ft-font-size-${style}`, 'dark')} /{' '}
            {value(`--ft-font-line-height-${style}`, 'dark')} · weight{' '}
            {value(`--ft-font-weight-${style}`, 'dark')}
          </div>
          <div style={typeVar(style) as React.CSSProperties}>First Tech — Future Forward</div>
        </div>
      ))}
    </div>
  );
}

const meta: Meta = {
  title: 'Foundations/Typography',
  parameters: { a11y: { test: 'todo' } },
};
export default meta;

/** The Roboto type ramp: Display / Heading / Body / Label / Caption / Overline. */
export const Ramp_: StoryObj = { name: 'Type ramp', render: () => <Ramp /> };
