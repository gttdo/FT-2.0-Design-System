import { describe, it, expect } from 'vitest';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Select } from '../src/index.js';

const options = (
  <>
    <option value="a">Everyday Checking</option>
    <option value="b">Savings</option>
  </>
);

describe('Select', () => {
  it('associates the label with the select', () => {
    render(<Select label="Account">{options}</Select>);
    expect(screen.getByLabelText('Account').tagName).toBe('SELECT');
  });

  it('wires helper via aria-describedby', () => {
    render(
      <Select label="Account" helper="Pick one">
        {options}
      </Select>,
    );
    const el = screen.getByLabelText('Account');
    const id = el.getAttribute('aria-describedby');
    expect(id).toBeTruthy();
    expect(document.getElementById(id!)).toHaveTextContent('Pick one');
  });

  it('marks error with aria-invalid', () => {
    render(
      <Select label="Account" state="error">
        {options}
      </Select>,
    );
    expect(screen.getByLabelText('Account')).toHaveAttribute('aria-invalid', 'true');
  });

  it('disables for state="disabled"', () => {
    render(
      <Select label="Account" state="disabled">
        {options}
      </Select>,
    );
    expect(screen.getByLabelText('Account')).toBeDisabled();
  });

  it('has no axe violations across states', async () => {
    for (const state of ['default', 'error', 'success', 'disabled'] as const) {
      const { container, unmount } = render(
        <Select label="Account" helper="Helper" required state={state}>
          {options}
        </Select>,
      );
      expect(await axe(container)).toHaveNoViolations();
      unmount();
    }
  });
});
