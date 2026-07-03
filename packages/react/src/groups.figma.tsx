// Figma Code Connect mappings for Checkbox/Radio/Chip Group (nodes 94:237 / 94:251 / 94:261).
// Validated/published with the Figma CLI (`figma connect`), not by tsc — excluded from the build.
import figma from '@figma/code-connect';
import { CheckboxGroup, RadioGroup, ChipGroup } from './groups.js';
import { Checkbox } from './Checkbox.js';
import { Radio } from './Radio.js';
import { Chip } from './Chip.js';

const BASE = 'https://www.figma.com/design/4nC8cUF7eO0tIzZfZtDI5v/FT-2.0-Design-System';

figma.connect(CheckboxGroup, `${BASE}?node-id=94-237`, {
  example: () => (
    <CheckboxGroup label="Notifications">
      <Checkbox label="Email" />
      <Checkbox label="SMS" />
    </CheckboxGroup>
  ),
});

figma.connect(RadioGroup, `${BASE}?node-id=94-251`, {
  example: () => (
    <RadioGroup label="Statement delivery">
      <Radio name="d" label="Email" />
      <Radio name="d" label="Mail" />
    </RadioGroup>
  ),
});

figma.connect(ChipGroup, `${BASE}?node-id=94-261`, {
  example: () => (
    <ChipGroup label="Filter by">
      <Chip label="All" selected />
      <Chip label="Checking" />
    </ChipGroup>
  ),
});
