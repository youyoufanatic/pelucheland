import { Component, inject } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { AuthService } from './core/auth.service';
import { CartService } from './core/cart.service';
import { ServerStatusService } from './core/server-status.service';
import { ToastService } from './core/toast.service';
import { environment } from '../environments/environment';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, RouterLink, RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.scss',
})
export class App {
  protected readonly auth = inject(AuthService);
  protected readonly cart = inject(CartService);
  protected readonly status = inject(ServerStatusService);
  protected readonly toast = inject(ToastService);
  protected readonly mock = environment.useMockBackend;
  protected readonly year = new Date().getFullYear();
}
