// Figma Code Connect for Top Navigation Bar (129:56), Data Table (133:146), Rate Card (135:172),
// Footer (136:156), Sidebar (140:253), Hero (144:276).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { TopNavigationBar } from './TopNavigationBar.js';
import { DataTable } from './DataTable.js';
import { RateCard } from './RateCard.js';
import { Footer } from './Footer.js';
import { Sidebar } from './Sidebar.js';
import { Hero } from './Hero.js';
import { Button } from './Button.js';

const BASE = 'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System';

figma.connect(TopNavigationBar, `${BASE}?node-id=129-56`, {
  example: () => (
    <TopNavigationBar
      brand={<span>First Tech</span>}
      links={[
        { label: 'Accounts', href: '#', active: true },
        { label: 'Move Money', href: '#' },
        { label: 'Deposit', href: '#' },
        { label: 'More', href: '#' },
      ]}
    />
  ),
});

figma.connect(DataTable, `${BASE}?node-id=133-146`, {
  example: () => (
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
          status: 'Posted',
        },
      ]}
    />
  ),
});

figma.connect(RateCard, `${BASE}?node-id=135-172`, {
  props: {
    eyebrow: figma.string('Eyebrow'),
    rate: figma.string('Rate'),
    detail: figma.string('Detail'),
  },
  example: ({ eyebrow, rate, detail }) => (
    <RateCard
      eyebrow={eyebrow}
      rate={rate}
      unit="APR*"
      detail={detail}
      action={<Button label="Apply now" />}
    />
  ),
});

figma.connect(Footer, `${BASE}?node-id=136-156`, {
  example: () => (
    <Footer
      brand={<span>First Tech</span>}
      tagline="Banking that puts people first."
      columns={[
        { heading: 'BANK', links: [{ label: 'Checking' }, { label: 'Savings' }] },
        { heading: 'BORROW', links: [{ label: 'Auto loans' }, { label: 'Mortgages' }] },
        { heading: 'ABOUT', links: [{ label: 'Careers' }, { label: 'Contact us' }] },
      ]}
      legal="© 2026 First Tech Federal Credit Union · Federally insured by NCUA"
    />
  ),
});

figma.connect(Sidebar, `${BASE}?node-id=140-253`, {
  example: () => (
    <Sidebar
      brand={<span>First Tech</span>}
      items={[
        { label: 'Dashboard', href: '#', active: true },
        { label: 'Accounts', href: '#' },
        { label: 'Move Money', href: '#' },
        { label: 'Settings', href: '#' },
      ]}
    />
  ),
});

figma.connect(Hero, `${BASE}?node-id=144-276`, {
  props: { headline: figma.string('Headline'), subtext: figma.string('Subtext') },
  example: ({ headline, subtext }) => (
    <Hero
      eyebrow="FUTURE FORWARD"
      headline={headline}
      subtext={subtext}
      actions={
        <>
          <Button label="Become a member" />
          <Button variant="secondary" label="Explore rates" />
        </>
      }
    />
  ),
});
