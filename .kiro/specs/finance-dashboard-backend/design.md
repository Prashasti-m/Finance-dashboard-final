# Design: Finance Dashboard Backend

## Architecture

```
HTTP Client
    │
Express App (app.js)
  helmet · cors · morgan · rate-limit · json
    │
Routes  →  [Validator] → [authenticate] → [authorizeRoles] → Controller → Service → Model → MongoDB
    │
Global Error Handler (middleware/errorHandler.js)
```

## Folder Structure

```
finance-dashboard-backend/
├── app.js
├── server.js
├── .env.example
├── package.json
├── config/         db.js, constants.js
├── models/         user.model.js, record.model.js
├── services/       auth.service.js, user.service.js, record.service.js, dashboard.service.js
├── controllers/    auth.controller.js, user.controller.js, record.controller.js, dashboard.controller.js
├── routes/         auth.routes.js, user.routes.js, record.routes.js, dashboard.routes.js
├── middleware/     authenticate.js, authorizeRoles.js, errorHandler.js
├── validators/     validate.js, auth.validator.js, user.validator.js, record.validator.js
└── utils/          AppError.js, catchAsync.js, sendResponse.js, seeder.js
```

## Data Models

### User

- name: String, required
- email: String, unique, required
- password: String, select: false
- role: enum [viewer, analyst, admin], default: viewer
- isActive: Boolean, default: true
- timestamps

### FinancialRecord

- amount: Number, required
- type: enum [income, expense], required
- category: String, required
- date: Date, default: Date.now
- notes: String, optional
- createdBy: ObjectId ref User
- isDeleted: Boolean, default: false
- timestamps
