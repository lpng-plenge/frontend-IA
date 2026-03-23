import { Routes } from '@angular/router';
import { roleGuard } from './guards/auth.guard';
import { LoginComponent } from './pages/login/login.component';
import { BranchManagerComponent } from './pages/branch-manager/branch-manager.component';
import { ExpenseAssistantComponent } from './pages/expense-assistant/expense-assistant.component';
import { ExpenseAdminComponent } from './pages/expense-admin/expense-admin.component';
import { ExpenseAuditorComponent } from './pages/expense-auditor/expense-auditor.component';

export const routes: Routes = [
  { path: '', redirectTo: '/login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: 'branch-manager',
    component: BranchManagerComponent,
    canActivate: [roleGuard('branch_manager')],
  },
  {
    path: 'expense-assistant',
    component: ExpenseAssistantComponent,
    canActivate: [roleGuard('expense_assistant')],
  },
  {
    path: 'expense-admin',
    component: ExpenseAdminComponent,
    canActivate: [roleGuard('expense_admin')],
  },
  {
    path: 'expense-auditor',
    component: ExpenseAuditorComponent,
    canActivate: [roleGuard('expense_auditor')],
  },
  { path: '**', redirectTo: '/login' },
];
