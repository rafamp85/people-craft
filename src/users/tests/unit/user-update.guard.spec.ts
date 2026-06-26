import { TestBed } from '@angular/core/testing';
import { Router, UrlTree } from '@angular/router';
import { provideRouter } from '@angular/router';

import { canEditUser, userUpdateGuard } from '@users/infrastructure/guards/user-update.guard';

describe('userUpdateGuard', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideRouter([])],
    });
  });

  it('allows editing users with id less than or equal to 10', () => {
    expect(canEditUser('10')).toBe(true);
    expect(canEditUser('3')).toBe(true);
  });

  it('blocks editing users with id greater than 10', () => {
    expect(canEditUser('11')).toBe(false);

    const result = TestBed.runInInjectionContext(() =>
      userUpdateGuard(
        {
          paramMap: {
            get: (key: string) => (key === 'id' ? '11' : null),
          },
        } as never,
        {} as never,
      ),
    );

    expect(result).toBeInstanceOf(UrlTree);
    expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe('/users');
  });
});
