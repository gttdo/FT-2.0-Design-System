import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { CheckboxGroup, RadioGroup, ChipGroup, Checkbox, Radio, Chip } from '../src/index.js';

describe('groups', () => {
  it('CheckboxGroup labels a group of checkboxes', () => {
    render(
      <CheckboxGroup label="Notifications">
        <Checkbox label="Email" />
        <Checkbox label="SMS" />
      </CheckboxGroup>,
    );
    expect(screen.getByRole('group', { name: 'Notifications' })).toBeInTheDocument();
    expect(screen.getAllByRole('checkbox')).toHaveLength(2);
  });

  it('RadioGroup exposes role="radiogroup"', () => {
    render(
      <RadioGroup label="Delivery">
        <Radio name="d" label="Email" />
        <Radio name="d" label="Mail" />
      </RadioGroup>,
    );
    expect(screen.getByRole('radiogroup', { name: 'Delivery' })).toBeInTheDocument();
  });

  it('ChipGroup labels a group of chips', () => {
    render(
      <ChipGroup label="Filter by">
        <Chip label="All" selected />
        <Chip label="Checking" />
      </ChipGroup>,
    );
    expect(screen.getByRole('group', { name: 'Filter by' })).toBeInTheDocument();
  });

  it('have no axe violations', async () => {
    const { container } = render(
      <div>
        <CheckboxGroup label="Notifications">
          <Checkbox label="Email" />
        </CheckboxGroup>
        <RadioGroup label="Delivery">
          <Radio name="d" label="Email" />
        </RadioGroup>
        <ChipGroup label="Filter by">
          <Chip label="All" />
        </ChipGroup>
      </div>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});
