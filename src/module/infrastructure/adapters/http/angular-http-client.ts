import { HttpClient as AngularHttpClient, HttpHeaders } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { firstValueFrom } from 'rxjs';

import { HttpClient, HttpRequestOptions } from './http-client.port';

@Injectable()
export class AngularHttpClientAdapter implements HttpClient {
  private readonly http = inject(AngularHttpClient);

  get<T>(url: string, options?: HttpRequestOptions): Promise<T> {
    return firstValueFrom(this.http.get<T>(url, { headers: this.toHeaders(options) }));
  }

  post<T>(url: string, body: unknown, options?: HttpRequestOptions): Promise<T> {
    return firstValueFrom(
      this.http.post<T>(url, body, {
        headers: this.toHeaders(options, { 'Content-Type': 'application/json' }),
      }),
    );
  }

  put<T>(url: string, body: unknown, options?: HttpRequestOptions): Promise<T> {
    return firstValueFrom(
      this.http.put<T>(url, body, {
        headers: this.toHeaders(options, { 'Content-Type': 'application/json' }),
      }),
    );
  }

  delete<T>(url: string, options?: HttpRequestOptions): Promise<T> {
    return firstValueFrom(this.http.delete<T>(url, { headers: this.toHeaders(options) }));
  }

  private toHeaders(
    options?: HttpRequestOptions,
    defaults?: Record<string, string>,
  ): HttpHeaders | undefined {
    const merged = { ...defaults, ...options?.headers };

    if (Object.keys(merged).length === 0) {
      return undefined;
    }

    return new HttpHeaders(merged);
  }
}
