# Finance Dashboard Backend

A production-grade RESTful API for financial data processing and access control, built with Node.js, Express.js, and MongoDB.

---

## Architecture

```
┌─────────────────────────────────────────────────────────────┐
│                        HTTP Client                          │
└──────────────────────────┬──────────────────────────────────┘
                           │
┌──────────────────────────▼──────────────────────────────────┐
│                    Express App (app.js)                      │
│  helmet · cors · morgan · express-rate-limit · json parser  │
└──────────────────────────┬──────────────────────────────────┘
                           │
          ┌────────────────┼────────────────┐
          │                │                │
    /api/auth        /api/records     /api/dashboard
    /api/users
          │
┌─────────▼──────────────────────────────────────────────┐
│                      Routes Layer                       │
│  [Validator] → [authenticate] → [authorizeRoles]        │
└─────────┬──────────────────────────────────────────────┘
          │
┌─────────▼──────────────────────────────────────────────┐
│                   Controllers Layer                     │
│          (parse req, call service, send res)            │
└─────────────────────────┬──────────────────────────────┘
                          │
┌─────────────────────────▼──────────────────────────────┐
│                    Services Layer                       │
│         (ALL business logic + DB queries)               │
└─────────────────────────┬──────────────────────────────┘
                          │
┌─────────────────────────▼──────────────────────────────┐
│                    Models Layer                         │
│           (Mongoose schemas, no logic)                  │
└─────────────────────────┬──────────────────────────────┘
                          │
                       MongoDB
```

## Project Structure

```
finance-dashboard-backend/
├── app.js
├── server.js
├── .env.example
├── package.json
├── config/
│   ├── constants.js
│   └── db.js
├── models/
│   ├── user.model.js
│   └── record.model.js
├── services/
│   ├── auth.service.js
│   ├── user.service.js
│   ├── record.service.js
│   └── dashboard.service.js
├── controllers/
│   ├── auth.controller.js
│   ├── user.controller.js
│   ├── record.controller.js
│   └── dashboard.controller.js
├── routes/
│   ├── auth.routes.js
│   ├── user.routes.js
│   ├── record.routes.js
│   └── dashboard.routes.js
├── middleware/
│   ├── authenticate.js
│   ├── authorizeRoles.js
│   └── errorHandler.js
├── validators/
│   ├── validate.js
│   ├── auth.validator.js
│   ├── user.validator.js
│   └── record.validator.js
└── utils/
    ├── AppError.js
    ├── catchAsync.js
    ├── sendResponse.js
    └── seeder.js
```

---

## Setup Instructions

### 1. Clone and install

```bash
git clone <repo-url>
cd finance-dashboard-backend
npm install
```

### 2. Configure environment

```bash
cp .env.example .env
# Edit .env — set MONGO_URI and JWT_SECRET at minimum
```

### 3. Seed the database

```bash
npm run seed
```

Creates:

- `admin@example.com` / `Admin@123`
- `analyst@example.com` / `Analyst@123`
- `viewer@example.com` / `Viewer@123`
- 20 sample financial records across multiple categories

### 4. Start the server

```bash
npm run dev    # development (nodemon)
npm start      # production
```

---

## API Endpoint Reference

| Method | Path                          | Auth | Roles                  | Description                        |
| ------ | ----------------------------- | ---- | ---------------------- | ---------------------------------- |
| POST   | /api/auth/register            | No   | —                      | Register a new user                |
| POST   | /api/auth/login               | No   | —                      | Login and receive JWT              |
| GET    | /api/users                    | Yes  | admin                  | List all users (paginated)         |
| PATCH  | /api/users/:id                | Yes  | admin                  | Update user role or isActive       |
| POST   | /api/records                  | Yes  | admin                  | Create a financial record          |
| GET    | /api/records                  | Yes  | admin, analyst         | List records with filters + paging |
| GET    | /api/records/:id              | Yes  | admin, analyst, viewer | Get a single record                |
| PATCH  | /api/records/:id              | Yes  | admin                  | Update a record                    |
| DELETE | /api/records/:id              | Yes  | admin                  | Soft-delete a record               |
| GET    | /api/dashboard/summary        | Yes  | admin, analyst         | Income / expense / net balance     |
| GET    | /api/dashboard/by-category    | Yes  | admin, analyst         | Totals grouped by category         |
| GET    | /api/dashboard/monthly-trends | Yes  | admin, analyst         | Monthly income & expense trends    |
| GET    | /api/dashboard/recent         | Yes  | admin, analyst         | Last 5 transactions                |

