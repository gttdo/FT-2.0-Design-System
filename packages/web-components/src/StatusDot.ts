import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React StatusDot and Figma component "Status Dot" (node 47:84). A colored dot paired with
// a text label — color is never the sole indicator.

export type FtStatusDotType = 'neutral' | 'success' | 'error' | 'warning' | 'info';

export class FtStatusDot extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
    }
    .root {
      display: inline-flex;
      align-items: center;
      gap: var(--ft-space-2);
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
      font-size: var(--ft-font-size-body-small);
      line-height: var(--ft-font-line-height-body-small);
      color: var(--ft-text-primary);
    }
    .dot {
      width: var(--ft-space-2);
      height: var(--ft-space-2);
      flex-shrink: 0;
      border-radius: 9999px;
      background: var(--ft-text-tertiary);
    }
    :host([type='success']) .dot {
      background: var(--ft-status-success);
    }
    :host([type='error']) .dot {
      background: var(--ft-status-error);
    }
    :host([type='warning']) .dot {
      background: var(--ft-status-warning);
    }
    :host([type='info']) .dot {
      background: var(--ft-status-info);
    }
  `;

  static override properties = {
    type: { type: String, reflect: true },
    label: { type: String },
  };

  declare type: FtStatusDotType;
  declare label?: string;

  constructor() {
    super();
    this.type = 'neutral';
  }

  override render() {
    return html`<span class="root"
      ><span class="dot" aria-hidden="true"></span
      >${this.label ? html`<span class="label">${this.label}</span>` : nothing}</span
    >`;
  }
}

if (!customElements.get('ft-status-dot')) {
  customElements.define('ft-status-dot', FtStatusDot);
}

declare global {
  interface HTMLElementTagNameMap {
    'ft-status-dot': FtStatusDot;
  }
}
