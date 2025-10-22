import { LitElement, html, css } from 'lit';
import { customElement, property, query } from 'lit/decorators.js';
import type { InputType, InputSize } from './Input.types.js';

@customElement('sd-input')
export class Input extends LitElement {
  @property() type: InputType = 'text';
  @property() size: InputSize = 'md';
  @property() label = '';
  @property() placeholder = '';
  @property() value = '';
  @property({ type: Boolean }) disabled = false;
  @property({ type: Boolean }) readonly = false;
  @property({ type: Boolean }) required = false;
  @property() error = '';
  @property({ attribute: 'helper-text' }) helperText = '';

  @query('input') input!: HTMLInputElement;

  static styles = css`
    :host {
      display: block;
    }

    .input-wrapper {
      display: flex;
      flex-direction: column;
      gap: var(--sd-spacing-1);
    }

    label {
      font-family: var(--sd-font-family-sans);
      font-size: var(--sd-font-size-sm);
      font-weight: var(--sd-font-weight-medium);
      color: var(--sd-color-text-primary);
    }

    .required {
      color: var(--sd-color-danger);
      margin-left: var(--sd-spacing-1);
    }

    input {
      font-family: var(--sd-font-family-sans);
      border: var(--sd-border-width-1) solid var(--sd-color-border-primary);
      border-radius: var(--sd-border-radius-md);
      outline: none;
      transition: all 0.2s ease;
      color: var(--sd-color-text-primary);
      background: var(--sd-color-bg-primary);
    }

    input:focus {
      border-color: var(--sd-color-border-focus);
      box-shadow: 0 0 0 1px var(--sd-color-border-focus);
    }

    input:disabled {
      background: var(--sd-color-bg-secondary);
      cursor: not-allowed;
      color: var(--sd-color-text-disabled);
    }

    input.error {
      border-color: var(--sd-color-danger);
    }

    input.error:focus {
      box-shadow: 0 0 0 1px var(--sd-color-danger);
    }

    /* Sizes */
    .size-sm {
      padding: var(--sd-spacing-1) var(--sd-spacing-2);
      font-size: var(--sd-font-size-sm);
    }

    .size-md {
      padding: var(--sd-spacing-2) var(--sd-spacing-3);
      font-size: var(--sd-font-size-base);
    }

    .size-lg {
      padding: var(--sd-spacing-3) var(--sd-spacing-4);
      font-size: var(--sd-font-size-lg);
    }

    .helper-text,
    .error-text {
      font-size: var(--sd-font-size-sm);
      margin-top: var(--sd-spacing-1);
    }

    .helper-text {
      color: var(--sd-color-text-secondary);
    }

    .error-text {
      color: var(--sd-color-danger);
    }
  `;

  render() {
    const classes = [
      `size-${this.size}`,
      this.error ? 'error' : '',
    ].join(' ');

    return html`
      <div class="input-wrapper">
        ${this.label
          ? html`
              <label>
                ${this.label}
                ${this.required ? html`<span class="required">*</span>` : ''}
              </label>
            `
          : ''}
        <input
          type=${this.type}
          class=${classes}
          placeholder=${this.placeholder}
          .value=${this.value}
          ?disabled=${this.disabled}
          ?readonly=${this.readonly}
          ?required=${this.required}
          @input=${this._handleInput}
          @change=${this._handleChange}
          aria-label=${this.label || 'input'}
          aria-invalid=${this.error ? 'true' : 'false'}
          aria-describedby=${this.error ? 'error' : this.helperText ? 'helper' : ''}
        />
        ${this.error
          ? html`<span class="error-text" id="error">${this.error}</span>`
          : this.helperText
          ? html`<span class="helper-text" id="helper">${this.helperText}</span>`
          : ''}
      </div>
    `;
  }

  private _handleInput(e: Event) {
    const input = e.target as HTMLInputElement;
    this.value = input.value;
    this.dispatchEvent(
      new CustomEvent('sd-input', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      })
    );
  }

  private _handleChange(e: Event) {
    const input = e.target as HTMLInputElement;
    this.value = input.value;
    this.dispatchEvent(
      new CustomEvent('sd-change', {
        detail: { value: this.value },
        bubbles: true,
        composed: true,
      })
    );
  }

  focus() {
    this.input?.focus();
  }

  blur() {
    this.input?.blur();
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sd-input': Input;
  }
}
