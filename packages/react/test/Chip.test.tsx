import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Chip } from '../src/index.js';

describe('Chip', () => {
  it('renders a toggle button with its label', () => {
    render(<Chip label="Savings" />);
    expect(screen.getByRole('button', { name: 'Savings' })).toBeInTheDocument();
  });

  it('exposes selected state via aria-pressed', () => {
    const { rerender } = render(<Chip label="A" />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'false');
    rerender(<Chip label="A" selected />);
    expect(screen.getByRole('button')).toHaveAttribute('aria-pressed', 'true');
  });

  it('is disabled for state="disabled"', () => {
    render(<Chip label="A" state="disabled" />);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('fires onClick when toggled', () => {
    const onClick = vi.fn();
    render(<Chip label="A" onClick={onClick} />);
    screen.getByRole('button').click();
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('renders a leading icon only when showIcon is set', () => {
    const { rerender } = render(<Chip label="A" icon={<svg data-testid="i" />} />);
    expect(screen.queryByTestId('i')).toBeNull();
    rerender(<Chip label="A" showIcon icon={<svg data-testid="i" />} />);
    expect(screen.getByTestId('i')).toBeInTheDocument();
  });

  it('has no axe violations (selected / unselected / disabled)', async () => {
    for (const props of [{}, { selected: true }, { state: 'disabled' as const }]) {
      const { container, unmount } = render(<Chip label="Filter" {...props} />);
      expect(await axe(container)).toHaveNoViolations();
      unmount();
    }
  });
});
