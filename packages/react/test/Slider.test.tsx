import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Slider } from '../src/index.js';

describe('Slider', () => {
  it('exposes slider semantics with the current value', () => {
    render(<Slider value={40} aria-label="Volume" onChange={() => {}} />);
    const slider = screen.getByRole('slider', { name: 'Volume' });
    expect(slider).toHaveValue('40');
  });

  it('is disabled for state="disabled"', () => {
    render(<Slider value={40} state="disabled" aria-label="Volume" />);
    expect(screen.getByRole('slider')).toBeDisabled();
  });

  it('fires onChange when moved', () => {
    const onChange = vi.fn();
    render(<Slider value={40} aria-label="Volume" onChange={onChange} />);
    const slider = screen.getByRole('slider');
    fireEvent.change(slider, { target: { value: '55' } });
    expect(onChange).toHaveBeenCalled();
  });

  it('respects min/max/step', () => {
    render(<Slider value={5} min={0} max={10} step={1} aria-label="Level" onChange={() => {}} />);
    const slider = screen.getByRole('slider');
    expect(slider).toHaveAttribute('min', '0');
    expect(slider).toHaveAttribute('max', '10');
  });

  it('has no axe violations (default + disabled)', async () => {
    for (const state of ['default', 'disabled'] as const) {
      const { container, unmount } = render(
        <Slider value={60} state={state} aria-label="Volume" onChange={() => {}} />,
      );
      expect(await axe(container)).toHaveNoViolations();
      unmount();
    }
  });
});
