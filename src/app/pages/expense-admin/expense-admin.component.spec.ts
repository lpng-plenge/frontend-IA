import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { ExpenseAdminComponent } from './expense-admin.component';
import { AuthService } from '../../services/auth.service';
import { routes } from '../../app.routes';
import { By } from '@angular/platform-browser';

describe('ExpenseAdminComponent (US-003)', () => {
  let fixture: ComponentFixture<ExpenseAdminComponent>;
  let authServiceMock: Partial<AuthService>;
  let router: Router;

  beforeEach(async () => {
    authServiceMock = {
      logout: jest.fn(),
      isAuthenticated: jest.fn().mockReturnValue(true),
      getUserRole: jest.fn().mockReturnValue('expense_admin'),
    };

    await TestBed.configureTestingModule({
      imports: [ExpenseAdminComponent],
      providers: [
        provideRouter(routes),
        { provide: AuthService, useValue: authServiceMock },
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(ExpenseAdminComponent);
    fixture.detectChanges();
  });

  // US-003-AC03: Expense administrator sees the expense administrator dashboard and their menu items
  describe('US-003-AC03 – expense administrator dashboard and menu', () => {
    it('should display the Expense Administrator Dashboard heading', () => {
      const heading = fixture.debugElement.query(By.css('h1'));
      expect(heading).not.toBeNull();
      expect(heading.nativeElement.textContent).toContain('Expense Administrator Dashboard');
    });

    it('should display the Expense Administrator sidebar label', () => {
      const label = (fixture.debugElement.nativeElement as HTMLElement).textContent;
      expect(label).toContain('Expense Administrator');
    });

    it('should display the Overview menu item', () => {
      const links = fixture.debugElement.queryAll(By.css('aside a'));
      const texts = links.map((l) => l.nativeElement.textContent.trim());
      expect(texts).toContain('Overview');
    });

    it('should display the All Expenses menu item', () => {
      const links = fixture.debugElement.queryAll(By.css('aside a'));
      const texts = links.map((l) => l.nativeElement.textContent.trim());
      expect(texts).toContain('All Expenses');
    });

    it('should display the Categories menu item', () => {
      const links = fixture.debugElement.queryAll(By.css('aside a'));
      const texts = links.map((l) => l.nativeElement.textContent.trim());
      expect(texts).toContain('Categories');
    });

    it('should display the Users menu item', () => {
      const links = fixture.debugElement.queryAll(By.css('aside a'));
      const texts = links.map((l) => l.nativeElement.textContent.trim());
      expect(texts).toContain('Users');
    });

    it('should display the Policies menu item', () => {
      const links = fixture.debugElement.queryAll(By.css('aside a'));
      const texts = links.map((l) => l.nativeElement.textContent.trim());
      expect(texts).toContain('Policies');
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
