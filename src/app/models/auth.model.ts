export type UserRole =
  | 'branch_manager'
  | 'expense_assistant'
  | 'expense_admin'
  | 'expense_auditor';

export interface AuthResponse {
  userId: string;
  role: UserRole;
}

export interface LoginCredentials {
  email: string;
  password: string;
}
