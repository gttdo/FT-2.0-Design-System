import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React CoachTip and Figma component "Coach Tip" (node 96:264). `heading` property (avoids
// native title); actions in the default slot. Shadow-DOM CSS.

export class FtCoachTip extends LitElement {
  static override styles = css`
    :host {
      display: inline-block;
    }
    .card {
      display: flex;
      flex-direction: column;
      gap: var(--ft-space-2);
      max-width: 300px;
      padding: var(--ft-space-4);
      border: 2px solid var(--ft-accent-default);
      border-radius: var(--ft-radius-md);
      background: var(--ft-bg-surface-raised);
      box-shadow: var(--ft-elevation-2);
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .title {
      margin: 0;
      font-size: var(--ft-font-size-body-small);
      font-weight: 600;
      color: var(--ft-text-primary);
    }
    .body {
      margin: 0;
      font-size: var(--ft-font-size-caption);
      color: var(--ft-text-secondary);
    }
    .actions {
      margin-top: var(--ft-space-1);
      display: flex;
      align-items: center;
      gap: var(--ft-space-2);
    }
  `;

  static override properties = { heading: { type: String }, body: { type: String } };
  declare heading?: string;
  declare body?: string;

  override render() {
    return html`<div class="card" role="note">
      ${this.heading ? html`<p class="title">${this.heading}</p>` : nothing}
      ${this.body ? html`<p class="body">${this.body}</p>` : nothing}
      <div class="actions"><slot></slot></div>
    </div>`;
  }
}

if (!customElements.get('ft-coach-tip')) customElements.define('ft-coach-tip', FtCoachTip);

declare global {
  interface HTMLElementTagNameMap {
    'ft-coach-tip': FtCoachTip;
  }
}
