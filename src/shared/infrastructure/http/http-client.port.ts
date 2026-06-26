export interface HttpRequestOptions extends Omit<RequestInit, 'method' | 'body'> {
  readonly headers?: Record<string, string>;
}

import { InjectionToken } from '@angular/core';

export interface HttpClient {
  get<T>(url: string, options?: HttpRequestOptions): Promise<T>;
  post<T>(url: string, body: unknown, options?: HttpRequestOptions): Promise<T>;
  put<T>(url: string, body: unknown, options?: HttpRequestOptions): Promise<T>;
  delete<T>(url: string, options?: HttpRequestOptions): Promise<T>;
}

export const HTTP_CLIENT = new InjectionToken<HttpClient>('HTTP_CLIENT');
