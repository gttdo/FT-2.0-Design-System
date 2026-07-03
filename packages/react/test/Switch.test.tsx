import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Switch } from '../src/index.js';

describe('Switch', () => {
  it('exposes the switch role, associated with its label', () => {
    render(<Switch label="Notifications" />);
    expect(screen.getByRole('switch', { name: 'Notifications' })).toBeInTheDocument();
  });

  it('reflects value=true as checked (on)', () => {
    render(<Switch label="A" value onChange={() => {}} />);
    expect(screen.getByRole('switch')).toBeChecked();
  });

  it('is disabled for state="disabled"', () => {
    render(<Switch label="A" state="disabled" />);
    expect(screen.getByRole('switch')).toBeDisabled();
  });

  it('fires onChange when toggled', () => {
    const onChange = vi.fn();
    render(<Switch label="A" onChange={onChange} />);
    screen.getByRole('switch').click();
    expect(onChange).toHaveBeenCalledOnce();
  });

  it('has no axe violations (off / on / disabled)', async () => {
    for (const props of [{}, { value: true }, { state: 'disabled' as const }]) {
      const { container, unmount } = render(<Switch label="Wifi" onChange={() => {}} {...props} />);
      expect(await axe(container)).toHaveNoViolations();
      unmount();
    }
  });
});
