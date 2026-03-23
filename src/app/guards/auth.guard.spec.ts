import { TestBed } from '@angular/core/testing';
import { provideRouter, Router, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { roleGuard } from './auth.guard';
import { AuthService } from '../services/auth.service';
import { routes } from '../app.routes';

function runGuard(
  requiredRole: string,
  authMock: Partial<AuthService>
): boolean | ReturnType<Router['createUrlTree']> {
  TestBed.configureTestingModule({
    providers: [
      provideRouter(routes),
      { provide: AuthService, useValue: authMock },
    ],
  });

  const guard = roleGuard(requiredRole as Parameters<typeof roleGuard>[0]);
  return TestBed.runInInjectionContext(() =>
    guard(
      {} as ActivatedRouteSnapshot,
      {} as RouterStateSnapshot
    )
  ) as boolean | ReturnType<Router['createUrlTree']>;
}

// US-003-AC05: No role can navigate to another role's route directly
describe('roleGuard (US-003-AC05)', () => {
  describe('AC05 – route guard prevents cross-role access', () => {
    it('should redirect unauthenticated user to /login when accessing branch-manager route', () => {
      const result = runGuard('branch_manager', {
        isAuthenticated: jest.fn().mockReturnValue(false),
        getUserRole: jest.fn().mockReturnValue(null),
      });
      expect(result).not.toBe(true);
    });

    it('should allow branch_manager to access the branch-manager route', () => {
      const result = runGuard('branch_manager', {
        isAuthenticated: jest.fn().mockReturnValue(true),
        getUserRole: jest.fn().mockReturnValue('branch_manager'),
      });
      expect(result).toBe(true);
    });

    it('should deny expense_assistant access to the branch-manager route', () => {
      const result = runGuard('branch_manager', {
        isAuthenticated: jest.fn().mockReturnValue(true),
        getUserRole: jest.fn().mockReturnValue('expense_assistant'),
      });
      expect(result).not.toBe(true);
    });

    it('should deny expense_admin access to the branch-manager route', () => {
      const result = runGuard('branch_manager', {
        isAuthenticated: jest.fn().mockReturnValue(true),
        getUserRole: jest.fn().mockReturnValue('expense_admin'),
      });
      expect(result).not.toBe(true);
    });

    it('should deny expense_auditor access to the branch-manager route', () => {
      const result = runGuard('branch_manager', {
        isAuthenticated: jest.fn().mockReturnValue(true),
        getUserRole: jest.fn().mockReturnValue('expense_auditor'),
      });
      expect(result).not.toBe(true);
    });

    it('should allow expense_assistant to access the expense-assistant route', () => {
      const result = runGuard('expense_assistant', {
        isAuthenticated: jest.fn().mockReturnValue(true),
        getUserRole: jest.fn().mockReturnValue('expense_assistant'),
      });
      expect(result).toBe(true);
    });

    it('should deny branch_manager access to the expense-assistant route', () => {
      const result = runGuard('expense_assistant', {
        isAuthenticated: jest.fn().mockReturnValue(true),
        getUserRole: jest.fn().mockReturnValue('branch_manager'),
      });
      expect(result).not.toBe(true);
    });

    it('should allow expense_admin to access the expense-admin route', () => {
      const result = runGuard('expense_admin', {
        isAuthenticated: jest.fn().mockReturnValue(true),
        getUserRole: jest.fn().mockReturnValue('expense_admin'),
      });
      expect(result).toBe(true);
    });

    it('should deny branch_manager access to the expense-admin route', () => {
      const result = runGuard('expense_admin', {
        isAuthenticated: jest.fn().mockReturnValue(true),
        getUserRole: jest.fn().mockReturnValue('branch_manager'),
      });
      expect(result).not.toBe(true);
    });

    it('should allow expense_auditor to access the expense-auditor route', () => {
      const result = runGuard('expense_auditor', {
        isAuthenticated: jest.fn().mockReturnValue(true),
        getUserRole: jest.fn().mockReturnValue('expense_auditor'),
      });
      expect(result).toBe(true);
    });

    it('should deny branch_manager access to the expense-auditor route', () => {
      const result = runGuard('expense_auditor', {
        isAuthenticated: jest.fn().mockReturnValue(true),
        getUserRole: jest.fn().mockReturnValue('branch_manager'),
      });
      expect(result).not.toBe(true);
    });

    it('should return a UrlTree (redirect) when a wrong-role user tries to access a protected route', () => {
      const result = runGuard('expense_admin', {
        isAuthenticated: jest.fn().mockReturnValue(true),
        getUserRole: jest.fn().mockReturnValue('expense_auditor'),
      });
      // UrlTree objects are truthy objects but not === true
      expect(typeof result).toBe('object');
    });
  });
});
