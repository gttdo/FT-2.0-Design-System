import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Progress } from '../src/index.js';

describe('Progress', () => {
  it('exposes progressbar semantics with the current value', () => {
    render(<Progress value={40} aria-label="Uploading" />);
    const bar = screen.getByRole('progressbar', { name: 'Uploading' });
    expect(bar).toHaveAttribute('aria-valuenow', '40');
    expect(bar).toHaveAttribute('aria-valuemin', '0');
    expect(bar).toHaveAttribute('aria-valuemax', '100');
  });

  it('clamps out-of-range values', () => {
    render(<Progress value={150} aria-label="X" />);
    expect(screen.getByRole('progressbar')).toHaveAttribute('aria-valuenow', '100');
  });

  it('renders an SVG for the circular type', () => {
    const { container } = render(<Progress type="circular" value={60} aria-label="Loading" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('has no axe violations (linear + circular)', async () => {
    for (const type of ['linear', 'circular'] as const) {
      const { container, unmount } = render(
        <Progress type={type} value={60} aria-label="Loading" />,
      );
      expect(await axe(container)).toHaveNoViolations();
      unmount();
    }
  });
});
