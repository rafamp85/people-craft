import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { firstValueFrom } from 'rxjs';

import { erpAppInterceptor } from './erp-app.interceptor';

describe('erpAppInterceptor', () => {
  let http: HttpClient;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([erpAppInterceptor])),
        provideHttpClientTesting(),
      ],
    });

    http = TestBed.inject(HttpClient);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it('adds the X-ERP-APP header to outgoing requests', async () => {
    const response = firstValueFrom(http.get('/api/users'));
    const request = httpMock.expectOne('/api/users');

    expect(request.request.headers.get('X-ERP-APP')).toBe('testing');

    request.flush([]);
    await response;
  });
});
