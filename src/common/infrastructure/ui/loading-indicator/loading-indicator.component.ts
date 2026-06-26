import { Component, input } from '@angular/core';

@Component({
  selector: 'app-loading-indicator',
  template: `
    @if (visible()) {
      <output class="loading" aria-live="polite">
        <span class="loading__spinner" aria-hidden="true"></span>
        <span>{{ label() }}</span>
      </output>
    }
  `,
  styles: `
    .loading {
      display: inline-flex;
      align-items: center;
      gap: 0.625rem;
      color: var(--pc-color-text-muted);
      font-size: 0.875rem;
      font-weight: 500;
    }

    .loading__spinner {
      width: 1.125rem;
      height: 1.125rem;
      border: 2px solid var(--pc-color-primary-muted);
      border-top-color: var(--pc-color-primary);
      border-radius: 50%;
      animation: spin 0.7s linear infinite;
    }

    @keyframes spin {
      to {
        transform: rotate(360deg);
      }
    }
  `,
})
export class LoadingIndicatorComponent {
  readonly visible = input(true);
  readonly label = input('Loading…');
}
