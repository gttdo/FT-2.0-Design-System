import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { IconButton, type IconButtonVariant } from '../src/index.js';

const Star = () => <svg data-testid="icon" width="20" height="20" viewBox="0 0 24 24" />;

describe('IconButton', () => {
  it('exposes its accessible name from aria-label', () => {
    render(<IconButton aria-label="Favorite" icon={<Star />} />);
    expect(screen.getByRole('button', { name: 'Favorite' })).toBeInTheDocument();
  });

  it('hides the icon from the a11y tree (name comes from aria-label)', () => {
    render(<IconButton aria-label="Favorite" icon={<Star />} />);
    expect(screen.getByTestId('icon').parentElement).toHaveAttribute('aria-hidden', 'true');
  });

  it('defaults type to "button"', () => {
    render(<IconButton aria-label="Go" icon={<Star />} />);
    expect(screen.getByRole('button')).toHaveAttribute('type', 'button');
  });

  it('is disabled for state="disabled"', () => {
    render(<IconButton aria-label="Go" state="disabled" icon={<Star />} />);
    expect(screen.getByRole('button')).toBeDisabled();
  });

  it('fires onClick', () => {
    const onClick = vi.fn();
    render(<IconButton aria-label="Go" onClick={onClick} icon={<Star />} />);
    screen.getByRole('button').click();
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('has no axe violations across variants', async () => {
    for (const variant of ['primary', 'secondary', 'ghost'] as IconButtonVariant[]) {
      const { container, unmount } = render(
        <IconButton aria-label="Favorite" variant={variant} icon={<Star />} />,
      );
      expect(await axe(container)).toHaveNoViolations();
      unmount();
    }
  });
});
