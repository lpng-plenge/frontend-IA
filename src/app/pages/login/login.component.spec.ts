import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { LoginComponent } from './login.component';
import { AuthService } from '../../services/auth.service';
import { routes } from '../../app.routes';
import { By } from '@angular/platform-browser';

describe('LoginComponent (US-001)', () => {
  let fixture: ComponentFixture<LoginComponent>;
  let component: LoginComponent;
  let loginMock: jest.Mock;
  let isAuthenticatedMock: jest.Mock;
  let getUserRoleMock: jest.Mock;
  let authServiceMock: Partial<AuthService>;
  let router: Router;

  beforeEach(async () => {
    loginMock = jest.fn();
    isAuthenticatedMock = jest.fn().mockReturnValue(false);
    getUserRoleMock = jest.fn().mockReturnValue(null);

    authServiceMock = {
      login: loginMock,
      logout: jest.fn(),
      isAuthenticated: isAuthenticatedMock,
      getUserRole: getUserRoleMock,
    };

    await TestBed.configureTestingModule({
      imports: [LoginComponent],
      providers: [
        provideRouter(routes),
        { provide: AuthService, useValue: authServiceMock },
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(LoginComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  // US-001-AC01: Login form displayed with email/username and password fields
  describe('AC01 – form fields are displayed', () => {
    it('should render an email input field', () => {
      const emailInput = fixture.debugElement.query(By.css('input[name="email"]'));
      expect(emailInput).not.toBeNull();
    });

    it('should render a password input field', () => {
      const passwordInput = fixture.debugElement.query(By.css('input[name="password"]'));
      expect(passwordInput).not.toBeNull();
    });

    it('should render a submit button', () => {
      const button = fixture.debugElement.query(By.css('button[type="submit"]'));
      expect(button).not.toBeNull();
    });
  });

  // US-001-AC02: Submitting valid credentials redirects to role-specific dashboard
  describe('AC02 – valid credentials redirect to role dashboard', () => {
    it('should navigate to /branch-manager when role is branch_manager', async () => {
      loginMock.mockResolvedValue({ userId: 'u1', role: 'branch_manager' });
      const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);

      component.email = 'branch@example.com';
      component.password = 'password';
      await component.onSubmit();

      expect(navigateSpy).toHaveBeenCalledWith(['/branch-manager']);
    });

    it('should navigate to /expense-assistant when role is expense_assistant', async () => {
      loginMock.mockResolvedValue({ userId: 'u2', role: 'expense_assistant' });
      const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);

      component.email = 'assistant@example.com';
      component.password = 'password';
      await component.onSubmit();

      expect(navigateSpy).toHaveBeenCalledWith(['/expense-assistant']);
    });

    it('should navigate to /expense-admin when role is expense_admin', async () => {
      loginMock.mockResolvedValue({ userId: 'u3', role: 'expense_admin' });
      const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);

      component.email = 'admin@example.com';
      component.password = 'password';
      await component.onSubmit();

      expect(navigateSpy).toHaveBeenCalledWith(['/expense-admin']);
    });

    it('should navigate to /expense-auditor when role is expense_auditor', async () => {
      loginMock.mockResolvedValue({ userId: 'u4', role: 'expense_auditor' });
      const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);

      component.email = 'auditor@example.com';
      component.password = 'password';
      await component.onSubmit();

      expect(navigateSpy).toHaveBeenCalledWith(['/expense-auditor']);
    });
  });

  // US-001-AC03: Each role routes to a distinct route/view (verified via route config)
  describe('AC03 – each role has a distinct route', () => {
    it('routes config has a distinct path for branch-manager', () => {
      const route = routes.find((r) => r.path === 'branch-manager');
      expect(route).toBeDefined();
    });

    it('routes config has a distinct path for expense-assistant', () => {
      const route = routes.find((r) => r.path === 'expense-assistant');
      expect(route).toBeDefined();
    });

    it('routes config has a distinct path for expense-admin', () => {
      const route = routes.find((r) => r.path === 'expense-admin');
      expect(route).toBeDefined();
    });

    it('routes config has a distinct path for expense-auditor', () => {
      const route = routes.find((r) => r.path === 'expense-auditor');
      expect(route).toBeDefined();
    });
  });

  // US-002: Login Failure with Invalid Credentials
  describe('US-002 – login failure with invalid credentials', () => {
    // US-002-AC01: Submitting invalid credentials does NOT redirect the user
    describe('AC01 – no redirect on invalid credentials', () => {
      it('should NOT call router.navigate when login fails', async () => {
        loginMock.mockRejectedValue(new Error('Invalid credentials'));
        const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);

        component.email = 'wrong@example.com';
        component.password = 'wrongpassword';
        await component.onSubmit();

        expect(navigateSpy).not.toHaveBeenCalled();
      });
    });

    // US-002-AC02: An inline error message is displayed on the form
    describe('AC02 – inline error message is displayed', () => {
      it('should set errorMessage to "Invalid email or password" on failed login', async () => {
        loginMock.mockRejectedValue(new Error('Invalid credentials'));

        component.email = 'wrong@example.com';
        component.password = 'wrongpassword';
        await component.onSubmit();

        expect(component.errorMessage).toBe('Invalid email or password');
      });

      it('should render the error message in the DOM after a failed login', async () => {
        loginMock.mockRejectedValue(new Error('Invalid credentials'));

        component.email = 'wrong@example.com';
        component.password = 'wrongpassword';
        await component.onSubmit();
        fixture.detectChanges();

        const errorEl = fixture.debugElement.query(By.css('p'));
        expect(errorEl).not.toBeNull();
        expect(errorEl.nativeElement.textContent).toContain('Invalid email or password');
      });
    });

    // US-002-AC03: The password field is cleared after a failed attempt
    describe('AC03 – password field is cleared after failure', () => {
      it('should clear the password field after a failed login attempt', async () => {
        loginMock.mockRejectedValue(new Error('Invalid credentials'));

        component.email = 'wrong@example.com';
        component.password = 'wrongpassword';
        await component.onSubmit();

        expect(component.password).toBe('');
      });
    });

    // US-002-AC04: The error message disappears when the user starts typing again
    describe('AC04 – error message clears on input change', () => {
      it('should clear errorMessage when the user changes the email input', async () => {
        loginMock.mockRejectedValue(new Error('Invalid credentials'));

        component.email = 'wrong@example.com';
        component.password = 'wrongpassword';
        await component.onSubmit();

        expect(component.errorMessage).toBeTruthy();

        component.email = 'new@example.com';
        component.onInputChange();

        expect(component.errorMessage).toBe('');
      });

      it('should clear errorMessage when the user changes the password input', async () => {
        loginMock.mockRejectedValue(new Error('Invalid credentials'));

        component.email = 'wrong@example.com';
        component.password = 'wrongpassword';
        await component.onSubmit();

        expect(component.errorMessage).toBeTruthy();

        component.password = 'newpassword';
        component.onInputChange();

        expect(component.errorMessage).toBe('');
      });

      it('should not render the error paragraph after input change clears the message', async () => {
        loginMock.mockRejectedValue(new Error('Invalid credentials'));

        component.email = 'wrong@example.com';
        component.password = 'wrongpassword';
        await component.onSubmit();
        fixture.detectChanges();

        // Error visible
        expect(fixture.debugElement.query(By.css('p'))).not.toBeNull();

        // User starts typing
        component.email = 'corrected@example.com';
        component.onInputChange();
        fixture.detectChanges();

        // Error gone
        expect(fixture.debugElement.query(By.css('p'))).toBeNull();
      });
    });
  });

  // US-001-AC04: Login button shows loading state while request is in progress
  describe('AC04 – loading state on submit button', () => {
    it('should set isLoading to true while awaiting login', async () => {
      let resolveLogin!: (value: { userId: string; role: 'branch_manager' }) => void;
      loginMock.mockReturnValue(
        new Promise((res) => { resolveLogin = res as typeof resolveLogin; })
      );
      jest.spyOn(router, 'navigate').mockResolvedValue(true);

      component.email = 'branch@example.com';
      component.password = 'password';
      const submitPromise = component.onSubmit();

      expect(component.isLoading).toBe(true);

      resolveLogin({ userId: 'u1', role: 'branch_manager' });
      await submitPromise;

      expect(component.isLoading).toBe(false);
    });

    it('should disable the submit button while loading', async () => {
      let resolveLogin!: (value: { userId: string; role: 'branch_manager' }) => void;
      loginMock.mockReturnValue(
        new Promise((res) => { resolveLogin = res as typeof resolveLogin; })
      );
      jest.spyOn(router, 'navigate').mockResolvedValue(true);

      component.email = 'branch@example.com';
      component.password = 'password';
      const submitPromise = component.onSubmit();
      fixture.detectChanges();

      const button = fixture.debugElement.query(By.css('button[type="submit"]'));
      expect((button.nativeElement as HTMLButtonElement).disabled).toBe(true);

      resolveLogin({ userId: 'u1', role: 'branch_manager' });
      await submitPromise;
    });

    it('should show loading text while in loading state', async () => {
      let resolveLogin!: (value: { userId: string; role: 'branch_manager' }) => void;
      loginMock.mockReturnValue(
        new Promise((res) => { resolveLogin = res as typeof resolveLogin; })
      );
      jest.spyOn(router, 'navigate').mockResolvedValue(true);

      component.email = 'branch@example.com';
      component.password = 'password';
      const submitPromise = component.onSubmit();
      fixture.detectChanges();

      const buttonText = (fixture.debugElement.nativeElement as HTMLElement)
        .querySelector('button[type="submit"]')!.textContent;
      expect(buttonText).toContain('Signing in');

      resolveLogin({ userId: 'u1', role: 'branch_manager' });
      await submitPromise;
    });
  });
});
