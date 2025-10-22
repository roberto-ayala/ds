import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { BadgeVariant, BadgeSize, BadgeShape } from './Badge.types.js';

@customElement('sd-badge')
export class Badge extends LitElement {
  @property() variant: BadgeVariant = 'primary';
  @property() size: BadgeSize = 'md';
  @property() shape: BadgeShape = 'rounded';
  @property({ type: Boolean }) dot = false;
  @property({ type: Boolean }) removable = false;
  @property({ type: Boolean }) outlined = false;

  static styles = css`
    :host {
      display: inline-block;
    }

    .badge {
      display: inline-flex;
      align-items: center;
      gap: var(--sd-spacing-1);
      font-family: var(--sd-font-family-sans);
      font-weight: var(--sd-font-weight-medium);
      width: fit-content;
      transition:
        background-color var(--sd-motion-duration-fast)
          var(--sd-motion-easing-ease-out),
        transform var(--sd-motion-duration-fast)
          var(--sd-motion-easing-ease-out),
        opacity var(--sd-motion-duration-fast) var(--sd-motion-easing-ease-out);
    }

    /* Sizes */
    .size-xs {
      padding: var(--sd-spacing-1) var(--sd-spacing-2);
      font-size: 10px;
      gap: var(--sd-spacing-1);
    }

    .size-sm {
      padding: var(--sd-spacing-0-5) var(--sd-spacing-2);
      font-size: var(--sd-font-size-xs);
    }

    .size-md {
      padding: var(--sd-spacing-1) var(--sd-spacing-2-5);
      font-size: var(--sd-font-size-sm);
    }

    .size-lg {
      padding: var(--sd-spacing-1-5) var(--sd-spacing-3);
      font-size: var(--sd-font-size-base);
    }

    .size-xl {
      padding: var(--sd-spacing-3) var(--sd-spacing-6);
      font-size: var(--sd-font-size-lg);
    }

    /* Shapes */
    .shape-rounded {
      border-radius: var(--sd-border-radius-md);
    }

    .shape-square {
      border-radius: var(--sd-border-radius-sm);
    }

    .shape-pill {
      border-radius: var(--sd-border-radius-full);
    }

    /* Variants - Solid */
    .variant-primary {
      background: var(--sd-color-primary);
      color: var(--sd-color-text-inverse);
    }

    .variant-secondary {
      background: var(--sd-color-secondary);
      color: var(--sd-color-text-inverse);
    }

    .variant-success {
      background: var(--sd-color-success);
      color: var(--sd-color-text-inverse);
    }

    .variant-danger {
      background: var(--sd-color-danger);
      color: var(--sd-color-text-inverse);
    }

    .variant-warning {
      background: var(--sd-color-warning);
      color: var(--sd-color-text-primary);
    }

    .variant-info {
      background: var(--sd-color-blue-500);
      color: var(--sd-color-text-inverse);
    }

    .variant-gradient {
      background: var(--sd-gradient-primary);
      color: var(--sd-color-text-inverse);
    }

    .variant-outline {
      background: transparent;
      border: 1px solid var(--sd-color-border-primary);
      color: var(--sd-color-text-primary);
    }

    .variant-ghost {
      background: var(--sd-color-bg-tertiary);
      color: var(--sd-color-text-primary);
    }

    /* Outlined modifier */
    .outlined.variant-primary {
      background: transparent;
      border: 1px solid var(--sd-color-primary);
      color: var(--sd-color-primary);
    }

    .outlined.variant-secondary {
      background: transparent;
      border: 1px solid var(--sd-color-secondary);
      color: var(--sd-color-secondary);
    }

    .outlined.variant-success {
      background: transparent;
      border: 1px solid var(--sd-color-success);
      color: var(--sd-color-success);
    }

    .outlined.variant-danger {
      background: transparent;
      border: 1px solid var(--sd-color-danger);
      color: var(--sd-color-danger);
    }

    .outlined.variant-warning {
      background: transparent;
      border: 1px solid var(--sd-color-warning);
      color: var(--sd-color-warning);
    }

    .outlined.variant-info {
      background: transparent;
      border: 1px solid var(--sd-color-blue-500);
      color: var(--sd-color-blue-500);
    }

    /* Dot indicator */
    .dot {
      width: 0.5em;
      height: 0.5em;
      border-radius: 50%;
      background: currentColor;
      opacity: var(--sd-opacity-90);
    }

    /* Remove button */
    .remove-btn {
      background: none;
      border: none;
      color: currentColor;
      cursor: pointer;
      padding: 0;
      margin-left: var(--sd-spacing-1);
      display: inline-flex;
      align-items: center;
      opacity: var(--sd-opacity-70);
      transition: opacity var(--sd-motion-duration-fast);
      font-size: 1.2em;
      line-height: 1;
    }

    .remove-btn:hover {
      opacity: var(--sd-opacity-100);
    }

    .remove-btn:active {
      transform: scale(0.9);
    }
  `;

  private handleRemove(e: Event) {
    e.stopPropagation();
    this.dispatchEvent(
      new CustomEvent('sd-remove', {
        bubbles: true,
        composed: true,
      })
    );
  }

  render() {
    const classes = [
      'badge',
      `variant-${this.variant}`,
      `size-${this.size}`,
      `shape-${this.shape}`,
      this.outlined ? 'outlined' : '',
    ]
      .filter(Boolean)
      .join(' ');

    return html`
      <span class=${classes}>
        ${this.dot ? html`<span class="dot"></span>` : ''}
        <slot></slot>
        ${this.removable
          ? html`
              <button
                class="remove-btn"
                @click=${this.handleRemove}
                aria-label="Remove badge"
              >
                ×
              </button>
            `
          : ''}
      </span>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sd-badge': Badge;
  }
}
