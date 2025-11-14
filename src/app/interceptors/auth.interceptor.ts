import { HttpInterceptorFn } from '@angular/common/http';
import { inject, PLATFORM_ID } from '@angular/core';
import { isPlatformBrowser } from '@angular/common';
import { AuthService } from '../services/auth.service';

// 👇 This line MUST start with 'export'
export const AuthInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const platformId = inject(PLATFORM_ID);

  // Only access localStorage in browser
  if (isPlatformBrowser(platformId)) {
    const token = authService.getToken();

    if (token) {
      const authReq = req.clone({
        setHeaders: { Authorization: `Bearer ${token}` }
      });
      console.log('✅ Token attached by interceptor for:', req.url);
      return next(authReq);
    }
  }

  console.log('⚠️ No token found, continuing request:', req.url);
  return next(req);
};
