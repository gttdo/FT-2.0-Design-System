import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React RateCard and Figma component "Rate Card" (node 135:172). Accent `eyebrow`, a large
// `rate` with a `unit`, `detail` copy and an action slot. Compiled shadow-DOM.

export class FtRateCard extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .card {
      display: flex;
      flex-direction: column;
      gap: var(--ft-space-3);
      padding: var(--ft-space-5);
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-lg);
      background: var(--ft-bg-surface);
    }
    .eyebrow {
      font-size: var(--ft-font-size-overline);
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--ft-accent-default);
    }
    .rateline {
      display: flex;
      align-items: baseline;
      gap: 6px;
    }
    .rate {
      font-size: var(--ft-font-size-heading-h1);
      font-weight: var(--ft-font-weight-heading-h1);
      color: var(--ft-text-primary);
    }
    .unit {
      font-size: var(--ft-font-size-body-medium);
      color: var(--ft-text-secondary);
    }
    .detail {
      margin: 0;
      font-size: var(--ft-font-size-body-medium);
      color: var(--ft-text-secondary);
    }
    .action {
      margin-top: var(--ft-space-1);
    }
  `;

  static override properties = {
    eyebrow: { type: String },
    rate: { type: String },
    unit: { type: String },
    detail: { type: String },
  };
  declare eyebrow?: string;
  declare rate?: string;
  declare unit?: string;
  declare detail?: string;

  override render() {
    return html`<div class="card">
      ${this.eyebrow ? html`<span class="eyebrow">${this.eyebrow}</span>` : nothing}
      <div class="rateline">
        <span class="rate">${this.rate}</span>
        ${this.unit ? html`<span class="unit">${this.unit}</span>` : nothing}
      </div>
      ${this.detail ? html`<p class="detail">${this.detail}</p>` : nothing}
      <div class="action"><slot name="action"></slot></div>
    </div>`;
  }
}

if (!customElements.get('ft-rate-card')) customElements.define('ft-rate-card', FtRateCard);

declare global {
  interface HTMLElementTagNameMap {
    'ft-rate-card': FtRateCard;
  }
}
