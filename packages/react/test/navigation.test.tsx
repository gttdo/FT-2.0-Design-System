import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Breadcrumbs, Pagination, Stepper } from '../src/index.js';

const crumbs = [
  { label: 'Home', href: '#' },
  { label: 'Accounts', href: '#' },
  { label: 'Checking' },
];

describe('Breadcrumbs', () => {
  it('renders a labelled nav with the last crumb as current', () => {
    render(<Breadcrumbs items={crumbs} />);
    expect(screen.getByRole('navigation', { name: 'Breadcrumb' })).toBeInTheDocument();
    expect(screen.getByText('Checking')).toHaveAttribute('aria-current', 'page');
    expect(screen.getByRole('link', { name: 'Home' })).toBeInTheDocument();
  });
  it('has no axe violations', async () => {
    const { container } = render(<Breadcrumbs items={crumbs} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Pagination', () => {
  it('marks the current page and calls onChange', () => {
    const onChange = vi.fn();
    render(<Pagination page={2} count={10} onChange={onChange} />);
    expect(screen.getByRole('button', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page');
    screen.getByRole('button', { name: 'Next page' }).click();
    expect(onChange).toHaveBeenCalledWith(3);
  });
  it('disables prev on the first page', () => {
    render(<Pagination page={1} count={5} />);
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();
  });
  it('has no axe violations', async () => {
    const { container } = render(<Pagination page={3} count={20} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Stepper', () => {
  it('increments and decrements within bounds', () => {
    const onChange = vi.fn();
    render(<Stepper value={2} min={0} max={5} onChange={onChange} aria-label="Quantity" />);
    screen.getByRole('button', { name: 'Increase' }).click();
    expect(onChange).toHaveBeenCalledWith(3);
    screen.getByRole('button', { name: 'Decrease' }).click();
    expect(onChange).toHaveBeenCalledWith(1);
  });
  it('disables at bounds', () => {
    render(<Stepper value={0} min={0} max={5} aria-label="Quantity" />);
    expect(screen.getByRole('button', { name: 'Decrease' })).toBeDisabled();
  });
  it('has no axe violations', async () => {
    const { container } = render(<Stepper value={2} aria-label="Quantity" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