### Query Parameters — GET /api/records

| Parameter | Type   | Description                           |
| --------- | ------ | ------------------------------------- |
| type      | string | Filter by `income` or `expense`       |
| category  | string | Filter by category (case-insensitive) |
| startDate | string | ISO date — records on or after        |
| endDate   | string | ISO date — records on or before       |
| search    | string | Search in category and notes fields   |
| page      | number | Page number (default: 1)              |
| limit     | number | Records per page (default: 10)        |

---

## Role-Permission Matrix

| Endpoint                          | viewer | analyst | admin |
| --------------------------------- | ------ | ------- | ----- |
| POST /api/auth/register           | ✓      | ✓       | ✓     |
| POST /api/auth/login              | ✓      | ✓       | ✓     |
| GET /api/users                    | ✗      | ✗       | ✓     |
| PATCH /api/users/:id              | ✗      | ✗       | ✓     |
| POST /api/records                 | ✗      | ✗       | ✓     |
| GET /api/records                  | ✗      | ✓       | ✓     |
| GET /api/records/:id              | ✓      | ✓       | ✓     |
| PATCH /api/records/:id            | ✗      | ✗       | ✓     |
| DELETE /api/records/:id           | ✗      | ✗       | ✓     |
| GET /api/dashboard/summary        | ✗      | ✓       | ✓     |
| GET /api/dashboard/by-category    | ✗      | ✓       | ✓     |
| GET /api/dashboard/monthly-trends | ✗      | ✓       | ✓     |
| GET /api/dashboard/recent         | ✗      | ✓       | ✓     |

---

## Request / Response Examples

### Register

```http
POST /api/auth/register
Content-Type: application/json

{
  "name": "Jane Doe",
  "email": "jane@example.com",
  "password": "Secret@123",
  "role": "analyst"
}
```

```json
{
  "success": true,
  "data": {
    "user": {
      "_id": "...",
      "name": "Jane Doe",
      "email": "jane@example.com",
      "role": "analyst",
      "isActive": true
    },
    "token": "eyJhbGci..."
  }
}
```

### Login

```http
POST /api/auth/login
Content-Type: application/json

{ "email": "admin@example.com", "password": "Admin@123" }
```

```json
{
  "success": true,
  "data": {
    "user": { "_id": "...", "name": "Admin User", "role": "admin" },
    "token": "eyJhbGci..."
  }
}
```

### Create Record

```http
POST /api/records
Authorization: Bearer <admin-token>
Content-Type: application/json

{ "amount": 2500, "type": "income", "category": "Salary", "notes": "Monthly salary" }
```

```json
{
  "success": true,
  "data": {
    "_id": "...",
    "amount": 2500,
    "type": "income",
    "category": "Salary",
    "date": "2026-04-03T00:00:00.000Z",
    "notes": "Monthly salary",
    "createdBy": "...",
    "isDeleted": false
  }
}
```

### List Records with Filters

```http
GET /api/records?type=expense&category=Rent&page=1&limit=5
Authorization: Bearer <analyst-token>
```

```json
{
  "success": true,
  "data": [...],
  "totalCount": 2,
  "totalPages": 1,
  "currentPage": 1,
  "limit": 5
}
```

### Dashboard Summary

```http
GET /api/dashboard/summary
Authorization: Bearer <analyst-token>
```

```json
{
  "success": true,
  "data": { "totalIncome": 15000, "totalExpenses": 8500, "netBalance": 6500 }
}
```

### Error Response

```json
{
  "success": false,
  "message": "You do not have permission to perform this action."
}
```

---

## Assumptions

1. Role assignment on registration is open — any role can be self-assigned. Restrict in production by defaulting to `viewer`.
2. Soft-deleted records are permanently excluded from all queries. No restore endpoint is provided.
3. The `date` field defaults to creation time. Clients may supply a custom ISO date.
4. Pagination defaults: page=1, limit=10. No hard cap on `limit`.
5. The seeder clears all existing users and records. Do not run against production.
6. CORS origin is configurable via `CORS_ORIGIN` env var. Defaults to `*` — restrict in production.
7. JWT tokens are stateless with no revocation. Use short expiry or implement a blacklist if needed.
8. `amount` is stored as a plain Number. For financial precision, consider storing as integer cents.
