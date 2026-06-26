import { Injectable } from '@angular/core';

import { DateFormat } from '@shared/domain/date-format.port';

@Injectable()
export class DateFormatService implements DateFormat {
  format(date: Date): string {
    return new Intl.DateTimeFormat('en-GB', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
  }
}
