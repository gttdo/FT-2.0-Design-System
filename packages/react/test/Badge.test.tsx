import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Badge, type BadgeType, type BadgeEmphasis } from '../src/index.js';

describe('Badge', () => {
  it('renders its label', () => {
    render(<Badge label="New" />);
    expect(screen.getByText('New')).toBeInTheDocument();
  });

  it('falls back to children', () => {
    render(<Badge>Beta</Badge>);
    expect(screen.getByText('Beta')).toBeInTheDocument();
  });

  it('renders a leading icon only when showIcon is set (hidden from a11y)', () => {
    const { rerender } = render(<Badge label="A" icon={<svg data-testid="i" />} />);
    expect(screen.queryByTestId('i')).toBeNull();
    rerender(<Badge label="A" showIcon icon={<svg data-testid="i" />} />);
    expect(screen.getByTestId('i')).toBeInTheDocument();
    expect(screen.getByTestId('i').parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it('has no axe violations across every type and emphasis', async () => {
    const types: BadgeType[] = ['neutral', 'success', 'error', 'warning', 'info'];
    const emphases: BadgeEmphasis[] = ['subtle', 'solid'];
    for (const type of types) {
      for (const emphasis of emphases) {
        const { container, unmount } = render(
          <Badge label="Status" type={type} emphasis={emphasis} />,
        );
        expect(await axe(container), `${type}/${emphasis}`).toHaveNoViolations();
        unmount();
      }
    }
  });
});
