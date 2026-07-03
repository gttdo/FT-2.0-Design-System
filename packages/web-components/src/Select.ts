import { LitElement, html, css, nothing } from 'lit';

// Mirrors the React Select and Figma component "Select" (node 58:39). Native <select> in the shadow
// root drives a11y/keyboard; the field/chevron are token-styled. Options are provided via the
// `options` property (a `<slot>` of `<option>`s can't cross the shadow boundary into a native select).

export type FtSelectState = 'default' | 'focus' | 'filled' | 'error' | 'success' | 'disabled';
export interface FtSelectOption {
  value: string;
  label: string;
  disabled?: boolean;
}

export class FtSelect extends LitElement {
  static override styles = css`
    :host {
      display: block;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .root {
      display: flex;
      flex-direction: column;
      gap: var(--ft-space-2);
    }
    .label-row {
      display: flex;
      align-items: center;
      gap: var(--ft-space-1);
    }
    label {
      font-size: var(--ft-font-size-label-small);
      color: var(--ft-text-secondary);
    }
    .req {
      color: var(--ft-status-error);
      font-size: var(--ft-font-size-label-small);
    }
    .field {
      display: flex;
      align-items: center;
      gap: var(--ft-space-2);
      background: var(--ft-bg-surface);
      border-radius: var(--ft-radius-md);
      padding: var(--ft-space-3);
      box-shadow: inset 0 0 0 1px var(--ft-border-default);
      transition: box-shadow 120ms ease;
    }
    .field:focus-within,
    :host([state='focus']) .field {
      box-shadow: inset 0 0 0 2px var(--ft-accent-default);
    }
    :host([state='error']) .field {
      box-shadow: inset 0 0 0 1.5px var(--ft-status-error);
    }
    :host([state='success']) .field {
      box-shadow: inset 0 0 0 1.5px var(--ft-status-success);
    }
    :host([state='disabled']) .field,
    :host([disabled]) .field {
      box-shadow: inset 0 0 0 1px var(--ft-border-subtle);
    }
    select {
      min-width: 0;
      flex: 1;
      appearance: none;
      border: 0;
      outline: 0;
      background: transparent;
      cursor: pointer;
      font-family: inherit;
      font-size: var(--ft-font-size-body-medium);
      line-height: var(--ft-font-line-height-body-medium);
      color: var(--ft-text-primary);
    }
    select:disabled {
      cursor: not-allowed;
      color: var(--ft-text-tertiary);
    }
    .chevron {
      display: inline-flex;
      flex-shrink: 0;
      pointer-events: none;
      color: var(--ft-text-secondary);
    }
    .helper {
      font-size: var(--ft-font-size-label-small);
      color: var(--ft-text-tertiary);
    }
    .field:focus-within ~ .helper,
    :host([state='focus']) .helper {
      color: var(--ft-text-secondary);
    }
    :host([state='error']) .helper {
      color: var(--ft-status-error);
    }
    :host([state='success']) .helper {
      color: var(--ft-status-success);
    }
  `;

  static override properties = {
    label: { type: String },
    value: { type: String },
    helper: { type: String },
    showHelper: { type: Boolean, attribute: 'show-helper' },
    required: { type: Boolean, reflect: true },
    state: { type: String, reflect: true },
    disabled: { type: Boolean, reflect: true },
    options: { attribute: false },
  };

  declare label?: string;
  declare value?: string;
  declare helper?: string;
  declare showHelper: boolean;
  declare required: boolean;
  declare state: FtSelectState;
  declare disabled: boolean;
  declare options: FtSelectOption[];

  constructor() {
    super();
    this.showHelper = true;
    this.required = false;
    this.state = 'default';
    this.disabled = false;
    this.options = [];
  }

  private _onChange(e: Event) {
    this.value = (e.target as HTMLSelectElement).value;
    this.dispatchEvent(new Event('change', { bubbles: true, composed: true }));
  }

  override render() {
    const isDisabled = this.disabled || this.state === 'disabled';
    const isError = this.state === 'error';
    return html`
      <div class="root">
        ${
          this.label
            ? html`<div class="label-row">
                <label for="select">${this.label}</label>
                ${this.required ? html`<span class="req" aria-hidden="true">*</span>` : nothing}
              </div>`
            : nothing
        }
        <div class="field">
          <select
            id="select"
            .value=${this.value ?? ''}
            ?disabled=${isDisabled}
            ?required=${this.required}
            aria-invalid=${isError ? 'true' : nothing}
            aria-describedby=${this.showHelper && this.helper ? 'helper' : nothing}
            @change=${this._onChange}
          >
            ${this.options.map(
              (o) =>
                html`<option value=${o.value} ?disabled=${o.disabled ?? false}>${o.label}</option>`,
            )}
          </select>
          <span class="chevron" aria-hidden="true">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
              <path
                d="m6 9 6 6 6-6"
                stroke="currentColor"
                stroke-width="2"
                stroke-linecap="round"
                stroke-linejoin="round"
              />
            </svg>
          </span>
        </div>
        ${
          this.showHelper && this.helper
            ? html`<span class="helper" id="helper">${this.helper}</span>`
            : nothing
        }
      </div>
    `;
  }
}

if (!customElements.get('ft-select')) {
  customElements.define('ft-select', FtSelect);
}

declare global {
  interface HTMLElementTagNameMap {
    'ft-select': FtSelect;
  }
}
