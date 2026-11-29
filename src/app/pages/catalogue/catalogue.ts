import { DecimalPipe } from '@angular/common';
import { Component, computed, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { CartService } from '../../core/cart.service';
import { ShopService } from '../../core/shop.service';
import { ToastService, errorMessage } from '../../core/toast.service';
import { Product } from '../../models';

type SortKey = 'populaire' | 'prix-asc' | 'prix-desc' | 'nom';

@Component({
  selector: 'app-catalogue',
  imports: [RouterLink, FormsModule, DecimalPipe],
  templateUrl: './catalogue.html',
  styleUrl: './catalogue.scss',
})
export class CataloguePage {
  private readonly shop = inject(ShopService);
  private readonly cart = inject(CartService);
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly toast = inject(ToastService);

  protected readonly products = signal<Product[]>([]);
  protected readonly loading = signal(true);
  protected readonly error = signal<string | null>(null);
  protected readonly adding = signal<number | null>(null);

  protected readonly search = signal('');
  protected readonly category = signal('Toutes');
  protected readonly sort = signal<SortKey>('populaire');

  protected readonly categories = computed(() => [
    'Toutes',
    ...new Set(this.products().map((p) => p.category)),
  ]);

  protected readonly filtered = computed(() => {
    const q = normalize(this.search());
    const cat = this.category();
    const list = this.products().filter(
      (p) =>
        (cat === 'Toutes' || p.category === cat) &&
        (!q || normalize(p.name + ' ' + p.category + ' ' + p.description).includes(q)),
    );
    switch (this.sort()) {
      case 'prix-asc':
        return [...list].sort((a, b) => a.price - b.price);
      case 'prix-desc':
        return [...list].sort((a, b) => b.price - a.price);
      case 'nom':
        return [...list].sort((a, b) => a.name.localeCompare(b.name, 'fr'));
      default:
        return list;
    }
  });

  constructor() {
    this.load();
  }

  protected load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.shop.getProducts().subscribe({
      next: (p) => {
        this.products.set(p);
        this.loading.set(false);
      },
      error: (e) => {
        this.error.set(errorMessage(e));
        this.loading.set(false);
      },
    });
  }

  protected add(p: Product): void {
    if (!this.auth.isLoggedIn()) {
      this.toast.show('Connectez-vous pour ajouter des peluches au panier.');
      this.router.navigate(['/connexion'], { queryParams: { retour: '/catalogue' } });
      return;
    }
    this.adding.set(p.id);
    this.cart.add(p.id, 1).subscribe({
      next: () => {
        this.adding.set(null);
        this.toast.success(`${p.emoji} ${p.name} ajouté au panier`);
      },
      error: (e) => {
        this.adding.set(null);
        this.toast.error(e);
      },
    });
  }
}

function normalize(s: string): string {
  return s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').trim();
}
