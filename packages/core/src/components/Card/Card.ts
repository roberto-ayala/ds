import { LitElement, html, css } from 'lit';
import { customElement, property } from 'lit/decorators.js';
import type { CardVariant } from './Card.types.js';

@customElement('sd-card')
export class Card extends LitElement {
  @property() variant: CardVariant = 'elevated';

  static styles = css`
    :host {
      display: block;
    }

    .card {
      background: var(--sd-color-bg-primary);
      border-radius: var(--sd-border-radius-lg);
      overflow: hidden;
    }

    .variant-elevated {
      box-shadow: var(--sd-shadow-md);
    }

    .variant-outlined {
      border: var(--sd-border-width-1) solid var(--sd-color-border-primary);
    }

    .variant-flat {
      background: var(--sd-color-bg-secondary);
    }

    ::slotted([slot='header']) {
      padding: var(--sd-spacing-4);
      border-bottom: var(--sd-border-width-1) solid var(--sd-color-border-primary);
    }

    ::slotted([slot='footer']) {
      padding: var(--sd-spacing-4);
      border-top: var(--sd-border-width-1) solid var(--sd-color-border-primary);
    }

    .body {
      padding: var(--sd-spacing-4);
    }
  `;

  render() {
    return html`
      <div class="card variant-${this.variant}">
        <slot name="header"></slot>
        <div class="body">
          <slot></slot>
        </div>
        <slot name="footer"></slot>
      </div>
    `;
  }
}

declare global {
  interface HTMLElementTagNameMap {
    'sd-card': Card;
  }
}
