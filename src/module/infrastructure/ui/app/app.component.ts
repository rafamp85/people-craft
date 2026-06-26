import { Component, inject } from '@angular/core';
import { toSignal } from '@angular/core/rxjs-interop';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Store } from '@ngrx/store';
import { DATE_FORMAT } from '@common/domain/date-format.port';
import { selectIsGlobalLoading } from '@module/infrastructure/adapters/store/loading/loading.selectors';
import { ConfirmationDialogComponent } from '@common/infrastructure/ui/confirmation-dialog/confirmation-dialog.component';
import { LoadingIndicatorComponent } from '@common/infrastructure/ui/loading-indicator/loading-indicator.component';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive, LoadingIndicatorComponent, ConfirmationDialogComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class AppComponent {
  private readonly store = inject(Store);
  private readonly dateFormat = inject(DATE_FORMAT);

  protected readonly globalLoading = toSignal(this.store.select(selectIsGlobalLoading), {
    initialValue: false,
  });

  protected readonly formattedDate = this.dateFormat.format(new Date());
  protected readonly todayIso = new Date().toISOString().slice(0, 10);
}
