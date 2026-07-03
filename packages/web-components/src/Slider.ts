import { LitElement, html, css } from 'lit';

// Mirrors the React Slider and Figma component "Slider" (node 43:33). A native range input drives
// interaction/a11y; the track/fill/thumb below are token-styled visuals.

export type FtSliderState = 'default' | 'disabled';

const clamp = (n: number, lo: number, hi: number) => Math.max(lo, Math.min(hi, n));

export class FtSlider extends LitElement {
  static override styles = css`
    :host {
      display: block;
      width: 100%;
    }
    .root {
      position: relative;
      display: flex;
      align-items: center;
      height: var(--ft-space-6);
      width: 100%;
    }
    .track {
      height: var(--ft-space-1);
      width: 100%;
      overflow: hidden;
      border-radius: 9999px;
      background: var(--ft-border-strong);
    }
    :host([state='disabled']) .track {
      background: var(--ft-border-subtle);
    }
    .fill {
      height: 100%;
      border-radius: 9999px;
      background: var(--ft-accent-default);
    }
    :host([state='disabled']) .fill {
      background: var(--ft-border-strong);
    }
    input {
      position: absolute;
      inset: 0;
      width: 100%;
      height: 100%;
      margin: 0;
      opacity: 0;
      cursor: pointer;
    }
    input:disabled {
      cursor: not-allowed;
    }
    .thumb {
      position: absolute;
      width: var(--ft-space-4);
      height: var(--ft-space-4);
      transform: translateX(-50%);
      border-radius: 9999px;
      background: var(--ft-accent-default);
      pointer-events: none;
    }
    :host([state='disabled']) .thumb {
      background: var(--ft-border-strong);
    }
    input:focus-visible ~ .thumb {
      box-shadow:
        0 0 0 2px var(--ft-bg-canvas),
        0 0 0 4px var(--ft-focus-ring);
    }
  `;

  static override properties = {
    value: { type: Number },
    min: { type: Number },
    max: { type: Number },
    step: { type: Number },
    state: { type: String, reflect: true },
    label: { type: String },
  };

  declare value: number;
  declare min: number;
  declare max: number;
  declare step: number;
  declare state: FtSliderState;
  declare label?: string;

  constructor() {
    super();
    this.value = 0;
    this.min = 0;
    this.max = 100;
    this.step = 1;
    this.state = 'default';
  }

  private _onInput(e: Event) {
    this.value = Number((e.target as HTMLInputElement).value);
    this.dispatchEvent(new Event('input', { bubbles: true, composed: true }));
  }

  override render() {
    const isDisabled = this.state === 'disabled';
    const pct =
      this.max === this.min
        ? 0
        : (clamp(this.value, this.min, this.max) - this.min) / (this.max - this.min);
    const pctStr = `${pct * 100}%`;
    return html`
      <div class="root">
        <div class="track" aria-hidden="true">
          <div class="fill" style="width: ${pctStr}"></div>
        </div>
        <input
          type="range"
          min=${this.min}
          max=${this.max}
          step=${this.step}
          .value=${String(this.value)}
          ?disabled=${isDisabled}
          aria-label=${this.label ?? 'Slider'}
          @input=${this._onInput}
        />
        <span class="thumb" aria-hidden="true" style="left: ${pctStr}"></span>
      </div>
    `;
  }
}

if (!customElements.get('ft-slider')) {
  customElements.define('ft-slider', FtSlider);
}

declare global {
  interface HTMLElementTagNameMap {
    'ft-slider': FtSlider;
  }
}
