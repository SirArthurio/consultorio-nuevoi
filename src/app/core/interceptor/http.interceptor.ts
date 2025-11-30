import { HttpInterceptorFn } from '@angular/common/http';
import { keys } from 'src/app/features/auth/const/keys.const';

export const httpInterceptor: HttpInterceptorFn = (req, next) => {
  const token = sessionStorage.getItem(keys.token);

  let headersConfig: any = {
    'Content-Type': 'application/json',
  };

  if (token) {
    const cleanToken = token.replace(/"/g, '');

    headersConfig['Authorization'] = `Bearer ${cleanToken}`;
  }

  const clonedRequest = req.clone({ setHeaders: headersConfig });

  return next(clonedRequest);
};
