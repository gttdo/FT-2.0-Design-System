import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React Hero and Figma component "Hero" (node 144:276). A rounded surface banner: accent
// `eyebrow`, `headline`, `subtext` and an actions slot on the left, media slot on the right.
// Compiled shadow-DOM.

export class FtHero extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    section {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: var(--ft-space-12, 48px);
      padding: var(--ft-space-12, 48px) var(--ft-space-10, 40px);
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-xl);
      background: var(--ft-bg-surface);
    }
    .copy {
      display: flex;
      flex: 1;
      min-width: 280px;
      flex-direction: column;
      gap: var(--ft-space-4);
    }
    .eyebrow {
      font-size: var(--ft-font-size-overline);
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.04em;
      color: var(--ft-accent-default);
    }
    h1 {
      margin: 0;
      font-size: var(--ft-font-size-heading-h1);
      font-weight: var(--ft-font-weight-heading-h1);
      color: var(--ft-text-primary);
    }
    .subtext {
      margin: 0;
      font-size: var(--ft-font-size-body-large);
      color: var(--ft-text-secondary);
    }
    .actions {
      display: flex;
      flex-wrap: wrap;
      gap: var(--ft-space-3);
      margin-top: var(--ft-space-2);
    }
    .media {
      flex: 1;
      min-width: 280px;
    }
  `;

  static override properties = {
    eyebrow: { type: String },
    headline: { type: String },
    subtext: { type: String },
  };
  declare eyebrow?: string;
  declare headline?: string;
  declare subtext?: string;

  override render() {
    return html`<section>
      <div class="copy">
        ${this.eyebrow ? html`<span class="eyebrow">${this.eyebrow}</span>` : nothing}
        <h1>${this.headline}</h1>
        ${this.subtext ? html`<p class="subtext">${this.subtext}</p>` : nothing}
        <div class="actions"><slot name="actions"></slot></div>
      </div>
      <div class="media"><slot name="media"></slot></div>
    </section>`;
  }
}

if (!customElements.get('ft-hero')) customElements.define('ft-hero', FtHero);

declare global {
  interface HTMLElementTagNameMap {
    'ft-hero': FtHero;
  }
}
