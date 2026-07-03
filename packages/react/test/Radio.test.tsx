import { describe, it, expect, vi } from 'vitest';
import { useState } from 'react';
import { render, screen } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Radio } from '../src/index.js';

describe('Radio', () => {
  it('renders an accessible radio associated with its label', () => {
    render(<Radio label="Email" name="contact" value="email" />);
    expect(screen.getByRole('radio', { name: 'Email' })).toBeInTheDocument();
  });

  it('reflects selected as checked', () => {
    render(<Radio label="A" selected onChange={() => {}} />);
    expect(screen.getByRole('radio')).toBeChecked();
  });

  it('is disabled for state="disabled"', () => {
    render(<Radio label="A" state="disabled" />);
    expect(screen.getByRole('radio')).toBeDisabled();
  });

  it('fires onChange when selected', () => {
    const onChange = vi.fn();
    render(<Radio label="A" onChange={onChange} />);
    screen.getByRole('radio').click();
    expect(onChange).toHaveBeenCalledOnce();
  });

  it('supports single-selection when controlled within a group', () => {
    function Group() {
      const [val, setVal] = useState('a');
      return (
        <>
          <Radio label="A" name="g" value="a" selected={val === 'a'} onChange={() => setVal('a')} />
          <Radio label="B" name="g" value="b" selected={val === 'b'} onChange={() => setVal('b')} />
        </>
      );
    }
    render(<Group />);
    const radios = screen.getAllByRole('radio');
    const a = radios[0]!;
    const b = radios[1]!;
    expect(a).toBeChecked();
    b.click();
    expect(b).toBeChecked();
    expect(a).not.toBeChecked();
  });

  it('has no axe violations (selected / unselected / disabled)', async () => {
    for (const props of [{}, { selected: true }, { state: 'disabled' as const }]) {
      const { container, unmount } = render(
        <Radio label="Option" onChange={() => {}} {...props} />,
      );
      expect(await axe(container)).toHaveNoViolations();
      unmount();
    }
  });
});
