import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React KPI and Figma component "KPI" (node 95:266). Compiled shadow-DOM CSS.

export type FtKPIDelta = 'positive' | 'negative' | 'neutral';

export class FtKPI extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }
    .card {
      display: flex;
      flex-direction: column;
      gap: var(--ft-space-1);
      padding: var(--ft-space-4);
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-md);
      background: var(--ft-bg-surface);
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .label {
      font-size: var(--ft-font-size-label-small);
      color: var(--ft-text-secondary);
    }
    .value {
      font-size: var(--ft-font-size-heading-h2);
      font-weight: 700;
      color: var(--ft-text-primary);
    }
    .delta {
      font-size: var(--ft-font-size-body-small);
      color: var(--ft-status-success);
    }
    :host([delta-type='negative']) .delta {
      color: var(--ft-status-error);
    }
    :host([delta-type='neutral']) .delta {
      color: var(--ft-text-secondary);
    }
  `;

  static override properties = {
    label: { type: String },
    value: { type: String },
    delta: { type: String },
    deltaType: { type: String, attribute: 'delta-type', reflect: true },
  };
  declare label?: string;
  declare value?: string;
  declare delta?: string;
  declare deltaType: FtKPIDelta;

  constructor() {
    super();
    this.deltaType = 'positive';
  }

  override render() {
    return html`<div class="card">
      ${this.label ? html`<span class="label">${this.label}</span>` : nothing}
      ${this.value ? html`<span class="value">${this.value}</span>` : nothing}
      ${this.delta ? html`<span class="delta">${this.delta}</span>` : nothing}
    </div>`;
  }
}

if (!customElements.get('ft-kpi')) customElements.define('ft-kpi', FtKPI);

declare global {
  interface HTMLElementTagNameMap {
    'ft-kpi': FtKPI;
  }
}
