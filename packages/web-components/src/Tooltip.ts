import { LitElement, html, css } from 'lit';

// Mirrors the React Tooltip and Figma component "Tooltip" (node 69:44). Trigger is slotted; the bubble
// shows above on hover/focus. Compiled shadow-DOM CSS.

export class FtTooltip extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      position: relative;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .bubble {
      position: absolute;
      bottom: 100%;
      left: 50%;
      transform: translateX(-50%);
      margin-bottom: var(--ft-space-2);
      z-index: 10;
      white-space: nowrap;
      padding: var(--ft-space-2) var(--ft-space-3);
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-md);
      background: var(--ft-bg-surface-raised);
      color: var(--ft-text-primary);
      font-size: var(--ft-font-size-caption);
      box-shadow: var(--ft-elevation-2);
      opacity: 0;
      pointer-events: none;
      transition: opacity 120ms ease;
    }
    :host(:hover) .bubble,
    :host(:focus-within) .bubble {
      opacity: 1;
    }
  `;

  static override properties = { label: { type: String } };
  declare label?: string;

  override render() {
    return html`<slot></slot><span class="bubble" role="tooltip">${this.label}</span>`;
  }
}

if (!customElements.get('ft-tooltip')) customElements.define('ft-tooltip', FtTooltip);

declare global {
  interface HTMLElementTagNameMap {
    'ft-tooltip': FtTooltip;
  }
}
