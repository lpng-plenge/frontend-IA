import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ExpenseAssistantComponent } from './expense-assistant.component';
import { AuthService } from '../../services/auth.service';
import { routes } from '../../app.routes';
import { By } from '@angular/platform-browser';

describe('ExpenseAssistantComponent (US-003)', () => {
  let fixture: ComponentFixture<ExpenseAssistantComponent>;
  let authServiceMock: Partial<AuthService>;
  let router: Router;

  beforeEach(async () => {
    authServiceMock = {
      logout: jest.fn(),
      isAuthenticated: jest.fn().mockReturnValue(true),
      getUserRole: jest.fn().mockReturnValue('expense_assistant'),
    };

    await TestBed.configureTestingModule({
      imports: [ExpenseAssistantComponent],
      providers: [
        provideRouter(routes),
        { provide: AuthService, useValue: authServiceMock },
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(ExpenseAssistantComponent);
    fixture.detectChanges();
  });

  // US-003-AC02: Expense assistant sees the expense assistant dashboard and their menu items
  describe('US-003-AC02 – expense assistant dashboard and menu', () => {
    it('should display the Expense Assistant Dashboard heading', () => {
      const heading = fixture.debugElement.query(By.css('h1'));
      expect(heading).not.toBeNull();
      expect(heading.nativeElement.textContent).toContain('Expense Assistant Dashboard');
    });

    it('should display the Expense Assistant sidebar label', () => {
      const label = (fixture.debugElement.nativeElement as HTMLElement).textContent;
      expect(label).toContain('Expense Assistant');
    });

    it('should display the Overview menu item', () => {
      const links = fixture.debugElement.queryAll(By.css('aside a'));
      const texts = links.map((l) => l.nativeElement.textContent.trim());
      expect(texts).toContain('Overview');
    });

    it('should display the Submit Expense menu item', () => {
      const links = fixture.debugElement.queryAll(By.css('aside a'));
      const texts = links.map((l) => l.nativeElement.textContent.trim());
      expect(texts).toContain('Submit Expense');
    });

    it('should display the My Expenses menu item', () => {
      const links = fixture.debugElement.queryAll(By.css('aside a'));
      const texts = links.map((l) => l.nativeElement.textContent.trim());
      expect(texts).toContain('My Expenses');
    });

    it('should display the Receipts menu item', () => {
      const links = fixture.debugElement.queryAll(By.css('aside a'));
      const texts = links.map((l) => l.nativeElement.textContent.trim());
      expect(texts).toContain('Receipts');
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
