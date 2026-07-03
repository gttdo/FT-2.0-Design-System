import { LitElement, html, css, svg, nothing } from 'lit';

// Mirrors the React SettingsList / SettingsListItem and Figma component "Settings List" (node 146:262).
// A surface card of divided rows; each `ft-settings-list-item` has a `heading` (+ optional
// `description`) and a trailing control — a slotted switch, a `value` + chevron, or a chevron for a
// navigational `href`. Compiled shadow-DOM.

export class FtSettingsList extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .list {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-lg);
      background: var(--ft-bg-surface);
    }
    ::slotted(*) {
      border-top: 1px solid var(--ft-border-subtle);
    }
    ::slotted(*:first-child) {
      border-top: 0;
    }
  `;

  override render() {
    return html`<div class="list"><slot></slot></div>`;
  }
}

if (!customElements.get('ft-settings-list'))
  customElements.define('ft-settings-list', FtSettingsList);

export class FtSettingsListItem extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .row {
      display: flex;
      align-items: center;
      gap: var(--ft-space-3);
      padding: var(--ft-space-3) var(--ft-space-4);
      color: inherit;
      text-decoration: none;
      outline: 0;
    }
    a.row:hover {
      background: var(--ft-accent-subtle);
    }
    a.row:focus-visible {
      box-shadow: inset 0 0 0 2px var(--ft-focus-ring);
    }
    .text {
      display: flex;
      min-width: 0;
      flex: 1;
      flex-direction: column;
      gap: 2px;
    }
    .label {
      font-size: var(--ft-font-size-body-medium);
      color: var(--ft-text-primary);
    }
    .desc {
      font-size: var(--ft-font-size-body-small);
      color: var(--ft-text-secondary);
    }
    .trailing {
      display: flex;
      flex-shrink: 0;
      align-items: center;
      gap: var(--ft-space-2);
      color: var(--ft-text-secondary);
    }
    .value {
      font-size: var(--ft-font-size-body-medium);
    }
  `;

  static override properties = {
    heading: { type: String },
    description: { type: String },
    value: { type: String },
    href: { type: String },
  };
  declare heading?: string;
  declare description?: string;
  declare value?: string;
  declare href?: string;

  private _body() {
    const chevron = svg`<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="m9 18 6-6-6-6" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"></path></svg>`;
    return html`<div class="text">
        <span class="label">${this.heading}</span>
        ${this.description ? html`<span class="desc">${this.description}</span>` : nothing}
      </div>
      <div class="trailing">
        <slot name="control"></slot>
        ${this.value ? html`<span class="value">${this.value}</span>` : nothing}
        ${this.href != null || this.value ? chevron : nothing}
      </div>`;
  }

  override render() {
    return this.href != null
      ? html`<a class="row" href=${this.href}>${this._body()}</a>`
      : html`<div class="row">${this._body()}</div>`;
  }
}

if (!customElements.get('ft-settings-list-item'))
  customElements.define('ft-settings-list-item', FtSettingsListItem);

declare global {
  interface HTMLElementTagNameMap {
    'ft-settings-list': FtSettingsList;
    'ft-settings-list-item': FtSettingsListItem;
  }
}
