import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { forkJoin } from 'rxjs';
import { ServerStatusService } from '../../core/server-status.service';
import { ShopService } from '../../core/shop.service';
import { ToastService, errorMessage } from '../../core/toast.service';
import { CATALOGUE } from '../../data/catalogue';
import { resetDb } from '../../mock/mock-db';
import { Order, Product } from '../../models';
import { environment } from '../../../environments/environment';

type Tab = 'stock' | 'commandes' | 'serveurs';

@Component({
  selector: 'app-admin',
  imports: [DecimalPipe, DatePipe],
  templateUrl: './admin.html',
  styleUrl: './admin.scss',
})
export class AdminPage {
  private readonly shop = inject(ShopService);
  private readonly toast = inject(ToastService);
  protected readonly status = inject(ServerStatusService);

  protected readonly tab = signal<Tab>('stock');
  protected readonly products = signal<Product[]>([]);
  protected readonly orders = signal<Order[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);
  protected readonly importing = signal(false);
  protected readonly testing = signal(false);
  protected readonly mock = environment.useMockBackend;
  protected readonly catalogueSize = CATALOGUE.length;

  protected readonly revenue = computed(() => this.orders().reduce((s, o) => s + o.total, 0));
  protected readonly unitsSold = computed(() =>
    this.orders().reduce((s, o) => s + o.items.reduce((a, i) => a + i.quantity, 0), 0),
  );
  protected readonly totalStock = computed(() => this.products().reduce((s, p) => s + p.stock, 0));
  protected readonly lowStock = computed(() => this.products().filter((p) => p.stock <= 5).length);
  protected readonly soldByProduct = computed(() => {
    const map: Record<number, number> = {};
    for (const o of this.orders()) for (const i of o.items) map[i.productId] = (map[i.productId] ?? 0) + i.quantity;
    return map;
  });
  protected readonly serverRows = computed(() => {
    const counts = this.status.counts();
    const total = this.status.total() || 1;
    return Object.entries(counts)
      .sort(([a], [b]) => a.localeCompare(b))
      .map(([name, n]) => ({ name, n, pct: Math.round((n / total) * 100) }));
  });

  constructor() {
    this.load();
  }

  protected load(): void {
    this.loading.set(true);
    this.error.set(null);
    forkJoin({ products: this.shop.getProducts(), orders: this.shop.allOrders() }).subscribe({
      next: ({ products, orders }) => {
        this.products.set(products);
        this.orders.set(orders);
        this.loading.set(false);
      },
      error: (e) => {
        this.error.set(errorMessage(e));
        this.loading.set(false);
      },
    });
  }

  /** Crée dans la base les peluches du catalogue qui manquent (une seule fois suffit). */
  protected importCatalogue(): void {
    if (this.importing()) return;
    this.importing.set(true);
    this.shop.importCatalogue(this.products()).subscribe({
      next: (r) => {
        this.importing.set(false);
        this.toast.success(
          r.created ? `${r.created} peluche(s) ajoutée(s) à la base 🎉` : 'Le catalogue est déjà complet dans la base.',
        );
        this.load();
      },
      error: (e) => {
        this.importing.set(false);
        this.toast.error(e);
        this.load();
      },
    });
  }

  /** Scénario 3 du sujet : vérifier que les requêtes sont réparties entre les serveurs. */
  protected testDistribution(n = 30): void {
    this.testing.set(true);
    this.status.reset();
    forkJoin(Array.from({ length: n }, () => this.shop.ping())).subscribe({
      next: () => {
        this.testing.set(false);
        if (this.status.total() === 0) {
          this.toast.show("Aucun en-tête X-Served-By reçu : ajoutez-le dans HAProxy (voir README).", 'error', 6000);
        } else {
          this.toast.success(`${n} requêtes envoyées au load balancer`);
        }
      },
      error: (e) => {
        this.testing.set(false);
        this.toast.error(e);
      },
    });
  }

  protected exportCsv(): void {
    const rows: (string | number)[][] = [['Référence', 'Date', 'Peluche', 'Quantité', 'Prix unitaire (DA)', 'Total ligne (DA)', 'Total commande (DA)']];
    for (const o of this.orders()) {
      for (const i of o.items) {
        rows.push([o.reference, o.createdAt, i.name, i.quantity, i.price, i.price * i.quantity, o.total]);
      }
    }
    rows.push([], ['ID', 'Peluche', 'Catégorie', 'Prix (DA)', 'Stock restant', 'Vendus']);
    for (const p of this.products()) {
      rows.push([p.id, p.name, p.category, p.price, p.stock, this.soldByProduct()[p.id] ?? 0]);
    }
    const csv = rows.map((r) => r.map((c) => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\r\n');
    const blob = new Blob(['﻿' + csv], { type: 'text/csv;charset=utf-8' });
    const a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = `pelucheland-commandes-stock-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(a.href);
  }

  protected resetDemo(): void {
    if (!confirm('Réinitialiser la base de démonstration (stock, commandes, comptes créés) ?')) return;
    resetDb();
    this.toast.success('Base de démonstration réinitialisée');
    this.load();
  }
}
