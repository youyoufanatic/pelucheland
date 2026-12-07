import { HttpErrorResponse } from '@angular/common/http';
import { Injectable, signal } from '@angular/core';
import { translateMessage } from './api-mapping';

export type ToastType = 'success' | 'error' | 'info';
export interface Toast {
  id: number;
  type: ToastType;
  message: string;
}

@Injectable({ providedIn: 'root' })
export class ToastService {
  private nextId = 1;
  readonly toasts = signal<Toast[]>([]);

  show(message: string, type: ToastType = 'info', ms = 3500): void {
    const id = this.nextId++;
    this.toasts.update((t) => [...t, { id, type, message }]);
    setTimeout(() => this.dismiss(id), ms);
  }

  success(message: string): void {
    this.show(message, 'success');
  }

  error(err: unknown): void {
    this.show(errorMessage(err), 'error', 5000);
  }

  dismiss(id: number): void {
    this.toasts.update((t) => t.filter((x) => x.id !== id));
  }
}

export function errorMessage(err: unknown): string {
  if (err instanceof HttpErrorResponse) {
    if (err.status === 0) return 'Server unreachable. Please try again in a moment.';
    const msg = (err.error as { message?: string } | null)?.message;
    if (msg) return translateMessage(msg);
    if (err.status === 401) return 'Incorrect username or password, or session expired.';
    if (err.status === 403) return 'Access restricted to administrators.';
    if (err.status === 404) return 'Item not found.';
    if (err.status >= 500) return `The server ran into an error (${err.status}). Please try again.`;
    return `Error ${err.status}`;
  }
  return 'An unexpected error occurred.';
}
