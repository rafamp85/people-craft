import { Injectable } from '@angular/core';

import { DateFormat } from '@common/domain/date-format.port';

@Injectable()
export class UsDateFormatService implements DateFormat {
  format(date: Date): string {
    return new Intl.DateTimeFormat('en-US', {
      year: 'numeric',
      month: '2-digit',
      day: '2-digit',
    }).format(date);
  }
}
