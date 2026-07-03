import { describe, it, expect, vi } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { SegmentedControl } from '../src/index.js';

const OPTS = [
  { label: 'Day', value: 'day' },
  { label: 'Week', value: 'week' },
  { label: 'Month', value: 'month' },
];

describe('SegmentedControl', () => {
  it('renders a labelled group of segments', () => {
    render(<SegmentedControl options={OPTS} value="week" aria-label="Range" />);
    expect(screen.getByRole('group', { name: 'Range' })).toBeInTheDocument();
    expect(screen.getAllByRole('button')).toHaveLength(3);
  });

  it('marks the selected segment with aria-pressed', () => {
    render(<SegmentedControl options={OPTS} value="week" aria-label="Range" />);
    expect(screen.getByRole('button', { name: 'Week' })).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByRole('button', { name: 'Day' })).toHaveAttribute('aria-pressed', 'false');
  });

  it('calls onChange with the clicked value', () => {
    const onChange = vi.fn();
    render(<SegmentedControl options={OPTS} value="day" onChange={onChange} aria-label="Range" />);
    screen.getByRole('button', { name: 'Month' }).click();
    expect(onChange).toHaveBeenCalledWith('month');
  });

  it('has no axe violations', async () => {
    const { container } = render(
      <SegmentedControl options={OPTS} value="week" aria-label="Range" />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
