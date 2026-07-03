import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { axe } from 'jest-axe';
import { Calendar, DatePicker, BottomSheet, FileUploader } from '../src/index.js';

describe('Calendar', () => {
  it('renders the seeded month and fires onChange with an ISO date', () => {
    const onChange = vi.fn();
    render(<Calendar month="2026-06" value="2026-06-15" onChange={onChange} />);
    expect(screen.getByRole('grid')).toHaveAccessibleName(/June 2026/);
    expect(screen.getByRole('gridcell', { name: '15' })).toHaveAttribute('aria-selected', 'true');
    fireEvent.click(screen.getByRole('gridcell', { name: '20' }));
    expect(onChange).toHaveBeenCalledWith('2026-06-20');
  });
  it('steps to the previous month', () => {
    render(<Calendar month="2026-06" />);
    fireEvent.click(screen.getByRole('button', { name: 'Previous month' }));
    expect(screen.getByRole('grid')).toHaveAccessibleName(/May 2026/);
  });
  it('is axe clean', async () => {
    const { container } = render(<Calendar month="2026-06" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('DatePicker', () => {
  it('opens the calendar at the selected month and selects a day', () => {
    const onChange = vi.fn();
    render(<DatePicker label="Date" value="2026-06-15" onChange={onChange} />);
    fireEvent.click(screen.getByRole('button', { name: 'Date' }));
    expect(screen.getByRole('grid')).toHaveAccessibleName(/June 2026/);
    fireEvent.click(screen.getByRole('gridcell', { name: '20' }));
    expect(onChange).toHaveBeenCalledWith('2026-06-20');
  });
  it('is axe clean', async () => {
    const { container } = render(<DatePicker label="Date" helper="MM / DD / YYYY" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('BottomSheet', () => {
  it('renders a labelled dialog when open and closes', () => {
    const onClose = vi.fn();
    render(
      <BottomSheet open title="Transfer money" onClose={onClose}>
        Choose an account
      </BottomSheet>,
    );
    expect(screen.getByRole('dialog', { name: 'Transfer money' })).toBeInTheDocument();
    fireEvent.click(screen.getByRole('button', { name: 'Close' }));
    expect(onClose).toHaveBeenCalled();
  });
  it('renders nothing when closed', () => {
    render(
      <BottomSheet open={false} title="Hidden">
        x
      </BottomSheet>,
    );
    expect(screen.queryByRole('dialog')).toBeNull();
  });
  it('is axe clean', async () => {
    const { container } = render(
      <BottomSheet open title="Transfer">
        Body
      </BottomSheet>,
    );
    expect(await axe(container)).toHaveNoViolations();
  });
});

describe('FileUploader', () => {
  it('emits selected files', () => {
    const onFiles = vi.fn();
    render(<FileUploader label="Upload" onFiles={onFiles} />);
    const input = document.querySelector('input[type="file"]') as HTMLInputElement;
    const file = new File(['x'], 'a.png', { type: 'image/png' });
    fireEvent.change(input, { target: { files: [file] } });
    expect(onFiles).toHaveBeenCalledWith([file]);
  });
  it('is axe clean', async () => {
    const { container } = render(<FileUploader label="Upload files" hint="PNG or PDF" />);
    expect(await axe(container)).toHaveNoViolations();
  });
});
