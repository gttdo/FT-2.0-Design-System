import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React Form and Figma component "Form" (node 153:382). A surface card wrapping a titled
// <form>: a `heading` + `description`, the fields (default slot) and an actions slot. `heading` avoids
// the native title attribute. Compiled shadow-DOM.

export class FtForm extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    form {
      display: flex;
      flex-direction: column;
      gap: var(--ft-space-4);
      padding: var(--ft-space-5);
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-lg);
      background: var(--ft-bg-surface);
    }
    .head {
      display: flex;
      flex-direction: column;
      gap: 2px;
    }
    h2 {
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
    .actions {
      display: flex;
      justify-content: flex-end;
      gap: var(--ft-space-2);
      padding-top: var(--ft-space-2);
    }
  `;

  static override properties = { heading: { type: String }, description: { type: String } };
  declare heading?: string;
  declare description?: string;

  private _onSubmit(e: Event) {
    e.preventDefault();
    this.dispatchEvent(new Event('submit', { bubbles: true, composed: true }));
  }

  override render() {
    return html`<form aria-label=${this.heading ?? nothing} @submit=${this._onSubmit}>
      ${
        this.heading || this.description
          ? html`<div class="head">
              ${this.heading ? html`<h2>${this.heading}</h2>` : nothing}
              ${this.description ? html`<p class="desc">${this.description}</p>` : nothing}
            </div>`
          : nothing
      }
      <slot></slot>
      <div class="actions"><slot name="actions"></slot></div>
    </form>`;
  }
}

if (!customElements.get('ft-form')) customElements.define('ft-form', FtForm);

declare global {
  interface HTMLElementTagNameMap {
    'ft-form': FtForm;
  }
}
