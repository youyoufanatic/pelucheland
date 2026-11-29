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
    if (err.status === 0) return 'Serveur injoignable. Réessayez dans un instant.';
    const msg = (err.error as { message?: string } | null)?.message;
    if (msg) return translateMessage(msg);
    if (err.status === 401) return 'Identifiant ou mot de passe incorrect, ou session expirée.';
    if (err.status === 403) return 'Accès réservé aux administrateurs.';
    if (err.status === 404) return 'Élément introuvable.';
    if (err.status >= 500) return `Le serveur a rencontré une erreur (${err.status}). Réessayez.`;
    return `Erreur ${err.status}`;
  }
  return 'Une erreur inattendue est survenue.';
}
