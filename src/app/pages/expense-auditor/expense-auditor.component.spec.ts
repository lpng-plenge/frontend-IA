import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ExpenseAuditorComponent } from './expense-auditor.component';
import { AuthService } from '../../services/auth.service';
import { routes } from '../../app.routes';
import { By } from '@angular/platform-browser';

describe('ExpenseAuditorComponent (US-003)', () => {
  let fixture: ComponentFixture<ExpenseAuditorComponent>;
  let authServiceMock: Partial<AuthService>;
  let router: Router;

  beforeEach(async () => {
    authServiceMock = {
      logout: jest.fn(),
      isAuthenticated: jest.fn().mockReturnValue(true),
      getUserRole: jest.fn().mockReturnValue('expense_auditor'),
    };

    await TestBed.configureTestingModule({
      imports: [ExpenseAuditorComponent],
      providers: [
        provideRouter(routes),
        { provide: AuthService, useValue: authServiceMock },
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(ExpenseAuditorComponent);
    fixture.detectChanges();
  });

  // US-003-AC04: Expense auditor sees the expense auditor dashboard and their menu items
  describe('US-003-AC04 – expense auditor dashboard and menu', () => {
    it('should display the Expense Auditor Dashboard heading', () => {
      const heading = fixture.debugElement.query(By.css('h1'));
      expect(heading).not.toBeNull();
      expect(heading.nativeElement.textContent).toContain('Expense Auditor Dashboard');
    });

    it('should display the Expense Auditor sidebar label', () => {
      const label = (fixture.debugElement.nativeElement as HTMLElement).textContent;
      expect(label).toContain('Expense Auditor');
    });

    it('should display the Overview menu item', () => {
      const links = fixture.debugElement.queryAll(By.css('aside a'));
      const texts = links.map((l) => l.nativeElement.textContent.trim());
      expect(texts).toContain('Overview');
    });

    it('should display the Audit Log menu item', () => {
      const links = fixture.debugElement.queryAll(By.css('aside a'));
      const texts = links.map((l) => l.nativeElement.textContent.trim());
      expect(texts).toContain('Audit Log');
    });

    it('should display the Flagged Expenses menu item', () => {
      const links = fixture.debugElement.queryAll(By.css('aside a'));
      const texts = links.map((l) => l.nativeElement.textContent.trim());
      expect(texts).toContain('Flagged Expenses');
    });

    it('should display the Compliance Reports menu item', () => {
      const links = fixture.debugElement.queryAll(By.css('aside a'));
      const texts = links.map((l) => l.nativeElement.textContent.trim());
      expect(texts).toContain('Compliance Reports');
    });

    it('should call authService.logout and navigate to /login when Sign out is clicked', () => {
      const navigateSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);
      const button = fixture.debugElement.query(By.css('button'));
      button.nativeElement.click();
      expect(authServiceMock.logout).toHaveBeenCalled();
      expect(navigateSpy).toHaveBeenCalledWith(['/login']);
    });
  });
});
