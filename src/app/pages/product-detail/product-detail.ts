import { DecimalPipe } from '@angular/common';
import { Component, OnInit, inject, input, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { CartService } from '../../core/cart.service';
import { ShopService } from '../../core/shop.service';
import { ToastService, errorMessage } from '../../core/toast.service';
import { Product } from '../../models';

@Component({
  selector: 'app-product-detail',
  imports: [RouterLink, DecimalPipe],
  templateUrl: './product-detail.html',
  styleUrl: './product-detail.scss',
})
export class ProductDetailPage implements OnInit {
  /** Paramètre de route :id (withComponentInputBinding). */
  readonly id = input.required<string>();

  private readonly shop = inject(ShopService);
  private readonly cart = inject(CartService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  protected readonly product = signal<Product | null>(null);
  protected readonly error = signal<string | null>(null);
  protected readonly qty = signal(1);
  protected readonly adding = signal(false);

  ngOnInit(): void {
    this.shop.getProduct(Number(this.id())).subscribe({
      next: (p) => this.product.set(p),
      error: (e) => this.error.set(errorMessage(e)),
    });
  }

  protected changeQty(delta: number): void {
    const max = this.product()?.stock ?? 1;
    this.qty.update((q) => Math.min(max, Math.max(1, q + delta)));
  }

  protected add(goToCart = false): void {
    const p = this.product();
    if (!p) return;
    if (!this.auth.isLoggedIn()) {
      this.toast.show('Connectez-vous pour ajouter des peluches au panier.');
      this.router.navigate(['/connexion'], { queryParams: { retour: `/peluche/${p.id}` } });
      return;
    }
    this.adding.set(true);
    this.cart.add(p.id, this.qty()).subscribe({
      next: () => {
        this.adding.set(false);
        this.toast.success(`${this.qty()} × ${p.name} ajouté(s) au panier`);
        if (goToCart) this.router.navigate(['/panier']);
      },
      error: (e) => {
        this.adding.set(false);
        this.toast.error(e);
      },
    });
  }
}
