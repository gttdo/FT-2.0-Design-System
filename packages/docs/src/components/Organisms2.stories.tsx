import type { Meta, StoryObj } from '@storybook/react';
import {
  TopNavigationBar,
  DataTable,
  RateCard,
  Footer,
  Sidebar,
  Hero,
  Button,
  IconButton,
  SearchField,
  Avatar,
  Badge,
} from '@ft/react';
import { Bell, LayoutDashboard, Wallet, ArrowLeftRight, CreditCard, Settings } from 'lucide-react';

const meta: Meta = {
  title: 'Organisms/Navigation & Layout',
  parameters: { a11y: { test: 'error' }, layout: 'fullscreen' },
};
export default meta;
type Story = StoryObj;

const Brand = () => (
  <span className="flex items-center gap-2.5">
    <span className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-body-medium font-semibold text-fg-on-accent">
      1
    </span>
    <span className="text-body-large font-semibold text-fg">First Tech</span>
  </span>
);

export const TopNavigationBarStory: Story = {
  name: 'Top Navigation Bar',
  render: () => (
    <TopNavigationBar
      brand={<Brand />}
      links={[
        { label: 'Accounts', href: '#', active: true },
        { label: 'Move Money', href: '#' },
        { label: 'Deposit', href: '#' },
        { label: 'More', href: '#' },
      ]}
      actions={
        <>
          <div className="w-56">
            <SearchField aria-label="Search" />
          </div>
          <IconButton variant="ghost" aria-label="Notifications" icon={<Bell size={20} />} />
          <Avatar type="initials" initials="AV" />
        </>
      }
    />
  ),
};

export const DataTableStory: Story = {
  name: 'Data Table',
  render: () => (
    <div className="p-6">
      <DataTable
        caption="Recent transactions"
        columns={[
          { key: 'date', header: 'Date' },
          { key: 'description', header: 'Description' },
          { key: 'amount', header: 'Amount', align: 'end' },
          { key: 'status', header: 'Status' },
        ]}
        rows={[
          {
            id: '1',
            date: 'Jun 14',
            description: 'Whole Foods Market',
            amount: '−$42.18',
            status: <Badge type="success" emphasis="subtle" label="Posted" />,
          },
          {
            id: '2',
            date: 'Jun 13',
            description: 'Direct deposit — Payroll',
            amount: <span className="text-success">+$2,450.00</span>,
            status: <Badge type="success" emphasis="subtle" label="Posted" />,
          },
          {
            id: '3',
            date: 'Jun 12',
            description: 'Shell',
            amount: '−$58.30',
            status: <Badge type="neutral" emphasis="subtle" label="Pending" />,
          },
        ]}
      />
    </div>
  ),
};

export const RateCardStory: Story = {
  name: 'Rate Card',
  render: () => (
    <div className="p-6" style={{ width: 340 }}>
      <RateCard
        eyebrow="NEW AUTO LOAN"
        rate="5.49%"
        unit="APR*"
        detail="Rates as low as, on terms up to 60 months for well-qualified members."
        action={<Button label="Apply now" />}
      />
    </div>
  ),
};

export const SidebarStory: Story = {
  name: 'Sidebar',
  render: () => (
    <Sidebar
      brand={<Brand />}
      aria-label="Main"
      items={[
        { label: 'Dashboard', href: '#', active: true, icon: <LayoutDashboard size={20} /> },
        { label: 'Accounts', href: '#', icon: <Wallet size={20} /> },
        { label: 'Move Money', href: '#', icon: <ArrowLeftRight size={20} /> },
        { label: 'Cards', href: '#', icon: <CreditCard size={20} /> },
        { label: 'Settings', href: '#', icon: <Settings size={20} /> },
      ]}
    />
  ),
};

export const HeroStory: Story = {
  name: 'Hero',
  render: () => (
    <div className="p-6">
      <Hero
        eyebrow="FUTURE FORWARD"
        headline="Banking that moves you forward"
        subtext="One membership, every account, and rates that actually work in your favor."
        actions={
          <>
            <Button label="Become a member" />
            <Button variant="secondary" label="Explore rates" />
          </>
        }
        media={
          <div
            aria-hidden="true"
            className="h-72 w-full rounded-lg bg-accent-subtle"
            style={{ minHeight: 200 }}
          />
        }
      />
    </div>
  ),
};

export const FooterStory: Story = {
  name: 'Footer',
  render: () => (
    <Footer
      brand={<Brand />}
      tagline="Banking that puts people first."
      columns={[
        {
          heading: 'BANK',
          links: [
            { label: 'Checking' },
            { label: 'Savings' },
            { label: 'Credit cards' },
            { label: 'Certificates' },
          ],
        },
        {
          heading: 'BORROW',
          links: [
            { label: 'Auto loans' },
            { label: 'Mortgages' },
            { label: 'Personal loans' },
            { label: 'Home equity' },
          ],
        },
        {
          heading: 'ABOUT',
          links: [
            { label: 'Membership' },
            { label: 'Locations' },
            { label: 'Careers' },
            { label: 'Contact us' },
          ],
        },
      ]}
      legal="© 2026 First Tech Federal Credit Union · Federally insured by NCUA · Equal Housing Lender"
    />
  ),
};
