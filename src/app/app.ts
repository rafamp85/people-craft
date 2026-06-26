import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { selectIsGlobalLoading } from '@shared/infrastructure/store/loading/loading.selectors';
import { LoadingIndicatorComponent } from '@shared/infrastructure/ui/loading-indicator/loading-indicator.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, LoadingIndicatorComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  private readonly store = inject(Store);

  protected readonly globalLoading = toSignal(this.store.select(selectIsGlobalLoading), {
    initialValue: false,
  });
}
