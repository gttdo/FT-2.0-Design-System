// Figma Code Connect mappings for Breadcrumbs (66:42), Pagination (66:89), Stepper (95:258).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { Breadcrumbs } from './Breadcrumbs.js';
import { Pagination } from './Pagination.js';
import { Stepper } from './Stepper.js';

const BASE = 'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System';

figma.connect(Breadcrumbs, `${BASE}?node-id=66-42`, {
  example: () => (
    <Breadcrumbs
      items={[
        { label: 'Home', href: '#' },
        { label: 'Accounts', href: '#' },
        { label: 'Checking' },
      ]}
    />
  ),
});

figma.connect(Pagination, `${BASE}?node-id=66-89`, {
  example: () => <Pagination page={1} count={8} />,
});

figma.connect(Stepper, `${BASE}?node-id=95-258`, {
  example: () => <Stepper value={2} min={0} max={9} aria-label="Quantity" />,
});
