import { LitElement, html, css, svg } from 'lit';

// Mirrors the React Calendar and Figma component "Calendar" (node 85:143). Month grid with header,
// weekday row and day cells. Selected day fills accent; today gets an accent outline. Dates are ISO
// `YYYY-MM-DD` strings for a framework-neutral API. Compiled shadow-DOM.

const WEEKDAYS = ['S', 'M', 'T', 'W', 'T', 'F', 'S'];
const iso = (y: number, m: number, d: number) =>
  `${y}-${String(m + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;

function buildGrid(year: number, month: number) {
  const first = new Date(year, month, 1).getDay();
  const cells: Array<{ key: string; day: number; inMonth: boolean }> = [];
  const prevDays = new Date(year, month, 0).getDate();
  for (let i = first - 1; i >= 0; i--)
    cells.push({ key: iso(year, month - 1, prevDays - i), day: prevDays - i, inMonth: false });
  const days = new Date(year, month + 1, 0).getDate();
  for (let d = 1; d <= days; d++) cells.push({ key: iso(year, month, d), day: d, inMonth: true });
  let next = 1;
  while (cells.length < 42)
    cells.push({ key: iso(year, month + 1, next), day: next++, inMonth: false });
  return cells;
}

export class FtCalendar extends LitElement {
  static override styles = css`
    :host {
      display: inline-block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .cal {
      display: inline-flex;
      flex-direction: column;
      gap: var(--ft-space-2);
      padding: var(--ft-space-3);
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-md);
      background: var(--ft-bg-surface-raised);
    }
    .header {
      display: flex;
      align-items: center;
    }
    .nav {
      display: flex;
      flex-shrink: 0;
      border: 0;
      padding: var(--ft-space-1);
      background: transparent;
      color: var(--ft-text-secondary);
      cursor: pointer;
      outline: 0;
      border-radius: var(--ft-radius-sm);
    }
    .nav:hover {
      color: var(--ft-text-primary);
    }
    .nav:focus-visible {
      box-shadow: 0 0 0 2px var(--ft-focus-ring);
    }
    .month {
      flex: 1;
      text-align: center;
      font-size: var(--ft-font-size-body-large);
      font-weight: 500;
      color: var(--ft-text-primary);
    }
    .grid {
      display: grid;
      grid-template-columns: repeat(7, 1fr);
      gap: 2px;
      text-align: center;
    }
    .row {
      display: contents;
    }
    .wd {
      padding: var(--ft-space-1) 0;
      font-size: var(--ft-font-size-caption);
      color: var(--ft-text-tertiary);
    }
    .day {
      display: flex;
      align-items: center;
      justify-content: center;
      justify-self: center;
      width: 36px;
      height: 36px;
      border: 0;
      border-radius: var(--ft-radius-full);
      background: transparent;
      color: var(--ft-text-primary);
      font: inherit;
      font-size: var(--ft-font-size-body-small);
      cursor: pointer;
      outline: 0;
    }
    .day.muted {
      color: var(--ft-text-tertiary);
    }
    .day:hover:not(.selected) {
      background: var(--ft-accent-subtle);
    }
    .day.today:not(.selected) {
      box-shadow: inset 0 0 0 1px var(--ft-accent-default);
    }
    .day.selected {
      background: var(--ft-accent-default);
      color: var(--ft-text-on-accent);
    }
    .day:focus-visible {
      box-shadow: 0 0 0 2px var(--ft-focus-ring);
    }
  `;

  static override properties = {
    value: { type: String },
    month: { type: String },
    _view: { state: true },
  };
  declare value?: string;
  declare month?: string;
  declare _view: { year: number; month: number };

  constructor() {
    super();
    const now = new Date();
    this._view = { year: now.getFullYear(), month: now.getMonth() };
  }

  override willUpdate(changed: Map<string, unknown>) {
    if (changed.has('month') || changed.has('value')) {
      const seed = this.month ?? this.value;
      if (seed) {
        const [y, m] = seed.split('-').map(Number);
        if (y && m) this._view = { year: y, month: m - 1 };
      }
    }
  }

  private _step(delta: number) {
    const d = new Date(this._view.year, this._view.month + delta, 1);
    this._view = { year: d.getFullYear(), month: d.getMonth() };
  }

  private _pick(key: string) {
    this.value = key;
    this.dispatchEvent(
      new CustomEvent('change', { detail: { value: key }, bubbles: true, composed: true }),
    );
  }

  override render() {
    const now = new Date();
    const today = iso(now.getFullYear(), now.getMonth(), now.getDate());
    const label = new Date(this._view.year, this._view.month, 1).toLocaleDateString(undefined, {
      month: 'long',
      year: 'numeric',
    });
    const cells = buildGrid(this._view.year, this._view.month);
    return html`<div class="cal">
      <div class="header">
        <button
          class="nav"
          type="button"
          aria-label="Previous month"
          @click=${() => this._step(-1)}
        >
          ${svg`<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="m15 18-6-6 6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>`}
        </button>
        <div class="month" aria-live="polite">${label}</div>
        <button class="nav" type="button" aria-label="Next month" @click=${() => this._step(1)}>
          ${svg`<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="m9 18 6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>`}
        </button>
      </div>
      <div class="grid" role="grid" aria-label=${label}>
        <div class="row" role="row">
          ${WEEKDAYS.map((w) => html`<span class="wd" role="columnheader">${w}</span>`)}
        </div>
        ${[0, 1, 2, 3, 4, 5].map(
          (wk) =>
            html`<div class="row" role="row">
              ${cells.slice(wk * 7, wk * 7 + 7).map((c) => {
                const selected = c.key === this.value;
                const isToday = c.key === today;
                return html`<button
                  class="day ${selected ? 'selected' : ''} ${c.inMonth ? '' : 'muted'} ${
                    isToday ? 'today' : ''
                  }"
                  type="button"
                  role="gridcell"
                  aria-selected=${selected ? 'true' : 'false'}
                  @click=${() => this._pick(c.key)}
                >
                  ${c.day}
                </button>`;
              })}
            </div>`,
        )}
      </div>
    </div>`;
  }
}

if (!customElements.get('ft-calendar')) customElements.define('ft-calendar', FtCalendar);

declare global {
  interface HTMLElementTagNameMap {
    'ft-calendar': FtCalendar;
  }
}
