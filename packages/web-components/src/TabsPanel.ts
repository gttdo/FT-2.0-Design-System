import { LitElement, html, css } from 'lit';
import './Tabs.js';
import type { FtTabItem } from './Tabs.js';

// Mirrors the React TabsPanel and Figma component "Tabs Panel" (node 152:347). A surface card with an
// ft-tabs strip, a divider and the active tab's content (default slot). Re-emits the tabs `change`
// event. Compiled shadow-DOM.

export class FtTabsPanel extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .card {
      display: flex;
      flex-direction: column;
      overflow: hidden;
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-lg);
      background: var(--ft-bg-surface);
    }
    .head {
      padding: var(--ft-space-2) var(--ft-space-4) 0;
      border-bottom: 1px solid var(--ft-border-default);
    }
    .panel {
      padding: var(--ft-space-5);
    }
  `;

  static override properties = {
    tabs: { attribute: false },
    value: { type: String },
    label: { type: String },
  };
  declare tabs: FtTabItem[];
  declare value?: string;
  declare label?: string;

  constructor() {
    super();
    this.tabs = [];
  }

  private _onChange(e: CustomEvent) {
    this.value = e.detail.value;
    this.dispatchEvent(
      new CustomEvent('change', { detail: e.detail, bubbles: true, composed: true }),
    );
  }

  override render() {
    return html`<div class="card">
      <div class="head">
        <ft-tabs
          .tabs=${this.tabs}
          value=${this.value ?? ''}
          label=${this.label ?? 'Tabs'}
          @change=${this._onChange}
        ></ft-tabs>
      </div>
      <div class="panel"><slot></slot></div>
    </div>`;
  }
}

if (!customElements.get('ft-tabs-panel')) customElements.define('ft-tabs-panel', FtTabsPanel);

declare global {
  interface HTMLElementTagNameMap {
    'ft-tabs-panel': FtTabsPanel;
  }
}
