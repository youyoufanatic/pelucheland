import { Injectable, computed, signal } from '@angular/core';

/**
 * Garde la trace du serveur d'application qui a répondu (en-tête X-Served-By
 * ajouté par le backend ou le load balancer) pour visualiser la répartition de charge.
 */
@Injectable({ providedIn: 'root' })
export class ServerStatusService {
  readonly lastServer = signal<string | null>(null);
  readonly healthy = signal(true);
  readonly counts = signal<Record<string, number>>({});
  readonly total = computed(() => Object.values(this.counts()).reduce((a, b) => a + b, 0));

  record(server: string | null, healthy: boolean): void {
    this.healthy.set(healthy);
    if (!server) return;
    this.lastServer.set(server);
    this.counts.update((c) => ({ ...c, [server]: (c[server] ?? 0) + 1 }));
  }

  reset(): void {
    this.counts.set({});
  }
}
