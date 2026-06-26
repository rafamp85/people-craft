import { UsDateFormatService } from './us-date-format.service';
import { DateFormatService } from './date-format.service';

describe('DateFormat services', () => {
  const sampleDate = new Date(2026, 5, 26);

  it('formats dates using US locale', () => {
    const service = new UsDateFormatService();
    expect(service.format(sampleDate)).toBe('06/26/2026');
  });

  it('formats dates using GB locale', () => {
    const service = new DateFormatService();
    expect(service.format(sampleDate)).toBe('26/06/2026');
  });
});
