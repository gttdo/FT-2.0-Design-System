import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'jest-axe';
import {
  SettingsList,
  SettingsListItem,
  KPIRow,
  ProductCard,
  ArticleCard,
  TabsPanel,
  Form,
  Switch,
  Button,
} from '../src/index.js';

describe('SettingsList', () => {
  it('renders rows with controls, values and links', () => {
    render(
      <SettingsList>
        <SettingsListItem
          label="Face ID"
          description="Use Face ID"
          control={<Switch aria-label="Face ID" />}
        />
        <SettingsListItem label="Language" value="English" href="/lang" />
      </SettingsList>,
    );
    expect(screen.getByText('Face ID')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Language/ })).toHaveAttribute('href', '/lang');
  });
  it('is axe clean', async () => {
    const { container } = render(
      <SettingsList>
        <SettingsListItem label="Statements" href="/s" />
      </SettingsList>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('KPIRow', () => {
  const items = [
    {
      id: '1',
      label: 'Total balance',
      value: '$12,480.55',
      delta: '↑ 3.2%',
      deltaType: 'positive' as const,
    },
    { id: '2', label: 'Spending', value: '$1,940.12' },
  ];
  it('renders one KPI per item', () => {
    render(<KPIRow items={items} />);
    expect(screen.getByText('Total balance')).toBeInTheDocument();
    expect(screen.getByText('Spending')).toBeInTheDocument();
  });
  it('is axe clean', async () => {
    const { container } = render(<KPIRow items={items} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('ProductCard', () => {
  it('renders the title, rate and action', () => {
    render(
      <ProductCard
        eyebrow="AUTO LOAN"
        title="Refinance and save"
        description="Move your loan."
        rate="5.49%"
        unit="APR*"
        action={<Button variant="secondary" label="Learn more" />}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Refinance and save' })).toBeInTheDocument();
    expect(screen.getByText('5.49%')).toBeInTheDocument();
  });
  it('is axe clean', async () => {
    const { container } = render(<ProductCard title="Refi" rate="5.49%" unit="APR*" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('ArticleCard', () => {
  it('links the title and the read-more', () => {
    render(<ArticleCard meta="ARTICLE" title="Build your fund" excerpt="Steps." href="/a" />);
    const links = screen.getAllByRole('link');
    expect(links.every((l) => l.getAttribute('href') === '/a')).toBe(true);
  });
  it('is axe clean', async () => {
    const { container } = render(<ArticleCard title="Article" href="/a" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('TabsPanel', () => {
  const tabs = [
    { label: 'Overview', value: 'overview' },
    { label: 'Activity', value: 'activity' },
  ];
  it('renders the tabs and panel content', () => {
    const onChange = vi.fn();
    render(
      <TabsPanel tabs={tabs} value="overview" onChange={onChange} aria-label="Views">
        <p>Panel body</p>
      </TabsPanel>,
    );
    expect(screen.getByRole('tab', { name: 'Overview' })).toHaveAttribute('aria-selected', 'true');
    expect(screen.getByText('Panel body')).toBeInTheDocument();
    fireEvent.click(screen.getByRole('tab', { name: 'Activity' }));
    expect(onChange).toHaveBeenCalledWith('activity');
  });
  it('is axe clean', async () => {
    const { container } = render(
      <TabsPanel tabs={tabs} value="overview">
        <p>Body</p>
      </TabsPanel>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Form', () => {
  it('associates the heading with the form and submits', () => {
    const onSubmit = vi.fn((e) => e.preventDefault());
    render(
      <Form
        title="Transfer money"
        description="Move money."
        onSubmit={onSubmit}
        footer={<Button type="submit" label="Review" />}
      >
        <input aria-label="Amount" />
      </Form>,
    );
    expect(screen.getByRole('form', { name: 'Transfer money' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Review' }));
    expect(onSubmit).toHaveBeenCalled();
  });
  it('is axe clean', async () => {
    const { container } = render(
      <Form title="Form">
        <input aria-label="Field" />
      </Form>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
