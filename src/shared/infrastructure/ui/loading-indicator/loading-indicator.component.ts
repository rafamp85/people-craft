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
      gap: 0.5rem;
      color: var(--gray-700, #4b5563);
      font-size: 0.875rem;
    }

    .loading__spinner {
      width: 1rem;
      height: 1rem;
      border: 2px solid currentColor;
      border-right-color: transparent;
      border-radius: 50%;
      animation: spin 0.75s linear infinite;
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
