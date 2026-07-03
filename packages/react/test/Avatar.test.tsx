import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Avatar } from '../src/index.js';

describe('Avatar', () => {
  it('exposes an image role with an accessible name from the label', () => {
    render(<Avatar label="Ada Lovelace" initials="AL" />);
    expect(screen.getByRole('img', { name: 'Ada Lovelace' })).toBeInTheDocument();
  });

  it('falls back to the initials for its accessible name', () => {
    render(<Avatar initials="AL" />);
    expect(screen.getByRole('img', { name: 'AL' })).toBeInTheDocument();
  });

  it('renders the built-in glyph for the icon type', () => {
    const { container } = render(<Avatar type="icon" label="Guest" />);
    expect(screen.getByRole('img', { name: 'Guest' })).toBeInTheDocument();
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('has no axe violations across sizes and types', async () => {
    for (const size of ['small', 'medium', 'large'] as const) {
      for (const props of [
        { type: 'initials' as const, initials: 'AL' },
        { type: 'icon' as const },
      ]) {
        const { container, unmount } = render(<Avatar label="Ada" size={size} {...props} />);
        expect(await axe(container)).toHaveNoViolations();
        unmount();
      }
    }
  });
});
