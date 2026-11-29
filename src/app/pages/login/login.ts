import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AuthService } from '../../core/auth.service';
import { ToastService, errorMessage } from '../../core/toast.service';
import { environment } from '../../../environments/environment';

@Component({
  selector: 'app-login',
  imports: [FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.scss',
})
export class LoginPage {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly toast = inject(ToastService);

  protected readonly mode = signal<'login' | 'register'>('login');
  protected readonly loading = signal(false);
  protected readonly error = signal<string | null>(null);
  protected readonly showDemo = environment.useMockBackend;

  protected username = '';
  protected password = '';

  protected switchMode(m: 'login' | 'register'): void {
    this.mode.set(m);
    this.error.set(null);
  }

  protected fillDemo(user: string, pass: string): void {
    this.mode.set('login');
    this.username = user;
    this.password = pass;
  }

  protected submit(): void {
    if (this.loading()) return;
    this.error.set(null);
    this.loading.set(true);

    const req =
      this.mode() === 'login'
        ? this.auth.login(this.username, this.password)
        : this.auth.register(this.username, this.password);

    req.subscribe({
      next: (r) => {
        this.loading.set(false);
        this.toast.success(`Bienvenue ${r.user.fullName} ! 🧸`);
        const retour = this.route.snapshot.queryParamMap.get('retour');
        this.router.navigateByUrl(retour || (r.user.role === 'admin' ? '/admin' : '/catalogue'));
      },
      error: (e) => {
        this.loading.set(false);
        this.error.set(errorMessage(e));
      },
    });
  }
}
