import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { TextField } from '../src/index.js';

describe('TextField', () => {
  it('associates the label with the input', () => {
    render(<TextField label="Email" />);
    const input = screen.getByLabelText('Email');
    expect(input.tagName).toBe('INPUT');
  });

  it('wires helper text via aria-describedby', () => {
    render(<TextField label="Email" helper="We never share it." />);
    const input = screen.getByLabelText('Email');
    const describedBy = input.getAttribute('aria-describedby');
    expect(describedBy).toBeTruthy();
    expect(document.getElementById(describedBy!)).toHaveTextContent('We never share it.');
  });

  it('marks error state with aria-invalid', () => {
    render(<TextField label="Email" state="error" helper="Invalid email" />);
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true');
  });

  it('is not aria-invalid in the default state', () => {
    render(<TextField label="Email" />);
    expect(screen.getByLabelText('Email')).not.toHaveAttribute('aria-invalid');
  });

  it('reflects required (attribute + aria-required)', () => {
    render(<TextField label="Email" required />);
    const input = screen.getByLabelText('Email');
    expect(input).toBeRequired();
    expect(input).toHaveAttribute('aria-required', 'true');
  });

  it('disables the input for state="disabled"', () => {
    render(<TextField label="Email" state="disabled" />);
    expect(screen.getByLabelText('Email')).toBeDisabled();
  });

  it('hides the helper when showHelper is false', () => {
    render(<TextField label="Email" helper="hidden" showHelper={false} />);
    expect(screen.queryByText('hidden')).toBeNull();
    expect(screen.getByLabelText('Email')).not.toHaveAttribute('aria-describedby');
  });

  it('renders a leading icon only when showLeadingIcon is set', () => {
    const { rerender } = render(<TextField label="Search" leadingIcon={<svg data-testid="i" />} />);
    expect(screen.queryByTestId('i')).toBeNull();
    rerender(<TextField label="Search" showLeadingIcon leadingIcon={<svg data-testid="i" />} />);
    expect(screen.getByTestId('i')).toBeInTheDocument();
  });

  it('has no axe violations across states', async () => {
    for (const state of ['default', 'error', 'success', 'disabled'] as const) {
      const { container, unmount } = render(
        <TextField label="Email" helper="Helper text" required state={state} />,
      );
      expect(await axe(container)).toHaveNoViolations();
      unmount();
    }
  });
});
