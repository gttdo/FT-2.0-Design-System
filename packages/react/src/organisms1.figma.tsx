// Figma Code Connect for Card (149:341), Section Header (123:20), Account Card (125:22),
// Transaction Row (126:9), Transaction List (127:10).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { Card } from './Card.js';
import { SectionHeader } from './SectionHeader.js';
import { AccountCard } from './AccountCard.js';
import { TransactionRow } from './TransactionRow.js';
import { TransactionList } from './TransactionList.js';
import { Button } from './Button.js';

const BASE = 'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System';

figma.connect(Card, `${BASE}?node-id=149-341`, {
  props: {
    variant: figma.enum('Style', { Elevated: 'elevated', Outlined: 'outlined' }),
  },
  example: ({ variant }) => <Card variant={variant}>Content slot</Card>,
});

figma.connect(SectionHeader, `${BASE}?node-id=123-20`, {
  props: { title: figma.string('Title'), subtitle: figma.string('Subtitle') },
  example: ({ title, subtitle }) => (
    <SectionHeader
      title={title}
      subtitle={subtitle}
      action={<Button variant="ghost" label="View all" />}
    />
  ),
});

figma.connect(AccountCard, `${BASE}?node-id=125-22`, {
  props: { name: figma.string('Account Name'), balance: figma.string('Balance') },
  example: ({ name, balance }) => (
    <AccountCard
      meta="CHECKING · ••1234"
      name={name}
      balance={balance}
      actions={
        <>
          <Button variant="secondary" size="small" label="Transfer" />
          <Button variant="secondary" size="small" label="Deposit" />
        </>
      }
    />
  ),
});

figma.connect(TransactionRow, `${BASE}?node-id=126-9`, {
  props: {
    merchant: figma.string('Merchant'),
    meta: figma.string('Date'),
    amount: figma.string('Amount'),
  },
  example: ({ merchant, meta, amount }) => (
    <TransactionRow merchant={merchant} meta={meta} amount={amount} />
  ),
});

figma.connect(TransactionList, `${BASE}?node-id=127-10`, {
  example: () => (
    <TransactionList
      title="Recent activity"
      subtitle="Last 30 days"
      action={<Button variant="ghost" label="View all" />}
      items={[
        { id: '1', merchant: 'Whole Foods Market', meta: 'Jun 14 · Groceries', amount: '−$42.18' },
        {
          id: '2',
          merchant: 'Direct deposit — Payroll',
          meta: 'Jun 13 · Deposit',
          amount: '+$2,450.00',
          amountType: 'positive',
        },
      ]}
    />
  ),
});
