import { LitElement, html, css, svg } from 'lit';

// Mirrors the React Progress and Figma component "Progress Indicator" (node 46:31). Adds a `value`
// (0–100). Exposes role="progressbar" via ARIA reflection on the host.

export type FtProgressType = 'linear' | 'circular';

const SIZE = 48;
const STROKE = 5;
const R = (SIZE - STROKE) / 2;
const C = 2 * Math.PI * R;
const clamp = (n: number) => Math.max(0, Math.min(100, n));

export class FtProgress extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      width: 100%;
    }
    :host([type='circular']) {
      width: auto;
    }
    .track {
      height: var(--ft-space-2);
      width: 100%;
      overflow: hidden;
      border-radius: 9999px;
      background: var(--ft-border-strong);
    }
    .bar {
      height: 100%;
      border-radius: 9999px;
      background: var(--ft-accent-default);
      transition: width 200ms ease;
    }
    .arc {
      transition: stroke-dashoffset 200ms ease;
    }
  `;

  static override properties = {
    type: { type: String, reflect: true },
    value: { type: Number },
  };

  declare type: FtProgressType;
  declare value: number;

  constructor() {
    super();
    this.type = 'linear';
    this.value = 0;
  }

  override updated() {
    const pct = Math.round(clamp(this.value));
    this.setAttribute('role', 'progressbar');
    this.setAttribute('aria-valuenow', String(pct));
    this.setAttribute('aria-valuemin', '0');
    this.setAttribute('aria-valuemax', '100');
  }

  override render() {
    const pct = clamp(this.value);
    if (this.type === 'circular') {
      return html`<svg
        width=${SIZE}
        height=${SIZE}
        viewBox="0 0 ${SIZE} ${SIZE}"
        aria-hidden="true"
      >
        ${svg`<circle cx=${SIZE / 2} cy=${SIZE / 2} r=${R} fill="none" stroke="var(--ft-border-strong)" stroke-width=${STROKE}></circle>`}
        ${svg`<circle class="arc" cx=${SIZE / 2} cy=${SIZE / 2} r=${R} fill="none" stroke="var(--ft-accent-default)" stroke-width=${STROKE} stroke-linecap="round" stroke-dasharray=${C} stroke-dashoffset=${C * (1 - pct / 100)} transform="rotate(-90 ${SIZE / 2} ${SIZE / 2})"></circle>`}
      </svg>`;
    }
    return html`<div class="track" aria-hidden="true">
      <div class="bar" style="width: ${pct}%"></div>
    </div>`;
  }
}

if (!customElements.get('ft-progress')) {
  customElements.define('ft-progress', FtProgress);
}

declare global {
  interface HTMLElementTagNameMap {
    'ft-progress': FtProgress;
  }
}
