# Full Stack Login Authentication

A full stack authentication app with **JWT login** and **role-based access control**, built with React, Node.js, Express and PostgreSQL.

## Features

- User signup and login
- Passwords hashed with **bcrypt**
- **JWT** authentication with 1-hour token expiry
- Three roles: `admin`, `standard` and `guest` (new accounts start as `guest`)
- Role checks on both the API and the React routes
- Navigation links shown according to the user's role
- Logged-in users are redirected away from the login page
- Show/hide password toggle
- Parameterized SQL queries

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | React 19, React Router 7, Vite, jwt-decode |
| Backend | Node.js, Express 5 |
| Database | PostgreSQL (`pg`) |
| Security | bcrypt, jsonwebtoken, CORS, dotenv |

## Role Permissions

| Page | Admin | Standard | Guest |
|---|---|---|---|
| Dashboard | Yes | Yes | Yes |
| About Guest Users | Yes | Yes | No |
| About Standard Users | Yes | No | No |

## API Endpoints

| Method | Endpoint | Access |
|---|---|---|
| POST | `/api/auth/signup` | Public |
| POST | `/api/auth/login` | Public |
| GET | `/api/pages/dashboard` | Admin, standard, guest |
| GET | `/api/pages/guest-info` | Admin, standard |
| GET | `/api/pages/standard-info` | Admin |

Protected endpoints need the header `Authorization: Bearer <token>`.

## Project Structure

```
├── backend/src/
│   ├── controllers/    # Signup and login logic
│   ├── db/             # PostgreSQL connection pool
│   ├── middleware/     # Token and role checks
│   ├── routes/         # Auth and page routes
│   └── server.js
└── frontend/src/
    ├── components/     # Pages and route guards
    ├── config/         # Role rules for pages
    ├── context/        # Auth state
    └── services/       # API calls
```

## Getting Started

### Prerequisites

- Node.js 20.19+ or 22.12+
- PostgreSQL

### 1. Clone

```bash
git clone https://github.com/arunkrishnan29/fullstack-login-authentication.git
cd fullstack-login-authentication
```

### 2. Database

Create a database, then run:

```sql
CREATE TABLE users (
    id SERIAL PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash TEXT NOT NULL,
    role VARCHAR(20) NOT NULL DEFAULT 'guest'
        CHECK (role IN ('admin', 'standard', 'guest'))
);
```

### 3. Backend

Create `backend/.env`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=your_database
DB_USER=your_user
DB_PASSWORD=your_password
JWT_SECRET=a_long_random_string
```

```bash
cd backend
npm install
npm run dev        # http://localhost:5000
```

### 4. Frontend

In a second terminal:

```bash
cd frontend
npm install
npm run dev        # http://localhost:5173
```

### Changing a user's role

```sql
UPDATE users SET role = 'admin' WHERE email = 'you@example.com';
```

Log out and log in again to get a token with the new role.

## Known Limitations

- The token is stored in `localStorage`, which is exposed to XSS attacks.
- No refresh tokens, rate limiting or password strength rules.
- Signup and login errors are only logged to the browser console.
- API and frontend URLs are hard-coded for local development.

## Author

**Arunkrishnan M**
