import { HttpClient } from '@angular/common/http';
import { Injectable, computed, inject, signal } from '@angular/core';
import { Router } from '@angular/router';
import { Observable, map, switchMap, tap } from 'rxjs';
import { environment } from '../../environments/environment';
import { AuthResponse, User } from '../models';
import { ApiLoginResponse, toUser } from './api-mapping';

const TOKEN_KEY = 'pl-token';
const USER_KEY = 'pl-user';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly http = inject(HttpClient);
  private readonly router = inject(Router);

  private readonly _user = signal<User | null>(readUser());
  readonly user = this._user.asReadonly();
  readonly isLoggedIn = computed(() => this._user() !== null);
  readonly isAdmin = computed(() => this._user()?.role === 'admin');

  get token(): string | null {
    return localStorage.getItem(TOKEN_KEY);
  }

  /** POST /auth/login -> { token, username, role } */
  login(username: string, password: string): Observable<AuthResponse> {
    return this.http.post<ApiLoginResponse>(`${environment.apiUrl}/auth/login`, { username, password }).pipe(
      map((r) => ({ token: r.token, user: toUser(r) })),
      tap((r) => this.store(r)),
    );
  }

  /** POST /auth/register ne renvoie pas de jeton : on se connecte juste après. */
  register(username: string, password: string): Observable<AuthResponse> {
    return this.http
      .post(`${environment.apiUrl}/auth/register`, { username, password })
      .pipe(switchMap(() => this.login(username, password)));
  }

  logout(redirect = true): void {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    this._user.set(null);
    if (redirect) this.router.navigate(['/connexion']);
  }

  private store(r: AuthResponse): void {
    localStorage.setItem(TOKEN_KEY, r.token);
    localStorage.setItem(USER_KEY, JSON.stringify(r.user));
    this._user.set(r.user);
  }
}

function readUser(): User | null {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw && localStorage.getItem(TOKEN_KEY) ? (JSON.parse(raw) as User) : null;
  } catch {
    return null;
  }
}
