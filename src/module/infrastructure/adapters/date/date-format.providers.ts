import { Provider, Type } from '@angular/core';

import { DATE_FORMAT, DateFormat } from '@common/domain/date-format.port';

import { DateFormatService } from './date-format.service';

export function provideDateFormat(
  implementation: Type<DateFormat> = DateFormatService,
): Provider {
  return {
    provide: DATE_FORMAT,
    useClass: implementation,
  };
}
