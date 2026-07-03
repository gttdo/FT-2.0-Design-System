import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Button, type ButtonVariant } from '../src/index.js';

describe('Button', () => {
  it('renders its label as an accessible button', () => {
    render(<Button label="Continue" />);
    expect(screen.getByRole('button', { name: 'Continue' })).toBeInTheDocument();
  });

  it('falls back to children when no label is given', () => {
    render(<Button>Children text</Button>);
    expect(screen.getByRole('button', { name: 'Children text' })).toBeInTheDocument();
  });

  it('is disabled when state="disabled"', () => {
    render(<Button label="Nope" state="disabled" />);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('defaults type to "button" (never accidentally submits a form)', () => {
    render(<Button label="Go" />);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('fires onClick', () => {
    const onClick = vi.fn();
    render(<Button label="Go" onClick={onClick} />);
    screen.getByRole('button').click();
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('does not fire onClick when disabled', () => {
    const onClick = vi.fn();
    render(<Button label="Go" state="disabled" onClick={onClick} />);
    screen.getByRole('button').click();
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders a leading icon only when showIcon is set, and hides it from a11y', () => {
    const { rerender } = render(<Button label="A" icon={<svg data-testid="i" />} />);
    expect(screen.queryByTestId('i')).toBeNull();
    rerender(<Button label="A" showIcon icon={<svg data-testid="i" />} />);
    expect(screen.getByTestId('i')).toBeInTheDocument();
    expect(screen.getByTestId('i').parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it.each<ButtonVariant>(['primary', 'secondary', 'ghost'])(
    'has no axe violations (%s)',
    async (variant) => {
      const { container } = render(<Button label="Save" variant={variant} />);
      expect(await axe(container)).toHaveNoViolations();
    },
  );

  it('has no axe violations when disabled', async () => {
    const { container } = render(<Button label="Save" state="disabled" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
