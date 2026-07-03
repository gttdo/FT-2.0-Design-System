import { LitElement, html, css } from 'lit';
import './KPI.js';
import type { FtKPIDelta } from './KPI.js';

// Mirrors the React KPIRow and Figma component "KPI Row" (node 150:335). A responsive grid of ft-kpi
// cards supplied via the `items` property. Compiled shadow-DOM.

export interface FtKPIRowItem {
  id: string;
  label: string;
  value: string;
  delta?: string;
  deltaType?: FtKPIDelta;
}

export class FtKPIRow extends LitElement {
  static override styles = css`
    :host {
      display: block;
    }
    .row {
      display: grid;
      gap: var(--ft-space-4);
      grid-template-columns: 1fr;
    }
    @media (min-width: 640px) {
      .row {
        grid-template-columns: repeat(2, 1fr);
      }
    }
    @media (min-width: 1024px) {
      .row {
        grid-template-columns: repeat(3, 1fr);
      }
    }
  `;

  static override properties = { items: { attribute: false } };
  declare items: FtKPIRowItem[];

  constructor() {
    super();
    this.items = [];
  }

  override render() {
    return html`<div class="row">
      ${this.items.map(
        (item) =>
          html`<ft-kpi
            label=${item.label}
            value=${item.value}
            delta=${item.delta ?? ''}
            delta-type=${item.deltaType ?? 'neutral'}
          ></ft-kpi>`,
      )}
    </div>`;
  }
}

if (!customElements.get('ft-kpi-row')) customElements.define('ft-kpi-row', FtKPIRow);

declare global {
  interface HTMLElementTagNameMap {
    'ft-kpi-row': FtKPIRow;
  }
}
