# Requirement: Corporate Portal Login with Role-Based Access

## Context
The product is a corporate expense management portal. This is the MVP foundation: a login screen that authenticates users and routes them to role-specific views. Four roles exist in the system — branch manager, expense assistant, expense administrator, and expense auditor — each with a distinct dashboard and menu.

## Goals
- Provide a secure, role-aware login entry point for the corporate portal.
- Redirect each authenticated user to the view and menu corresponding to their role.
- Display clear error feedback when credentials are invalid.

## User Stories

### US-001: User Login with Valid Credentials
**As an** authenticated corporate user (any role), **I want** to enter my credentials on the login page **so that** I am redirected to my role-specific dashboard.

**Acceptance Criteria:**
- [ ] A login form is displayed with fields: email/username and password.
- [ ] Submitting valid credentials redirects the user to the dashboard corresponding to their role.
- [ ] Each role (branch manager, expense assistant, expense administrator, expense auditor) is routed to a distinct route/view.
- [ ] The login button shows a loading state while the authentication request is in progress.
- [ ] Typecheck / lint passes.
- [ ] Visually verified in browser.

### US-002: Login Failure with Invalid Credentials
**As an** unauthenticated user, **I want** to see a clear error message when I enter wrong credentials **so that** I know my login failed and can try again.

**Acceptance Criteria:**
- [ ] Submitting invalid credentials does NOT redirect the user.
- [ ] An inline error message is displayed on the form (e.g. "Invalid email or password").
- [ ] The password field is cleared after a failed attempt.
- [ ] The error message disappears when the user starts typing again.
- [ ] Typecheck / lint passes.
- [ ] Visually verified in browser.

### US-003: Role-Specific Dashboard and Menu
**As an** authenticated user, **I want** to see a dashboard and navigation menu tailored to my role **so that** I only access the options relevant to my responsibilities.

**Acceptance Criteria:**
- [ ] Branch manager sees the branch manager dashboard and their menu items.
- [ ] Expense assistant sees the expense assistant dashboard and their menu items.
- [ ] Expense administrator sees the expense administrator dashboard and their menu items.
- [ ] Expense auditor sees the expense auditor dashboard and their menu items.
- [ ] No role can navigate to another role's route directly (route guard in place).
- [ ] Typecheck / lint passes.
- [ ] Visually verified in browser with each role.

## Functional Requirements
- FR-1: The login form must validate that both fields are non-empty before submitting.
- FR-2: On successful authentication, the application must read the user's role from the auth response and route accordingly.
- FR-3: Route guards must protect role-specific routes, redirecting unauthorized access back to the login page.
- FR-4: Invalid credentials must trigger a visible, user-friendly error message on the login form.
- FR-5: The UI must be built with Angular and styled with Tailwind CSS.
- FR-6: The application must define at least four named routes: `/branch-manager`, `/expense-assistant`, `/expense-admin`, `/expense-auditor`.
- FR-7: Authentication must be handled by an Angular mock service that returns a response object containing the user's role as a string upon successful login, and throws/returns an error on invalid credentials.

## Non-Goals (Out of Scope)
- Password reset / forgot password flow.
- User registration or account creation.
- Detailed functionality within each role's dashboard (beyond the shell/menu structure).
- Multi-factor authentication (MFA).
- Session persistence across browser tabs or token refresh logic.
- Backend / API implementation (assumed to be provided externally).

## Open Questions
- Is there a design mockup or brand guide (colors, logo) to follow for the Tailwind styles? *(no answer yet — use neutral Tailwind defaults)*

## Decisions Recorded
- **Authentication:** Implemented via an Angular mock service (no real backend for MVP).
- **Role value:** The mock service returns the role as a string (e.g. `"branch_manager"`, `"expense_assistant"`, `"expense_admin"`, `"expense_auditor"`) which the app uses for routing.
