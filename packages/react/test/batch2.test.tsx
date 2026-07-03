import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'jest-axe';
import { KPI, EmptyState, Tooltip, Tabs, Accordion, SearchField, Button } from '../src/index.js';

describe('KPI', () => {
  it('renders label, value and delta', () => {
    render(<KPI label="Total balance" value="$12,480.55" delta="↑ 3.2%" deltaType="positive" />);
    expect(screen.getByText('Total balance')).toBeInTheDocument();
    expect(screen.getByText('$12,480.55')).toBeInTheDocument();
  });
  it('is axe clean', async () => {
    const { container } = render(<KPI label="A" value="1" delta="b" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('EmptyState', () => {
  it('renders title, message and action', () => {
    render(
      <EmptyState
        title="No transactions yet"
        message="They will show up here."
        action={<Button label="Add money" />}
      />,
    );
    expect(screen.getByRole('heading', { name: 'No transactions yet' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Add money' })).toBeInTheDocument();
  });
  it('is axe clean', async () => {
    const { container } = render(<EmptyState title="Empty" message="Nothing here" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Tooltip', () => {
  it('associates the tooltip with the trigger', () => {
    render(
      <Tooltip label="More info">
        <button>Trigger</button>
      </Tooltip>,
    );
    expect(screen.getByRole('tooltip')).toHaveTextContent('More info');
  });
});

describe('Tabs', () => {
  it('marks the selected tab and fires onChange', () => {
    const onChange = vi.fn();
    render(
      <Tabs
        aria-label="Views"
        value="a"
        onChange={onChange}
        tabs={[
          { label: 'Overview', value: 'a' },
          { label: 'Activity', value: 'b' },
        ]}
      />,
    );
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true');
    screen.getByRole('tab', { name: 'Activity' }).click();
    expect(onChange).toHaveBeenCalledWith('b');
  });
  it('is axe clean', async () => {
    const { container } = render(
      <Tabs aria-label="Views" value="a" tabs={[{ label: 'A', value: 'a' }]} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Accordion', () => {
  it('toggles its panel', () => {
    render(
      <Accordion title="How do I transfer?" body="Go to Move Money." defaultExpanded={false} />,
    );
    const header = screen.getByRole('button', { name: 'How do I transfer?' });
    expect(header).toHaveAttribute('aria-expanded', 'false');
    fireEvent.click(header);
    expect(header).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Go to Move Money.')).toBeInTheDocument();
  });
  it('is axe clean when expanded', async () => {
    const { container } = render(<Accordion title="Q" body="A" defaultExpanded />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('SearchField', () => {
  it('is a labelled search input; clear button appears with a value', () => {
    const onClear = vi.fn();
    render(<SearchField value="visa" onClear={onClear} aria-label="Search transactions" />);
    expect(screen.getByRole('searchbox', { name: 'Search transactions' })).toHaveValue('visa');
    screen.getByRole('button', { name: 'Clear search' }).click();
    expect(onClear).toHaveBeenCalled();
  });
  it('is axe clean', async () => {
    const { container } = render(<SearchField aria-label="Search" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
