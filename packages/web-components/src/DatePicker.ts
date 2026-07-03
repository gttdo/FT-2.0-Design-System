import { LitElement, html, css, svg, nothing } from 'lit';
import './Calendar.js';

// Mirrors the React DatePicker and Figma component "Date Picker" (node 73:95). A labelled field with a
// trailing calendar icon that toggles an ft-calendar popover. Value is ISO `YYYY-MM-DD`. Compiled shadow-DOM.

const format = (isoDate: string) => {
  const [y, m, d] = isoDate.split('-').map(Number);
  if (!y || !m || !d) return isoDate;
  return new Date(y, m - 1, d).toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export class FtDatePicker extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .wrap {
      display: flex;
      flex-direction: column;
      gap: var(--ft-space-2);
    }
    label {
      font-size: var(--ft-font-size-body-small);
      color: var(--ft-text-secondary);
    }
    :host([disabled]) label {
      color: var(--ft-text-tertiary);
    }
    .anchor {
      position: relative;
    }
    .field {
      display: flex;
      width: 100%;
      align-items: center;
      gap: var(--ft-space-2);
      padding: var(--ft-space-3);
      border: 0;
      border-radius: var(--ft-radius-md);
      background: var(--ft-bg-surface);
      color: var(--ft-text-primary);
      font: inherit;
      font-size: var(--ft-font-size-body-medium);
      text-align: left;
      cursor: pointer;
      outline: 0;
      box-shadow: inset 0 0 0 1px var(--ft-border-default);
    }
    .field:focus-visible {
      box-shadow: inset 0 0 0 2px var(--ft-accent-default);
    }
    .field:disabled {
      cursor: not-allowed;
      color: var(--ft-text-tertiary);
      box-shadow: inset 0 0 0 1px var(--ft-border-subtle);
    }
    .value {
      flex: 1;
    }
    .placeholder {
      color: var(--ft-text-tertiary);
    }
    .icon {
      display: flex;
      flex-shrink: 0;
      color: var(--ft-text-secondary);
    }
    .pop {
      position: absolute;
      left: 0;
      top: 100%;
      z-index: 40;
      margin-top: var(--ft-space-2);
    }
    .helper {
      font-size: var(--ft-font-size-body-small);
      color: var(--ft-text-tertiary);
    }
  `;

  static override properties = {
    label: { type: String },
    value: { type: String },
    helper: { type: String },
    placeholder: { type: String },
    disabled: { type: Boolean, reflect: true },
    _open: { state: true },
  };
  declare label?: string;
  declare value?: string;
  declare helper?: string;
  declare placeholder: string;
  declare disabled: boolean;
  declare _open: boolean;

  constructor() {
    super();
    this.placeholder = 'MM / DD / YYYY';
    this.disabled = false;
    this._open = false;
  }

  private _toggle() {
    this._open = !this._open;
  }

  private _onBlur(e: FocusEvent) {
    if (!this.renderRoot.querySelector('.anchor')?.contains(e.relatedTarget as Node))
      this._open = false;
  }

  private _pick(e: CustomEvent) {
    this.value = e.detail.value;
    this._open = false;
    this.dispatchEvent(
      new CustomEvent('change', { detail: { value: this.value }, bubbles: true, composed: true }),
    );
  }

  override render() {
    return html`<div class="wrap">
      ${this.label ? html`<label id="dp-label">${this.label}</label>` : nothing}
      <div class="anchor">
        <button
          class="field"
          type="button"
          ?disabled=${this.disabled}
          aria-haspopup="dialog"
          aria-expanded=${this._open ? 'true' : 'false'}
          aria-labelledby=${this.label ? 'dp-label' : nothing}
          @click=${this._toggle}
          @blur=${this._onBlur}
        >
          <span class="value ${this.value ? '' : 'placeholder'}">
            ${this.value ? format(this.value) : this.placeholder}
          </span>
          <span class="icon" aria-hidden="true">
            ${svg`<svg width="20" height="20" viewBox="0 0 24 24" fill="none"><rect x="3" y="5" width="18" height="16" rx="2" stroke="currentColor" stroke-width="2"></rect><path d="M3 9h18M8 3v4M16 3v4" stroke="currentColor" stroke-width="2" stroke-linecap="round"></path></svg>`}
          </span>
        </button>
        ${
          this._open && !this.disabled
            ? html`<div class="pop">
                <ft-calendar .value=${this.value ?? ''} @change=${this._pick}></ft-calendar>
              </div>`
            : nothing
        }
      </div>
      ${this.helper ? html`<span class="helper">${this.helper}</span>` : nothing}
    </div>`;
  }
}

if (!customElements.get('ft-date-picker')) customElements.define('ft-date-picker', FtDatePicker);

declare global {
  interface HTMLElementTagNameMap {
    'ft-date-picker': FtDatePicker;
  }
}
