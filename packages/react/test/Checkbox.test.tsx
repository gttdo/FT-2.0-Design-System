import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Checkbox } from '../src/index.js';

describe('Checkbox', () => {
  it('renders an accessible checkbox associated with its label', () => {
    render(<Checkbox label="Remember me" />);
    expect(screen.getByRole('checkbox', { name: 'Remember me' })).toBeInTheDocument();
  });

  it('reflects selected=true as checked', () => {
    render(<Checkbox label="A" selected onChange={() => {}} />);
    expect(screen.getByRole('checkbox')).toBeChecked();
  });

  it('exposes indeterminate via the property and aria-checked=mixed', () => {
    render(<Checkbox label="A" selected="indeterminate" />);
    const cb = screen.getByRole('checkbox') as HTMLInputElement;
    expect(cb.indeterminate).toBe(true);
    expect(cb).toHaveAttribute('aria-checked', 'mixed');
  });

  it('is disabled for state="disabled"', () => {
    render(<Checkbox label="A" state="disabled" />);
    expect(screen.getByRole('checkbox')).toBeDisabled();
  });

  it('fires onChange when toggled', () => {
    const onChange = vi.fn();
    render(<Checkbox label="A" onChange={onChange} />);
    screen.getByRole('checkbox').click();
    expect(onChange).toHaveBeenCalledOnce();
  });

  it('has no axe violations (unchecked / checked / indeterminate / disabled)', async () => {
    for (const selected of [false, true, 'indeterminate'] as const) {
      const { container, unmount } = render(
        <Checkbox label="Option" selected={selected} onChange={() => {}} />,
      );
      expect(await axe(container)).toHaveNoViolations();
      unmount();
    }
    const { container } = render(<Checkbox label="Option" state="disabled" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
