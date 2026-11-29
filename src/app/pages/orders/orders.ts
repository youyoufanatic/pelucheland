import { DatePipe, DecimalPipe } from '@angular/common';
import { Component, inject, input, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ShopService } from '../../core/shop.service';
import { errorMessage } from '../../core/toast.service';
import { Order } from '../../models';

@Component({
  selector: 'app-orders',
  imports: [RouterLink, DecimalPipe, DatePipe],
  templateUrl: './orders.html',
  styleUrl: './orders.scss',
})
export class OrdersPage {
  /** ?nouvelle=CMD-00001 : met en avant la commande qui vient d'être passée. */
  readonly nouvelle = input<string>();

  private readonly shop = inject(ShopService);
  protected readonly orders = signal<Order[] | null>(null);
  protected readonly error = signal<string | null>(null);

  constructor() {
    this.load();
  }

  protected load(): void {
    this.error.set(null);
    this.shop.myOrders().subscribe({
      next: (o) => this.orders.set(o),
      error: (e) => this.error.set(errorMessage(e)),
    });
  }

  protected itemCount(o: Order): number {
    return o.items.reduce((s, i) => s + i.quantity, 0);
  }
}
