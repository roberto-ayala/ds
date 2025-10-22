import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { ButtonVariant, ButtonSize, ButtonShape } from './Button.types.js';

@customElement('sd-button')
export class Button extends LitElement {
  @property() variant: ButtonVariant = 'primary';
  @property() size: ButtonSize = 'md';
  @property() shape: ButtonShape = 'rounded';
  @property({ type: Boolean }) disabled = false;
  @property({ type: Boolean }) loading = false;
  @property({ type: Boolean }) fullWidth = false;
  @property({ type: Boolean }) iconOnly = false;
  @property() type: 'button' | 'submit' | 'reset' = 'button';

  static styles = css`
    :host {
      display: inline-block;
      width: var(--button-width, auto);
    }

    :host([full-width]) {
      display: block;
      width: 100%;
    }

    button {
      /* Base styles */
      font-family: var(--sd-font-family-sans);
      font-weight: var(--sd-font-weight-medium);
      border: none;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: var(--sd-spacing-2);
      outline: none;
      width: 100%;
      position: relative;

      /* Using motion tokens */
      transition:
        background-color var(--sd-motion-duration-fast)
          var(--sd-motion-easing-ease-out),
        transform var(--sd-motion-duration-fast)
          var(--sd-motion-easing-ease-out),
        box-shadow var(--sd-motion-duration-fast)
          var(--sd-motion-easing-ease-out),
        opacity var(--sd-motion-duration-fast) var(--sd-motion-easing-ease-out);
    }

    button:active:not(:disabled) {
      transform: scale(0.98);
    }

    button:focus-visible {
      outline: var(--sd-focus-outline-width) var(--sd-focus-outline-style)
        var(--sd-focus-outline-color);
      outline-offset: var(--sd-focus-outline-offset);
      box-shadow: 0 0 0 3px rgba(59, 130, 246, var(--sd-opacity-30));
    }

    button:disabled {
      cursor: not-allowed;
      opacity: var(--sd-opacity-disabled);
    }

    /* Sizes - using size tokens */
    .size-sm {
      height: var(--sd-size-button-height-sm);
      padding: 0 var(--sd-spacing-3);
      font-size: var(--sd-font-size-sm);
    }

    .size-sm.icon-only {
      width: var(--sd-size-button-height-sm);
      padding: 0;
    }

    .size-md {
      height: var(--sd-size-button-height-md);
      padding: 0 var(--sd-spacing-4);
      font-size: var(--sd-font-size-base);
    }

    .size-md.icon-only {
      width: var(--sd-size-button-height-md);
      padding: 0;
    }

    .size-lg {
      height: var(--sd-size-button-height-lg);
      padding: 0 var(--sd-spacing-6);
      font-size: var(--sd-font-size-lg);
    }

    .size-lg.icon-only {
      width: var(--sd-size-button-height-lg);
      padding: 0;
    }

    .size-xl {
      height: var(--sd-size-button-height-xl);
      padding: 0 var(--sd-spacing-8);
      font-size: var(--sd-font-size-xl);
    }

    .size-xl.icon-only {
      width: var(--sd-size-button-height-xl);
      padding: 0;
    }

    /* Shapes */
    .shape-rounded {
      border-radius: var(--sd-border-radius-md);
    }

    .shape-square {
      border-radius: var(--sd-border-radius-none);
    }

    .shape-pill {
      border-radius: var(--sd-border-radius-full);
    }

    /* Variant: Primary */
    .variant-primary {
      background: var(--sd-color-primary);
      color: var(--sd-color-text-inverse);
      box-shadow: var(--sd-shadow-sm);
    }

    .variant-primary:hover:not(:disabled) {
      background: var(--sd-color-primary-hover);
      box-shadow: var(--sd-shadow-md);
    }

    .variant-primary:active:not(:disabled) {
      background: var(--sd-color-primary-active);
      box-shadow: var(--sd-shadow-sm);
    }

    /* Variant: Secondary */
    .variant-secondary {
      background: var(--sd-color-secondary);
      color: var(--sd-color-text-inverse);
      box-shadow: var(--sd-shadow-sm);
    }

    .variant-secondary:hover:not(:disabled) {
      background: var(--sd-color-secondary-hover);
      box-shadow: var(--sd-shadow-md);
    }

    .variant-secondary:active:not(:disabled) {
      background: var(--sd-color-secondary-active);
      box-shadow: var(--sd-shadow-sm);
    }

    /* Variant: Success */
    .variant-success {
      background: var(--sd-color-success);
      color: var(--sd-color-text-inverse);
      box-shadow: var(--sd-shadow-sm);
    }

    .variant-success:hover:not(:disabled) {
      background: var(--sd-color-success-hover);
      box-shadow: var(--sd-shadow-md);
    }

    /* Variant: Danger */
    .variant-danger {
      background: var(--sd-color-danger);
      color: var(--sd-color-text-inverse);
      box-shadow: var(--sd-shadow-sm);
    }

    .variant-danger:hover:not(:disabled) {
      background: var(--sd-color-danger-hover);
      box-shadow: var(--sd-shadow-md);
    }

    /* Variant: Warning */
    .variant-warning {
      background: var(--sd-color-warning);
      color: var(--sd-color-text-primary);
      box-shadow: var(--sd-shadow-sm);
    }

    .variant-warning:hover:not(:disabled) {
      background: var(--sd-color-warning-hover);
      box-shadow: var(--sd-shadow-md);
    }

    /* Variant: Ghost */
    .variant-ghost {
      background: transparent;
      color: var(--sd-color-text-primary);
    }

    .variant-ghost:hover:not(:disabled) {
      background: var(--sd-color-bg-secondary);
    }

    .variant-ghost:active:not(:disabled) {
      background: var(--sd-color-bg-tertiary);
    }

    /* Variant: Outline */
    .variant-outline {
      background: transparent;
      color: var(--sd-color-primary);
      border: var(--sd-border-width-1) solid var(--sd-color-border-primary);
    }

    .variant-outline:hover:not(:disabled) {
      background: var(--sd-color-bg-secondary);
      border-color: var(--sd-color-primary);
    }

    .variant-outline:active:not(:disabled) {
      background: var(--sd-color-bg-tertiary);
    }

    /* Variant: Link */
    .variant-link {
      background: transparent;
      color: var(--sd-color-primary);
      padding-left: 0;
      padding-right: 0;
      box-shadow: none;
    }

    .variant-link:hover:not(:disabled) {
      opacity: var(--sd-opacity-hover);
      text-decoration: underline;
    }

    /* Variant: Gradient */
    .variant-gradient {
      background: var(--sd-gradient-primary);
      color: var(--sd-color-text-inverse);
      box-shadow: var(--sd-shadow-md);
      border: none;
    }

    .variant-gradient:hover:not(:disabled) {
      box-shadow: var(--sd-shadow-lg);
      transform: translateY(-2px);
    }

    .variant-gradient:active:not(:disabled) {
      box-shadow: var(--sd-shadow-md);
      transform: translateY(0);
    }

    /* Loading state */
    .loading {
      position: relative;
      color: transparent;
      pointer-events: none;
    }

    .loading::after {
      content: '';
      position: absolute;
      width: 1em;
      height: 1em;
      border: 2px solid currentColor;
      border-radius: 50%;
      border-top-color: transparent;
      animation: spin var(--sd-motion-duration-slower) linear infinite;
      top: 50%;
      left: 50%;
      transform: translate(-50%, -50%);
    }

    .variant-primary.loading::after,
    .variant-secondary.loading::after,
    .variant-success.loading::after,
    .variant-danger.loading::after,
    .variant-warning.loading::after,
    .variant-gradient.loading::after {
      border-color: var(--sd-color-text-inverse);
      border-top-color: transparent;
    }

    .variant-ghost.loading::after,
    .variant-outline.loading::after,
    .variant-link.loading::after {
      border-color: var(--sd-color-text-primary);
      border-top-color: transparent;
    }

    @keyframes spin {
      to {
        transform: translate(-50%, -50%) rotate(360deg);
      }
    }
  `;

  render() {
    const classes = [
      `variant-${this.variant}`,
      `size-${this.size}`,
      `shape-${this.shape}`,
      this.loading ? 'loading' : '',
      this.iconOnly ? 'icon-only' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <button
        type=${this.type}
        class=${classes}
        ?disabled=${this.disabled || this.loading}
        @click=${this._handleClick}
      >
        <slot></slot>
      </button>
    `;
  }

  private _handleClick(e: Event) {
    if (this.disabled || this.loading) {
      e.preventDefault();
      e.stopPropagation();
      return;
    }

    this.dispatchEvent(
      new CustomEvent('sd-click', {
        bubbles: true,
        composed: true,
        detail: { originalEvent: e },
      })
    );
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sd-button': Button;
  }
}
