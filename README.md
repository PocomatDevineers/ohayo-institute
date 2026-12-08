# Ohayo Educational Institute - Full Stack Application

## Overview

A complete MERN (MongoDB, Express, React, Node.js) stack application for Ohayo Educational Institute, a Japanese language school. This application manages courses, services, galleries, blogs, testimonials, and contact inquiries with a professional admin panel.

## Architecture

### Backend (Node/Express/Mongoose)

- **Framework**: Express.js with MongoDB Atlas
- **API**: RESTful endpoints under `/api` prefix
- **Authentication**: HTTP-only cookie-based access/refresh token architecture
  - Access token: 15 minutes expiry, stored in `access_token` cookie
  - Refresh token: 7 days expiry, stored in `refresh_token` cookie
  - Tokens are set via `Set-Cookie` header, never exposed in JSON response bodies
  - Auto token refresh via Axios response interceptors on 401 status
- **CORS**: Configured with `credentials: true` for cookie-based auth
- **Security**: Password bcrypt hashing, JWT with configurable secret, environment-aware cookie settings

### Frontend (React 18 + Vite)

- **Port**: 5173
- **State Management**: TanStack React Query (server state) + React useState/useEffect (UI state)
- **API Client**: Centralized Axios client with request/response interceptors
- **Authentication**: Auto-sends HTTP-only cookies via `withCredentials: true`
- **Token Flow**: 
  - Login → sets httpOnly cookies → Axios sends cookies automatically
  - API calls → cookies sent via `withCredentials` → 401 triggers interceptor refresh
  - Logout → clears both cookies on server
- **UI Components**: Material-UI (MUI) v6 design system

### Admin Panel (React 18 + Vite)

- **Port**: 5174
- **Proxy**: Forwards `/api` and `/uploads` to backend at port 5000
- **Same architecture** as frontend with React Query integration
- **Independent auth**: Separate admin login with HTTP-only cookies

## Key Features

### Authentication

| Feature | Implementation |
|---------|---------------|
| Access Token | HTTP-only cookie, 15min expiry |
| Refresh Token | HTTP-only cookie, 7d expiry |
| Token Flow | Auto-refresh on 401 via Axios interceptor |
| Login | POST `/api/auth/login` → sets cookies |
| Logout | POST `/api/auth/logout` → clears cookies |
| Protected Routes | `protect` middleware checks cookies first, falls back to bearer token |

### Data Management

| Feature | Implementation |
|---------|---------------|
| Pagination | MongoDB skip/limit with proper indexes |
| Caching | React Query with staleTime/refetchOnWindowFocus |
| Invalidation | Automatic after mutations |
| File Uploads | Multer + FormData with cookies |

### CRUD Operations

| Resource | API Endpoints |
|----------|---------------|
| Courses | GET `/api/courses`, GET `/api/courses/:level` |
| Services | GET `/api/services`, GET `/api/services/:slug` |
| Gallery | GET `/api/gallery`, POST/PUT/DELETE (protected) |
| Blogs | GET `/api/blogs`, POST/PUT/DELETE (protected) |
| Testimonials | GET `/api/testimonials`, POST/PUT/DELETE (protected) |
| Contact | POST `/api/contact`, GET/DELETE (protected) |

### Admin Panel Features

- Gallery Manager: Add/edit/delete gallery photos with modals
- Blog Manager: Create/manage blog posts with types (featured, side, card)
- Testimonial Manager: Manage student feedback with rating filtering
- User authentication and authorization

## API Documentation

### Swagger/OpenAPI

Generated Swagger documentation is available at `/api/docs` when the backend is running.

The Swagger specification includes:

- **OpenAPI 3.0.0** format
- **Comprehensive security schemes** for cookie-based auth
- **All endpoint definitions** with request/response schemas
- **Model definitions** for User, Course, Gallery, Blog, Service, Testimonial, Contact

### Accessing Docs

Once the backend is running:

```
http://localhost:5000/api/docs
```

Or via the OpenAPI JSON specification at:

```
http://localhost:5000/api/openapi.json
```

## Environment Configuration

### Backend (.env)

```env
# Required
MONGO_URI=your_mongodb_atlas_connection_string
JWT_SECRET=your_jwt_secret_key_min_32_chars

# Optional (with defaults)
PORT=5000
CLIENT_URL=http://localhost:5173
ADMIN_URL=http://localhost:5174
NODE_ENV=development
```

### Frontend (.env - admin/.env)

```env
# API base URL (proxied in dev, set in production)
VITE_API_URL=http://127.0.0.1:5000
```

### Cookie Security

| Environment | secure | sameSite |
|-------------|--------|----------|
| development | false | lax |
| production | true | none |

## Available Scripts

### Backend

```bash
cd backend
npm start      # Start production server
npm run dev    # Start with nodemon (dev mode)
```

### Admin Panel

```bash
cd admin
npm run dev    # Start Vite dev server (port 5174)
npm run build  # Build for production
npm run preview # Preview production build
```

## Project Structure

```
ohayo-institute/
├── backend/           # Node/Express/Mongoose API
│   ├── config/        # Database connection
│   ├── controllers/   # Route controllers
│   ├── middleware/    # Auth, error handling
│   ├── models/       # Mongoose schemas
│   ├── routes/       # Express routes
│   └── dist/         # Compiled/distributed files
├── admin/            # React admin panel
│   ├── src/
│   │   ├── api/      # Axios client with interceptors
│   │   ├── context/  # Auth context
│   │   ├── pages/    # Manager pages
│   │   ├── components/ # Reusable UI components
│   │   └── main.jsx  # Entry point
│   ├── vite.config.js # Vite config with proxy
│   └── package.json
└── README.md         # This file
```

## Development

### Prerequisites

- Node.js 18+ 
- MongoDB Atlas account with cluster
- npm or yarn

### Setup

1. **Clone the repository**
2. **Backend**: 
   ```bash
   cd backend
   cp .env.local.example .env
   # Fill in MONGO_URI and JWT_SECRET
   npm install
   npm run dev
   ```
3. **Admin Panel**:
   ```bash
   cd admin
   cp .env.local.example .env
   # Set VITE_API_URL if not using default
   npm install
   npm run dev
   ```
4. **Access**:
   - Frontend: http://localhost:5173
   - Admin: http://localhost:5174
   - API: http://localhost:5000/api
   - Swagger Docs: http://localhost:5000/api/docs

## Security Considerations

### Cookie Security

- **HTTP-only cookies**: JavaScript cannot access, preventing XSS token theft
- **SameSite=lax** (dev) / **SameSite=none** (prod with secure): Prevents CSRF
- **Secure flag**: Only sent over HTTPS in production
- **7-day refresh token rotation**: Access tokens rotate on each refresh

### CSRF Protection

- With `withCredentials: true` and `sameSite: 'none'` in production,
  CSRF tokens are not required since the browser blocks cross-origin
  cookie sends by default unless explicitly allowed
- Development uses `sameSite: 'lax'` which provides basic CSRF protection

### Token Expiry

- Access token: 15 minutes (balances security & UX)
- Refresh token: 7 days (allows re-authentication without password)
- Automatic refresh: Interceptor refreshes before expiry or on 401

## License

MIT License - see the LICENSE file for details.