import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { StatusDot, type StatusDotType } from '../src/index.js';

describe('StatusDot', () => {
  it('renders its label text (color is not the only signal)', () => {
    render(<StatusDot type="success" label="Active" />);
    expect(screen.getByText('Active')).toBeInTheDocument();
  });

  it('has no axe violations across every type', async () => {
    for (const type of ['neutral', 'success', 'error', 'warning', 'info'] as StatusDotType[]) {
      const { container, unmount } = render(<StatusDot type={type} label="Status" />);
      expect(await axe(container), type).toHaveNoViolations();
      unmount();
    }
  });
});
