import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import {
  TopNavigationBar,
  DataTable,
  RateCard,
  Footer,
  Sidebar,
  Hero,
  Button,
} from '../src/index.js';

describe('TopNavigationBar', () => {
  const links = [
    { label: 'Accounts', href: '/a', active: true },
    { label: 'Move Money', href: '/m' },
  ];
  it('marks the active link', () => {
    render(<TopNavigationBar links={links} brand={<span>First Tech</span>} />);
    expect(screen.getByRole('link', { name: 'Accounts' })).toHaveAttribute('aria-current', 'page');
  });
  it('is axe clean', async () => {
    const { container } = render(<TopNavigationBar links={links} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('DataTable', () => {
  const columns = [
    { key: 'date', header: 'Date' },
    { key: 'amount', header: 'Amount', align: 'end' as const },
  ];
  const rows = [
    { id: '1', date: 'Jun 14', amount: '−$42.18' },
    { id: '2', date: 'Jun 13', amount: '+$2,450.00' },
  ];
  it('renders column headers and a row per record', () => {
    render(<DataTable columns={columns} rows={rows} caption="Transactions" />);
    expect(screen.getByRole('columnheader', { name: 'Amount' })).toBeInTheDocument();
    expect(screen.getAllByRole('row')).toHaveLength(3); // header + 2
  });
  it('is axe clean', async () => {
    const { container } = render(
      <DataTable columns={columns} rows={rows} caption="Transactions" />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('RateCard', () => {
  it('renders the rate and unit', () => {
    render(<RateCard eyebrow="NEW AUTO LOAN" rate="5.49%" unit="APR*" detail="As low as" />);
    expect(screen.getByText('5.49%')).toBeInTheDocument();
    expect(screen.getByText('APR*')).toBeInTheDocument();
  });
  it('is axe clean', async () => {
    const { container } = render(
      <RateCard rate="5.49%" unit="APR*" action={<Button label="Apply now" />} />,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Footer', () => {
  const columns = [
    { heading: 'BANK', links: [{ label: 'Checking' }, { label: 'Savings' }] },
    { heading: 'ABOUT', links: [{ label: 'Careers' }] },
  ];
  it('renders link columns as labelled navs', () => {
    render(<Footer columns={columns} tagline="Banking first." legal="© 2026" />);
    expect(screen.getByRole('navigation', { name: 'BANK' })).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Checking' })).toBeInTheDocument();
  });
  it('is axe clean', async () => {
    const { container } = render(<Footer columns={columns} legal="© 2026" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Sidebar', () => {
  const items = [
    { label: 'Dashboard', href: '/d', active: true },
    { label: 'Accounts', href: '/a' },
  ];
  it('marks the active item', () => {
    render(<Sidebar items={items} aria-label="Main" />);
    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('aria-current', 'page');
  });
  it('is axe clean', async () => {
    const { container } = render(<Sidebar items={items} />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('Hero', () => {
  it('renders a headline and actions', () => {
    render(
      <Hero
        eyebrow="FUTURE FORWARD"
        headline="Banking that moves you"
        subtext="One membership."
        actions={<Button label="Join now" />}
      />,
    );
    expect(screen.getByRole('heading', { name: 'Banking that moves you' })).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Join now' })).toBeInTheDocument();
  });
  it('is axe clean', async () => {
    const { container } = render(<Hero headline="Hello" subtext="World" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
