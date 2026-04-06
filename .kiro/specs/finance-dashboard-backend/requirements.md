# Requirements: Finance Dashboard Backend

## Functional Requirements

### Authentication & Users

- REQ-1: The system SHALL allow any client to register a new user with name, email, password, and optional role (viewer|analyst|admin).
- REQ-2: The system SHALL hash passwords with bcrypt (saltRounds: 12) before storing.
- REQ-3: The system SHALL return a signed JWT on successful register and login.
- REQ-4: The system SHALL allow admin users to list all users.
- REQ-5: The system SHALL allow admin users to update a user's role or isActive status.

### Financial Records

- REQ-6: The system SHALL allow admin users to create financial records (amount, type, category, date, notes).
- REQ-7: The system SHALL allow admin and analyst users to list records with filters (type, category, date range, search) and pagination.
- REQ-8: The system SHALL allow all authenticated users to retrieve a single record by ID.
- REQ-9: The system SHALL allow admin users to update a financial record.
- REQ-10: The system SHALL soft-delete records (isDeleted=true) rather than permanently removing them.
- REQ-11: All queries MUST exclude records where isDeleted=true.

### Dashboard

- REQ-12: The system SHALL provide a summary endpoint returning totalIncome, totalExpenses, netBalance via aggregation.
- REQ-13: The system SHALL provide a by-category endpoint returning { category, total, count } per category.
- REQ-14: The system SHALL provide a monthly-trends endpoint returning { year, month, income, expenses } sorted ascending.
- REQ-15: The system SHALL provide a recent endpoint returning the last 5 transactions by date desc.
- REQ-16: Dashboard endpoints SHALL be accessible to admin and analyst roles only.

### Security & Middleware

- REQ-17: The system SHALL verify JWT Bearer tokens on all protected routes and return 401 if invalid/missing.
- REQ-18: The system SHALL return 403 if the user's role is not in the allowed roles list.
- REQ-19: The system SHALL return 403 if the user's isActive is false.
- REQ-20: The system SHALL apply rate limiting of 100 requests per 15-minute window on all /api routes.
