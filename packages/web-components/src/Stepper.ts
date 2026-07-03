import { LitElement, html, css } from 'lit';

// Mirrors the React Stepper and Figma component "Stepper" (node 95:258). Compiled shadow-DOM CSS.

export class FtStepper extends LitElement {
  static override styles = css`
    :host {
      display: inline-flex;
      font-family: var(--ft-font-family-base), ui-sans-serif, system-ui, sans-serif;
    }
    .group {
      display: inline-flex;
      align-items: center;
      overflow: hidden;
      border: 1px solid var(--ft-border-default);
      border-radius: var(--ft-radius-md);
      background: var(--ft-bg-surface);
    }
    button {
      display: flex;
      align-items: center;
      justify-content: center;
      width: 40px;
      height: 40px;
      border: 0;
      background: transparent;
      color: var(--ft-text-primary);
      font: inherit;
      font-size: var(--ft-font-size-heading-h4);
      line-height: 1;
      cursor: pointer;
      outline: 0;
      transition: background-color 120ms ease;
    }
    button:hover:not(:disabled) {
      background: var(--ft-bg-surface-raised);
    }
    button:disabled {
      cursor: not-allowed;
      color: var(--ft-text-tertiary);
    }
    button:focus-visible {
      box-shadow: inset 0 0 0 2px var(--ft-focus-ring);
    }
    .value {
      display: flex;
      align-items: center;
      justify-content: center;
      height: 40px;
      min-width: 56px;
      font-size: var(--ft-font-size-body-medium);
      color: var(--ft-text-primary);
    }
  `;

  static override properties = {
    value: { type: Number },
    min: { type: Number },
    max: { type: Number },
    step: { type: Number },
    label: { type: String },
  };
  declare value: number;
  declare min: number;
  declare max: number;
  declare step: number;
  declare label?: string;

  constructor() {
    super();
    this.value = 0;
    this.min = 0;
    this.max = Number.POSITIVE_INFINITY;
    this.step = 1;
  }

  private _set(n: number) {
    const v = Math.max(this.min, Math.min(this.max, n));
    this.value = v;
    this.dispatchEvent(
      new CustomEvent('change', { detail: { value: v }, bubbles: true, composed: true }),
    );
  }

  override render() {
    return html`<div class="group" role="group" aria-label=${this.label ?? 'Stepper'}>
      <button
        type="button"
        aria-label="Decrease"
        ?disabled=${this.value <= this.min}
        @click=${() => this._set(this.value - this.step)}
      >
        &minus;
      </button>
      <span class="value" aria-live="polite">${this.value}</span>
      <button
        type="button"
        aria-label="Increase"
        ?disabled=${this.value >= this.max}
        @click=${() => this._set(this.value + this.step)}
      >
        +
      </button>
    </div>`;
  }
}

if (!customElements.get('ft-stepper')) customElements.define('ft-stepper', FtStepper);

declare global {
  interface HTMLElementTagNameMap {
    'ft-stepper': FtStepper;
  }
}
