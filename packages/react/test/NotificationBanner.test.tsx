import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { NotificationBanner, type NotificationBannerType } from '../src/index.js';

describe('NotificationBanner', () => {
  it('renders its message', () => {
    render(<NotificationBanner type="success" message="Saved successfully" />);
    expect(screen.getByText('Saved successfully')).toBeInTheDocument();
  });

  it('uses role=status for info/success and role=alert for warning/error', () => {
    const { rerender } = render(<NotificationBanner type="success" message="ok" />);
    expect(screen.getByRole('status')).toBeInTheDocument();
    rerender(<NotificationBanner type="error" message="bad" />);
    expect(screen.getByRole('alert')).toBeInTheDocument();
  });

  it('has no axe violations across every type', async () => {
    for (const type of ['info', 'success', 'warning', 'error'] as NotificationBannerType[]) {
      const { container, unmount } = render(<NotificationBanner type={type} message="A message" />);
      expect(await axe(container), type).toHaveNoViolations();
      unmount();
    }
  });
});
