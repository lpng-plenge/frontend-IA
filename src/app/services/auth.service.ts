import { Injectable, signal } from '@angular/core';
import { AuthResponse, LoginCredentials, UserRole } from '../models/auth.model';

interface MockUser {
  email: string;
  password: string;
  userId: string;
  role: UserRole;
}

const MOCK_USERS: MockUser[] = [
  { email: 'branch@example.com', password: 'password', userId: 'u1', role: 'branch_manager' },
  { email: 'assistant@example.com', password: 'password', userId: 'u2', role: 'expense_assistant' },
  { email: 'admin@example.com', password: 'password', userId: 'u3', role: 'expense_admin' },
  { email: 'auditor@example.com', password: 'password', userId: 'u4', role: 'expense_auditor' },
];

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _currentUser = signal<AuthResponse | null>(null);

  get currentUser() {
    return this._currentUser.asReadonly();
  }

  login(credentials: LoginCredentials): Promise<AuthResponse> {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        const user = MOCK_USERS.find(
          (u) => u.email === credentials.email && u.password === credentials.password
        );
        if (user) {
          const response: AuthResponse = { userId: user.userId, role: user.role };
          this._currentUser.set(response);
          resolve(response);
        } else {
          reject(new Error('Invalid email or password'));
        }
      }, 800);
    });
  }

  logout(): void {
    this._currentUser.set(null);
  }

  isAuthenticated(): boolean {
    return this._currentUser() !== null;
  }

  getUserRole(): UserRole | null {
    return this._currentUser()?.role ?? null;
  }
}
