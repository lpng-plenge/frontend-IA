import { Component, inject } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-expense-auditor',
  standalone: true,
  template: `
    <div class="min-h-screen bg-gray-50">
      <nav class="bg-white shadow-sm border-b border-gray-200">
        <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div class="flex items-center justify-between h-16">
            <span class="text-lg font-semibold text-gray-800">Corporate Portal</span>
            <button
              (click)="logout()"
              class="text-sm text-gray-500 hover:text-gray-800 transition-colors"
            >
              Sign out
            </button>
          </div>
        </div>
      </nav>

      <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 flex gap-6">
        <aside class="w-56 shrink-0">
          <nav class="bg-white rounded-xl shadow-sm border border-gray-200 p-4 space-y-1">
            <p class="text-xs font-semibold text-gray-400 uppercase tracking-wider mb-3">Expense Auditor</p>
            <a class="block px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-amber-50 hover:text-amber-700 cursor-pointer">Overview</a>
            <a class="block px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-amber-50 hover:text-amber-700 cursor-pointer">Audit Log</a>
            <a class="block px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-amber-50 hover:text-amber-700 cursor-pointer">Flagged Expenses</a>
            <a class="block px-3 py-2 rounded-lg text-sm text-gray-700 hover:bg-amber-50 hover:text-amber-700 cursor-pointer">Compliance Reports</a>
          </nav>
        </aside>

        <main class="flex-1">
          <h1 class="text-2xl font-bold text-gray-800 mb-2">Expense Auditor Dashboard</h1>
          <p class="text-gray-500 text-sm">Review expense records and compliance reports.</p>
        </main>
      </div>
    </div>
  `,
})
export class ExpenseAuditorComponent {
  private authService = inject(AuthService);
  private router = inject(Router);

  logout(): void {
    this.authService.logout();
    this.router.navigate(['/login']);
  }
}
