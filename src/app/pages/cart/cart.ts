import { DecimalPipe } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, computed, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { CartService } from '../../core/cart.service';
import { ShopService } from '../../core/shop.service';
import { ToastService } from '../../core/toast.service';
import { uuid } from '../../core/uuid';
import { CartLine } from '../../models';

const FREE_SHIPPING = 5000;
const SHIPPING_FEE = 400;

@Component({
  selector: 'app-cart',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './cart.html',
  styleUrl: './cart.scss',
})
export class CartPage {
  protected readonly cartService = inject(CartService);
  private readonly shop = inject(ShopService);
  private readonly toast = inject(ToastService);
  private readonly router = inject(Router);

  protected readonly cart = this.cartService.cart;
  protected readonly submitting = signal(false);
  protected readonly busyLine = signal<number | null>(null);

  protected readonly freeShipping = FREE_SHIPPING;
  protected readonly shipping = computed(() => (this.cart().total >= FREE_SHIPPING ? 0 : SHIPPING_FEE));
  protected readonly remainingForFree = computed(() => Math.max(0, FREE_SHIPPING - this.cart().total));

  /**
   * Clé d'idempotence de la tentative de commande en cours. Elle est conservée
   * si l'envoi échoue pour une raison réseau / serveur : un nouvel essai réutilise
   * la même clé, donc le serveur ne crée jamais deux fois la même commande.
   */
  private idempotencyKey: string | null = null;

  constructor() {
    this.cartService.refresh();
  }

  protected changeQty(line: CartLine, delta: number): void {
    const q = line.quantity + delta;
    if (q < 1) return this.remove(line);
    this.idempotencyKey = null;
    this.busyLine.set(line.itemId);
    this.cartService.update(line.itemId, q).subscribe({
      next: () => this.busyLine.set(null),
      error: (e) => {
        this.busyLine.set(null);
        this.toast.error(e);
      },
    });
  }

  protected remove(line: CartLine): void {
    this.idempotencyKey = null;
    this.busyLine.set(line.itemId);
    this.cartService.remove(line.itemId).subscribe({
      next: () => this.busyLine.set(null),
      error: (e) => {
        this.busyLine.set(null);
        this.toast.error(e);
      },
    });
  }

  protected checkout(): void {
    if (this.submitting() || this.cart().items.length === 0) return;
    this.submitting.set(true);
    this.idempotencyKey ??= uuid();

    this.shop.placeOrder(this.idempotencyKey).subscribe({
      next: (order) => {
        this.idempotencyKey = null;
        this.cartService.markEmpty();
        this.toast.success(`Commande ${order.reference} confirmée ! 🎉`);
        this.router.navigate(['/commandes'], { queryParams: { nouvelle: order.reference } });
      },
      error: (e: unknown) => {
        this.submitting.set(false);
        this.toast.error(e);
        // Erreur métier (stock insuffisant, panier vide…) : la tentative est terminée.
        if (e instanceof HttpErrorResponse && e.status >= 400 && e.status < 500) {
          this.idempotencyKey = null;
          this.cartService.refresh();
        }
      },
    });
  }
}
