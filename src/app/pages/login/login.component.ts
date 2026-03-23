import { Component, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { UserRole } from '../../models/auth.model';

const ROLE_ROUTES: Record<UserRole, string> = {
  branch_manager: '/branch-manager',
  expense_assistant: '/expense-assistant',
  expense_admin: '/expense-admin',
  expense_auditor: '/expense-auditor',
};

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [FormsModule],
  template: `
    <div class="min-h-screen bg-gray-100 flex items-center justify-center">
      <div class="bg-white rounded-2xl shadow-lg p-8 w-full max-w-md">
        <h1 class="text-2xl font-bold text-gray-800 mb-6 text-center">Corporate Portal</h1>

        <form (ngSubmit)="onSubmit()" #loginForm="ngForm" novalidate>
          <div class="mb-4">
            <label for="email" class="block text-sm font-medium text-gray-700 mb-1">
              Email / Username
            </label>
            <input
              id="email"
              name="email"
              type="text"
              [(ngModel)]="email"
              (ngModelChange)="onInputChange()"
              required
              class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="you@company.com"
            />
          </div>

          <div class="mb-6">
            <label for="password" class="block text-sm font-medium text-gray-700 mb-1">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              [(ngModel)]="password"
              (ngModelChange)="onInputChange()"
              required
              class="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="••••••••"
            />
          </div>

          @if (errorMessage) {
            <p class="mb-4 text-sm text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
              {{ errorMessage }}
            </p>
          }

          <button
            type="submit"
            [disabled]="isLoading || !email || !password"
            class="w-full bg-blue-600 text-white font-semibold py-2 px-4 rounded-lg hover:bg-blue-700 disabled:opacity-50 disabled:cursor-not-allowed transition-colors flex items-center justify-center gap-2"
          >
            @if (isLoading) {
              <svg class="animate-spin h-4 w-4 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4"></circle>
                <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"></path>
              </svg>
              <span>Signing in…</span>
            } @else {
              <span>Sign In</span>
            }
          </button>
        </form>
      </div>
    </div>
  `,
})
export class LoginComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  email = '';
  password = '';
  isLoading = false;
  errorMessage = '';

  onInputChange(): void {
    if (this.errorMessage) {
      this.errorMessage = '';
    }
  }

  async onSubmit(): Promise<void> {
    if (!this.email || !this.password || this.isLoading) return;

    this.isLoading = true;
    this.errorMessage = '';

    try {
      const response = await this.authService.login({ email: this.email, password: this.password });
      const route = ROLE_ROUTES[response.role];
      await this.router.navigate([route]);
    } catch {
      this.errorMessage = 'Invalid email or password';
      this.password = '';
    } finally {
      this.isLoading = false;
    }
  }
}
