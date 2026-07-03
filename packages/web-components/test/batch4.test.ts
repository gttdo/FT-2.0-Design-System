import { describe, it, expect, afterEach } from 'vitest';
import axe from 'axe-core';
import '../src/index.js';
import type { FtCalendar, FtDatePicker, FtBottomSheet, FtFileUploader } from '../src/index.js';

afterEach(() => {
  document.body.innerHTML = '';
});

describe('batch 4 web components', () => {
  it('are all defined', () => {
    for (const t of ['ft-calendar', 'ft-date-picker', 'ft-bottom-sheet', 'ft-file-uploader'])
      expect(customElements.get(t), t).toBeTruthy();
  });

  it('ft-calendar marks the selected day and emits an ISO date', async () => {
    document.body.innerHTML = '<ft-calendar month="2026-06" value="2026-06-15"></ft-calendar>';
    const el = document.body.querySelector('ft-calendar') as FtCalendar;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[aria-selected="true"]')!.textContent!.trim()).toBe('15');
    let detail: unknown;
    el.addEventListener('change', (e) => (detail = (e as CustomEvent).detail));
    const cells = Array.from(el.shadowRoot!.querySelectorAll('.day')) as HTMLButtonElement[];
    cells.find((c) => c.textContent!.trim() === '20')!.click();
    expect(detail).toEqual({ value: '2026-06-20' });
  });

  it('ft-date-picker toggles the calendar popover', async () => {
    document.body.innerHTML = '<ft-date-picker label="Date" value="2026-06-01"></ft-date-picker>';
    const el = document.body.querySelector('ft-date-picker') as FtDatePicker;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('ft-calendar')).toBeNull();
    (el.shadowRoot!.querySelector('.field') as HTMLButtonElement).click();
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('ft-calendar')).toBeTruthy();
  });

  it('ft-bottom-sheet renders a dialog only when open and closes', async () => {
    document.body.innerHTML = '<ft-bottom-sheet heading="Transfer"></ft-bottom-sheet>';
    const el = document.body.querySelector('ft-bottom-sheet') as FtBottomSheet;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[role="dialog"]')).toBeNull();
    el.open = true;
    await el.updateComplete;
    expect(el.shadowRoot!.querySelector('[role="dialog"]')).toBeTruthy();
    (el.shadowRoot!.querySelector('[aria-label="Close"]') as HTMLButtonElement).click();
    expect(el.open).toBe(false);
  });

  it('ft-file-uploader emits selected files', async () => {
    document.body.innerHTML = '<ft-file-uploader label="Upload"></ft-file-uploader>';
    const el = document.body.querySelector('ft-file-uploader') as FtFileUploader;
    await el.updateComplete;
    let detail: { files: File[] } | undefined;
    el.addEventListener('files', (e) => (detail = (e as CustomEvent).detail));
    const input = el.shadowRoot!.querySelector('input') as HTMLInputElement;
    const file = new File(['x'], 'a.png', { type: 'image/png' });
    Object.defineProperty(input, 'files', { value: [file], configurable: true });
    input.dispatchEvent(new Event('change'));
    expect(detail!.files[0]!.name).toBe('a.png');
  });

  it('have no axe violations', async () => {
    document.body.innerHTML =
      '<ft-calendar month="2026-06"></ft-calendar><ft-file-uploader label="Upload"></ft-file-uploader>';
    await (document.body.querySelector('ft-calendar') as FtCalendar).updateComplete;
    const results = await axe.run(document.body, { rules: { region: { enabled: false } } });
    expect(results.violations).toEqual([]);
  });
});
