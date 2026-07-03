import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React SectionHeader and Figma component "Section Header" (node 123:20). A `heading`
// (+ optional `subtitle`) with a trailing action slot. `heading` avoids the native title attribute.
// Compiled shadow-DOM.

export class FtSectionHeader extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .row {
      display: flex;
      align-items: center;
      gap: var(--ft-space-4);
    }
    .text {
      display: flex;
      min-width: 0;
      flex: 1;
      flex-direction: column;
      gap: 2px;
    }
    h2 {
      margin: 0;
      font-size: var(--ft-font-size-heading-h4);
      font-weight: var(--ft-font-weight-heading-h4);
      color: var(--ft-text-primary);
    }
    p {
      margin: 0;
      font-size: var(--ft-font-size-body-medium);
      color: var(--ft-text-secondary);
    }
    .action {
      flex-shrink: 0;
    }
  `;

  static override properties = { heading: { type: String }, subtitle: { type: String } };
  declare heading?: string;
  declare subtitle?: string;

  override render() {
    return html`<div class="row">
      <div class="text">
        <h2>${this.heading}</h2>
        ${this.subtitle ? html`<p>${this.subtitle}</p>` : nothing}
      </div>
      <span class="action"><slot name="action"></slot></span>
    </div>`;
  }
}

if (!customElements.get('ft-section-header'))
  customElements.define('ft-section-header', FtSectionHeader);

declare global {
  interface HTMLElementTagNameMap {
    'ft-section-header': FtSectionHeader;
  }
}
