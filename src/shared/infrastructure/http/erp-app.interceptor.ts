import { HttpInterceptorFn } from '@angular/common/http';

export const erpAppInterceptor: HttpInterceptorFn = (req, next) =>
  next(
    req.clone({
      setHeaders: {
        'X-ERP-APP': 'testing',
      },
    }),
  );
