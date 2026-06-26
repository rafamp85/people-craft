import { InjectionToken } from '@angular/core';

export interface DateFormat {
  format(date: Date): string;
}

export const DATE_FORMAT = new InjectionToken<DateFormat>('DATE_FORMAT');
