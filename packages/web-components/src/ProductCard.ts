import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React ProductCard and Figma component "Product Card" (node 151:362). A media slot over a
// body with an accent `eyebrow`, `heading`, `description`, an optional `rate` + `unit` and an action
// slot. `heading` avoids the native title attribute. Compiled shadow-DOM.

export class FtProductCard extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .card {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-lg);
      background: var(--ft-bg-surface);
    }
    .media {
      display: block;
      height: 150px;
      background: var(--ft-accent-subtle);
    }
    .body {
      display: flex;
      flex-direction: column;
      gap: var(--ft-space-2);
      padding: var(--ft-space-4);
    }
    .eyebrow {
      font-size: var(--ft-font-size-overline);
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--ft-accent-default);
    }
    h3 {
      margin: 0;
      font-size: var(--ft-font-size-heading-h4);
      font-weight: var(--ft-font-weight-heading-h4);
      color: var(--ft-text-primary);
    }
    .desc {
      margin: 0;
      font-size: var(--ft-font-size-body-medium);
      color: var(--ft-text-secondary);
    }
    .rateline {
      display: flex;
      align-items: baseline;
      gap: 6px;
      padding-top: var(--ft-space-1);
    }
    .rate {
      font-size: var(--ft-font-size-heading-h4);
      font-weight: var(--ft-font-weight-heading-h4);
      color: var(--ft-text-primary);
    }
    .unit {
      font-size: var(--ft-font-size-body-small);
      color: var(--ft-text-secondary);
    }
    .action {
      padding-top: var(--ft-space-2);
    }
  `;

  static override properties = {
    eyebrow: { type: String },
    heading: { type: String },
    description: { type: String },
    rate: { type: String },
    unit: { type: String },
  };
  declare eyebrow?: string;
  declare heading?: string;
  declare description?: string;
  declare rate?: string;
  declare unit?: string;

  override render() {
    return html`<div class="card">
      <div class="media"><slot name="media"></slot></div>
      <div class="body">
        ${this.eyebrow ? html`<span class="eyebrow">${this.eyebrow}</span>` : nothing}
        <h3>${this.heading}</h3>
        ${this.description ? html`<p class="desc">${this.description}</p>` : nothing}
        ${
          this.rate
            ? html`<div class="rateline">
                <span class="rate">${this.rate}</span>
                ${this.unit ? html`<span class="unit">${this.unit}</span>` : nothing}
              </div>`
            : nothing
        }
        <div class="action"><slot name="action"></slot></div>
      </div>
    </div>`;
  }
}

if (!customElements.get('ft-product-card')) customElements.define('ft-product-card', FtProductCard);

declare global {
  interface HTMLElementTagNameMap {
    'ft-product-card': FtProductCard;
  }
}
