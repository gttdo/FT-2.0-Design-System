import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React Badge and Figma component "Badge" (node 24:24) with an identical prop set.
// Compiled shadow-DOM CSS against --ft-* custom properties.

export type FtBadgeType = 'neutral' | 'success' | 'error' | 'warning' | 'info';
export type FtBadgeEmphasis = 'subtle' | 'solid';

export class FtBadge extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
    }
    .badge {
      display: inline-flex;
      align-items: center;
      gap: var(--ft-space-1);
      white-space: nowrap;
      padding: var(--ft-space-1) var(--ft-space-3);
      border-radius: var(--ft-radius-full);
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
      font-size: var(--ft-font-size-label-small);
      line-height: var(--ft-font-line-height-label-small);
      font-weight: var(--ft-font-weight-label-small);
      letter-spacing: var(--ft-font-letter-spacing-label-small);
    }
    /* Neutral */
    :host([type='neutral']) .badge {
      background: var(--ft-border-subtle);
      color: var(--ft-text-secondary);
    }
    :host([type='neutral'][emphasis='solid']) .badge {
      background: var(--ft-border-strong);
      color: var(--ft-text-primary);
    }
    /* Success */
    :host([type='success']) .badge {
      background: var(--ft-status-success-subtle);
      color: var(--ft-status-success);
    }
    :host([type='success'][emphasis='solid']) .badge {
      background: var(--ft-status-success);
      color: var(--ft-text-on-accent);
    }
    /* Error */
    :host([type='error']) .badge {
      background: var(--ft-status-error-subtle);
      color: var(--ft-status-error);
    }
    :host([type='error'][emphasis='solid']) .badge {
      background: var(--ft-status-error);
      color: var(--ft-text-on-accent);
    }
    /* Warning */
    :host([type='warning']) .badge {
      background: var(--ft-status-warning-subtle);
      color: var(--ft-status-warning);
    }
    :host([type='warning'][emphasis='solid']) .badge {
      background: var(--ft-status-warning);
      color: var(--ft-text-on-accent);
    }
    /* Info */
    :host([type='info']) .badge {
      background: var(--ft-status-info-subtle);
      color: var(--ft-status-info);
    }
    :host([type='info'][emphasis='solid']) .badge {
      background: var(--ft-status-info);
      color: var(--ft-text-on-accent);
    }
    .icon {
      display: inline-flex;
      flex-shrink: 0;
    }
  `;

  static override properties = {
    label: { type: String },
    type: { type: String, reflect: true },
    emphasis: { type: String, reflect: true },
    showIcon: { type: Boolean, attribute: 'show-icon' },
  };

  declare label?: string;
  declare type: FtBadgeType;
  declare emphasis: FtBadgeEmphasis;
  declare showIcon: boolean;

  constructor() {
    super();
    this.type = 'neutral';
    this.emphasis = 'subtle';
    this.showIcon = false;
  }

  override render() {
    return html`
      <span class="badge">
        ${
          this.showIcon
            ? html`<span class="icon" aria-hidden="true"><slot name="icon"></slot></span>`
            : nothing
        }
        <span class="label">${this.label ?? html`<slot></slot>`}</span>
      </span>
    `;
  }
}

if (!customElements.get('ft-badge')) {
  customElements.define('ft-badge', FtBadge);
}

declare global {
  interface HTMLElementTagNameMap {
    'ft-badge': FtBadge;
  }
}
