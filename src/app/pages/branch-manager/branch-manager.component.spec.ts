import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { BranchManagerComponent } from './branch-manager.component';
import { AuthService } from '../../services/auth.service';
import { routes } from '../../app.routes';
import { By } from '@angular/platform-browser';

describe('BranchManagerComponent (US-003)', () => {
  let fixture: ComponentFixture<BranchManagerComponent>;
  let authServiceMock: Partial<AuthService>;
  let router: Router;

  beforeEach(async () => {
    authServiceMock = {
      logout: jest.fn(),
      isAuthenticated: jest.fn().mockReturnValue(true),
      getUserRole: jest.fn().mockReturnValue('branch_manager'),
    };

    await TestBed.configureTestingModule({
      imports: [BranchManagerComponent],
      providers: [
        provideRouter(routes),
        { provide: AuthService, useValue: authServiceMock },
      ],
    }).compileComponents();

    router = TestBed.inject(Router);
    fixture = TestBed.createComponent(BranchManagerComponent);
    fixture.detectChanges();
  });

  // US-003-AC01: Branch manager sees the branch manager dashboard and their menu items
  describe('US-003-AC01 – branch manager dashboard and menu', () => {
    it('should display the Branch Manager Dashboard heading', () => {
      const heading = fixture.debugElement.query(By.css('h1'));
      expect(heading).not.toBeNull();
      expect(heading.nativeElement.textContent).toContain('Branch Manager Dashboard');
    });

    it('should display the Branch Manager sidebar label', () => {
      const label = (fixture.debugElement.nativeElement as HTMLElement).textContent;
      expect(label).toContain('Branch Manager');
    });

    it('should display the Overview menu item', () => {
      const links = fixture.debugElement.queryAll(By.css('aside a'));
      const texts = links.map((l) => l.nativeElement.textContent.trim());
      expect(texts).toContain('Overview');
    });

    it('should display the Branch Reports menu item', () => {
      const links = fixture.debugElement.queryAll(By.css('aside a'));
      const texts = links.map((l) => l.nativeElement.textContent.trim());
      expect(texts).toContain('Branch Reports');
    });

    it('should display the Team Expenses menu item', () => {
      const links = fixture.debugElement.queryAll(By.css('aside a'));
      const texts = links.map((l) => l.nativeElement.textContent.trim());
      expect(texts).toContain('Team Expenses');
    });

    it('should display the Approvals menu item', () => {
      const links = fixture.debugElement.queryAll(By.css('aside a'));
      const texts = links.map((l) => l.nativeElement.textContent.trim());
      expect(texts).toContain('Approvals');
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
