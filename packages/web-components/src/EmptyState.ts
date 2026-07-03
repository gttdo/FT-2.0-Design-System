import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React EmptyState and Figma component "Empty State" (node 87:166). The icon and action
// are slotted (`icon` slot, `action` slot). Compiled shadow-DOM CSS.

export class FtEmptyState extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }
    .root {
      display: flex;
      flex-direction: column;
      align-items: center;
      gap: var(--ft-space-3);
      padding: var(--ft-space-8) var(--ft-space-5);
      text-align: center;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .medallion {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 56px;
      height: 56px;
      border-radius: var(--ft-radius-full);
      background: var(--ft-accent-subtle);
      color: var(--ft-accent-default);
    }
    .title {
      margin: 0;
      font-size: var(--ft-font-size-heading-h4);
      font-weight: var(--ft-font-weight-heading-h4);
      color: var(--ft-text-primary);
    }
    .message {
      margin: 0;
      max-width: 40ch;
      font-size: var(--ft-font-size-body-small);
      color: var(--ft-text-secondary);
    }
    .action {
      margin-top: var(--ft-space-1);
    }
  `;

  // `heading` (not `title`) avoids the native HTMLElement.title attribute.
  static override properties = { heading: { type: String }, message: { type: String } };
  declare heading?: string;
  declare message?: string;

  override render() {
    return html`<div class="root">
      <span class="medallion" aria-hidden="true"><slot name="icon"></slot></span>
      ${this.heading ? html`<h3 class="title">${this.heading}</h3>` : nothing}
      ${this.message ? html`<p class="message">${this.message}</p>` : nothing}
      <div class="action"><slot name="action"></slot></div>
    </div>`;
  }
}

if (!customElements.get('ft-empty-state')) customElements.define('ft-empty-state', FtEmptyState);

declare global {
  interface HTMLElementTagNameMap {
    'ft-empty-state': FtEmptyState;
  }
}
