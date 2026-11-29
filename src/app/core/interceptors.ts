import { HttpErrorResponse, HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { inject } from '@angular/core';
import { catchError, tap, throwError } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthService } from './auth.service';
import { ServerStatusService } from './server-status.service';

/** Ajoute le jeton d'authentification et déconnecte l'utilisateur si le serveur répond 401. */
export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.token;
  const isApi = req.url.startsWith(environment.apiUrl);
  const authReq = token && isApi ? req.clone({ setHeaders: { Authorization: `Bearer ${token}` } }) : req;

  return next(authReq).pipe(
    catchError((err: unknown) => {
      if (err instanceof HttpErrorResponse && err.status === 401 && !req.url.includes('/auth/') && auth.isLoggedIn()) {
        auth.logout();
      }
      return throwError(() => err);
    }),
  );
};

/** Lit l'en-tête X-Served-By pour savoir quel serveur d'application a répondu. */
export const serverInfoInterceptor: HttpInterceptorFn = (req, next) => {
  const status = inject(ServerStatusService);
  return next(req).pipe(
    tap({
      next: (e) => {
        if (e instanceof HttpResponse) status.record(e.headers.get('X-Served-By'), true);
      },
      error: (e: unknown) => {
        if (e instanceof HttpErrorResponse) {
          status.record(e.headers?.get('X-Served-By') ?? null, e.status !== 0 && e.status < 500);
        }
      },
    }),
  );
};
