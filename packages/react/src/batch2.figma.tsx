// Figma Code Connect mappings for KPI (95:266), Empty State (87:166), Tooltip (69:44),
// Tabs (60:50), Accordion (86:156), Search Field (56:67).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { KPI } from './KPI.js';
import { EmptyState } from './EmptyState.js';
import { Tooltip } from './Tooltip.js';
import { Tabs } from './Tabs.js';
import { Accordion } from './Accordion.js';
import { SearchField } from './SearchField.js';
import { Button } from './Button.js';

const BASE = 'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System';

figma.connect(KPI, `${BASE}?node-id=95-266`, {
  props: {
    label: figma.string('Label'),
    value: figma.string('Value'),
    delta: figma.string('Delta'),
  },
  example: ({ label, value, delta }) => <KPI label={label} value={value} delta={delta} />,
});

figma.connect(EmptyState, `${BASE}?node-id=87-166`, {
  props: { title: figma.string('Title'), message: figma.string('Message') },
  example: ({ title, message }) => (
    <EmptyState title={title} message={message} action={<Button label="Add money" />} />
  ),
});

figma.connect(Tooltip, `${BASE}?node-id=69-44`, {
  props: { label: figma.string('Label') },
  example: ({ label }) => (
    <Tooltip label={label}>
      <button>Trigger</button>
    </Tooltip>
  ),
});

figma.connect(Tabs, `${BASE}?node-id=60-50`, {
  example: () => (
    <Tabs
      aria-label="Views"
      value="a"
      tabs={[
        { label: 'Overview', value: 'a' },
        { label: 'Activity', value: 'b' },
        { label: 'Statements', value: 'c' },
      ]}
    />
  ),
});

figma.connect(Accordion, `${BASE}?node-id=86-156`, {
  props: { title: figma.string('Title'), body: figma.string('Body') },
  example: ({ title, body }) => <Accordion title={title} body={body} />,
});

figma.connect(SearchField, `${BASE}?node-id=56-67`, {
  props: { value: figma.string('Value') },
  example: ({ value }) => <SearchField value={value} aria-label="Search" />,
});
