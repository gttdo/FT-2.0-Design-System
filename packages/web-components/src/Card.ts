import { LitElement, html, css } from 'lit';

// Mirrors the React Card and Figma component "Card" (node 149:341, variant "Style"). A surface
// container for arbitrary slotted content. Elevated adds a shadow over a subtle border; Outlined uses a
// default border only. Compiled shadow-DOM. `variant` avoids clashing with the native `style` attribute.

export type FtCardVariant = 'elevated' | 'outlined';

export class FtCard extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }
    .card {
      display: flex;
      flex-direction: column;
      gap: var(--ft-space-4);
      padding: var(--ft-space-5);
      border-radius: var(--ft-radius-lg);
      background: var(--ft-bg-surface);
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .card.elevated {
      border: 1px solid var(--ft-border-subtle);
      box-shadow: var(--ft-elevation-2);
    }
    .card.outlined {
      border: 1px solid var(--ft-border-default);
    }
  `;

  static override properties = { variant: { type: String } };
  declare variant: FtCardVariant;

  constructor() {
    super();
    this.variant = 'elevated';
  }

  override render() {
    return html`<div class="card ${this.variant}"><slot></slot></div>`;
  }
}

if (!customElements.get('ft-card')) customElements.define('ft-card', FtCard);

declare global {
  interface HTMLElementTagNameMap {
    'ft-card': FtCard;
  }
}
