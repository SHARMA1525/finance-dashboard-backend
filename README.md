# Finance Dashboard Backend

A clean, beginner-friendly backend system built with **Node.js**, **Express.js**, and **SQLite**. Demonstrates good backend architecture, API design, role-based access control, and data processing.

---

## How to Run

```bash
# 1. Install dependencies
npm install

# 2. Start the server (production)
npm start

# 3. Start with auto-reload (development)
npm run dev
```

The server runs at `http://localhost:3000`.

---

## Project Structure

```
Finance/
├── server.js              # Entry point
├── db/
│   └── database.js        # SQLite setup & table creation
├── models/
│   ├── userModel.js       # User CRUD functions
│   ├── recordModel.js     # Record CRUD + filtering
│   └── summaryModel.js    # Aggregate summary queries
├── controllers/
│   ├── userController.js  # User route handlers
│   ├── recordController.js# Record route handlers
│   └── summaryController.js# Summary route handlers
├── routes/
│   ├── userRoutes.js      # /users endpoints
│   ├── recordRoutes.js    # /records endpoints
│   └── summaryRoutes.js   # /summary endpoints
├── middleware/
│   ├── checkRole.js       # Role-based access control
│   └── validate.js        # Input validation
└── package.json
```

---

## API Endpoints

### Users

| Method | Endpoint       | Role Required | Description       |
|--------|----------------|---------------|-------------------|
| GET    | /users         | Any           | List all users    |
| POST   | /users         | Admin         | Create a user     |
| PATCH  | /users/:id     | Admin         | Update a user     |
| DELETE | /users/:id     | Admin         | Delete a user     |

### Financial Records

| Method | Endpoint       | Role Required   | Description          |
|--------|----------------|-----------------|----------------------|
| GET    | /records       | Analyst, Admin  | List records (with filters) |
| POST   | /records       | Admin           | Create a record      |
| PUT    | /records/:id   | Admin           | Update a record      |
| DELETE | /records/:id   | Admin           | Delete a record      |

**Filtering:**
- `GET /records?type=expense`
- `GET /records?category=food`
- `GET /records?date=2026-03`

### Dashboard Summary

| Method | Endpoint          | Role Required   | Description              |
|--------|-------------------|-----------------|--------------------------|
| GET    | /summary          | Analyst, Admin  | Total income/expense/net |
| GET    | /summary/category | Analyst, Admin  | Category-wise totals     |
| GET    | /summary/monthly  | Analyst, Admin  | Monthly totals           |

---

## Role Permissions

| Action               | Viewer | Analyst | Admin |
|----------------------|--------|---------|-------|
| View users           | ✅     | ✅      | ✅    |
| View records         | ❌     | ✅      | ✅    |
| View summaries       | ❌     | ✅      | ✅    |
| Create/Update/Delete | ❌     | ❌      | ✅    |
| Manage users         | ❌     | ❌      | ✅    |

**How to set your role:** Pass the `x-user-role` header with each request.

```bash
curl http://localhost:3000/users -H "x-user-role: Admin"
```

---

## Example Requests

```bash
# Create a user
curl -X POST http://localhost:3000/users \
  -H "Content-Type: application/json" \
  -H "x-user-role: Admin" \
  -d '{"name": "Alice", "email": "alice@example.com", "role": "Analyst"}'

# Create a financial record
curl -X POST http://localhost:3000/records \
  -H "Content-Type: application/json" \
  -H "x-user-role: Admin" \
  -d '{"amount": 5000, "type": "income", "category": "salary", "date": "2026-03-15", "notes": "March salary"}'

# Get summary
curl http://localhost:3000/summary -H "x-user-role: Analyst"
```

---

## Assumptions

1. **Auth is header-based** — The role is passed via the `x-user-role` header. In a production app, this would use JWT or session-based auth.
2. **SQLite is file-based** — The database file (`finance.db`) is created automatically in the `db/` folder on first run.
3. **No pagination** — For simplicity, list endpoints return all matching records.
4. **Dates are strings** — Dates are stored as `YYYY-MM-DD` strings for simplicity and easy filtering.
5. **No authentication** — Only authorization (role checking) is implemented. A real app would add login/signup.

---

## Tech Stack

- **Runtime:** Node.js
- **Framework:** Express.js
- **Database:** SQLite (via better-sqlite3)
- **ID Generation:** uuid
