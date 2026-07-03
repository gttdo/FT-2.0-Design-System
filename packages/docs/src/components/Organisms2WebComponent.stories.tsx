import { useEffect, useRef } from 'react';
import type { Meta, StoryObj } from '@storybook/react';
import type { FtTopNavigationBar, FtDataTable, FtSidebar } from '@ft/web-components';
import '@ft/web-components';

const meta: Meta = {
  title: 'Organisms/Navigation & Layout (Web Component)',
  parameters: { a11y: { test: 'error' }, layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj;

const Brand = () => (
  <span style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
    <span
      style={{
        display: 'flex',
        width: 28,
        height: 28,
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: 'var(--ft-radius-md)',
        background: 'var(--ft-accent-default)',
        color: 'var(--ft-text-on-accent)',
        fontWeight: 600,
      }}
    >
      1
    </span>
    <span style={{ fontWeight: 600, color: 'var(--ft-text-primary)' }}>First Tech</span>
  </span>
);

const navIcon = (path: string) =>
  `<svg width="20" height="20" viewBox="0 0 24 24" fill="none">${path}</svg>`;

export const TopNavigationBarStory: Story = {
  name: 'Top Navigation Bar',
  render: () => {
    const ref = useRef<FtTopNavigationBar | null>(null);
    useEffect(() => {
      if (ref.current)
        ref.current.links = [
          { label: 'Accounts', href: '#', active: true },
          { label: 'Move Money', href: '#' },
          { label: 'Deposit', href: '#' },
          { label: 'More', href: '#' },
        ];
    }, []);
    return (
      <ft-top-navigation-bar ref={ref as unknown as import('react').Ref<HTMLElement>}>
        <span slot="brand">
          <Brand />
        </span>
        <span slot="actions">
          <ft-avatar type="initials" initials="AV" />
        </span>
      </ft-top-navigation-bar>
    );
  },
};

export const DataTableStory: Story = {
  name: 'Data Table',
  render: () => {
    const ref = useRef<FtDataTable | null>(null);
    useEffect(() => {
      if (ref.current) {
        ref.current.columns = [
          { key: 'date', header: 'Date' },
          { key: 'description', header: 'Description' },
          { key: 'amount', header: 'Amount', align: 'end' },
        ];
        ref.current.rows = [
          { id: '1', date: 'Jun 14', description: 'Whole Foods Market', amount: '−$42.18' },
          {
            id: '2',
            date: 'Jun 13',
            description: 'Direct deposit — Payroll',
            amount: '<span style="color:var(--ft-status-success)">+$2,450.00</span>',
          },
        ];
      }
    }, []);
    return (
      <div style={{ padding: 24 }}>
        <ft-data-table
          ref={ref as unknown as import('react').Ref<HTMLElement>}
          caption="Recent transactions"
        />
      </div>
    );
  },
};

export const RateCardStory: Story = {
  name: 'Rate Card',
  render: () => (
    <div style={{ padding: 24, width: 340 }}>
      <ft-rate-card
        eyebrow="NEW AUTO LOAN"
        rate="5.49%"
        unit="APR*"
        detail="Rates as low as, on terms up to 60 months for well-qualified members."
      >
        <ft-button slot="action" label="Apply now" />
      </ft-rate-card>
    </div>
  ),
};

export const SidebarStory: Story = {
  name: 'Sidebar',
  render: () => {
    const ref = useRef<FtSidebar | null>(null);
    useEffect(() => {
      if (ref.current)
        ref.current.items = [
          {
            label: 'Dashboard',
            href: '#',
            active: true,
            icon: navIcon(
              '<rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/><rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/><rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/><rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" stroke-width="2"/>',
            ),
          },
          {
            label: 'Accounts',
            href: '#',
            icon: navIcon(
              '<rect x="2" y="6" width="20" height="12" rx="2" stroke="currentColor" stroke-width="2"/>',
            ),
          },
          {
            label: 'Settings',
            href: '#',
            icon: navIcon('<circle cx="12" cy="12" r="3" stroke="currentColor" stroke-width="2"/>'),
          },
        ];
    }, []);
    return <ft-sidebar ref={ref as unknown as import('react').Ref<HTMLElement>} label="Main" />;
  },
};

export const HeroStory: Story = {
  name: 'Hero',
  render: () => (
    <div style={{ padding: 24 }}>
      <ft-hero
        eyebrow="FUTURE FORWARD"
        headline="Banking that moves you forward"
        subtext="One membership, every account, and rates that actually work in your favor."
      >
        <ft-button slot="actions" label="Become a member" />
        <ft-button slot="actions" variant="secondary" label="Explore rates" />
        <div
          slot="media"
          aria-hidden="true"
          style={{
            height: 260,
            borderRadius: 'var(--ft-radius-lg)',
            background: 'var(--ft-accent-subtle)',
          }}
        />
      </ft-hero>
    </div>
  ),
};

export const FooterStory: Story = {
  name: 'Footer',
  render: () => {
    const ref = useRef<import('@ft/web-components').FtFooter | null>(null);
    useEffect(() => {
      if (ref.current)
        ref.current.columns = [
          { heading: 'BANK', links: [{ label: 'Checking' }, { label: 'Savings' }] },
          { heading: 'BORROW', links: [{ label: 'Auto loans' }, { label: 'Mortgages' }] },
          { heading: 'ABOUT', links: [{ label: 'Careers' }, { label: 'Contact us' }] },
        ];
    }, []);
    return (
      <ft-footer
        ref={ref as unknown as import('react').Ref<HTMLElement>}
        tagline="Banking that puts people first."
        legal="© 2026 First Tech Federal Credit Union · Federally insured by NCUA"
      >
        <span slot="brand">
          <Brand />
        </span>
      </ft-footer>
    );
  },
};
