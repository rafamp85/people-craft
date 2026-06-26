import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { provideStore } from '@ngrx/store';
import { DATE_FORMAT } from '@shared/domain/date-format.port';
import { DateFormatService } from '@shared/infrastructure/date/date-format.service';
import { provideDateFormat } from '@shared/infrastructure/date/date-format.providers';
import { ConfirmationDialogService } from '@shared/infrastructure/ui/confirmation-dialog/confirmation-dialog.service';
import { provideConfirmationDialog } from '@shared/infrastructure/ui/confirmation-dialog/confirmation-dialog.providers';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AppComponent],
      providers: [provideRouter([]), provideStore(), provideDateFormat(), ...provideConfirmationDialog()],
    }).compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(AppComponent);
    expect(fixture.componentInstance).toBeTruthy();
  });

  it('should render router outlet', () => {
    const fixture = TestBed.createComponent(AppComponent);
    fixture.detectChanges();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('router-outlet')).toBeTruthy();
  });

  it('should receive DateFormatService through the DATE_FORMAT token', () => {
    const dateFormat = TestBed.inject(DATE_FORMAT);
    expect(dateFormat).toBeInstanceOf(DateFormatService);
  });
});
