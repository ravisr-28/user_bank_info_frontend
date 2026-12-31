# Payment Information Management System — Web Frontend

React + Vite + CSS Modules web application inspired by the TaskPlanet **Profile → Manage Payment** dark mobile-first UI, with a responsive **Admin Dashboard** for searching and filtering all users' payment methods.

## Tech Stack
- React 18 (JavaScript)
- Vite
- Plain CSS + CSS Modules (`*.module.css`, no Tailwind CSS, no Next.js)
- React Router v6
- Lucide React icons

## Project Structure

```
frontend/
├── public/_redirects                # Netlify SPA fallback rule
├── netlify.toml                     # Netlify build & SPA redirect config
├── src/
│   ├── config/api.js                # API base URL configuration
│   ├── context/AuthContext.jsx      # Auth state & JWT hydration
│   ├── services/                    # Fetch wrappers for auth, payments, admin
│   ├── utils/validators.js          # Client-side field format validation
│   ├── styles/                      # Global design tokens & base reset
│   ├── components/                  # Header, PaymentCard, Modals, States
│   └── pages/                       # Login, Register, ManagePayments, Admin
├── tests/validators.test.js         # Unit tests for client validation
├── .env.example
└── package.json
```

## Setup

1. Install dependencies:
   ```bash
   npm install
   ```

2. Create `.env` from `.env.example`:
   ```bash
   cp .env.example .env
   ```

3. Configure environment variables:

| Variable | Description | Example |
|---|---|---|
| `VITE_API_BASE_URL` | Backend API base URL (ending in `/api`) | `http://localhost:5000/api` |

4. Start development server:
   ```bash
   npm run dev
   ```

5. Run unit tests & production build:
   ```bash
   npm test
   npm run build
   ```

## Features
- **User Authentication**: Register (`user` role), Login, persistent JWT session, Logout.
- **Manage Payment (Mobile-first UI)**:
  - Card list showing payment type badge (`Bank`, `Paytm`, `UPI`, `PayPal`, `USDT`), masked/toggleable account numbers, and copyable IDs/addresses.
  - Type filter tabs with live counts.
  - Dynamic Add/Edit modal whose fields adapt per selected `paymentType` with client-side + server-side validation.
  - Confirmation modal before deleting a payment method.
  - Loading skeletons, empty states, and retryable error states.
- **Admin Dashboard (`/admin`, admin-only)**:
  - View all users' payment records across desktop table and mobile card layouts.
  - Quick global search plus individual filters for `username`, `paymentType`, `bankName`, `ifscCode`, `paytmNumber`, `upiId`, `paypalEmail`, and `usdtAddress`.
  - Pagination with configurable page size.

## API Usage
Communicates with the backend endpoints:
- `POST /api/auth/register`, `POST /api/auth/login`, `GET /api/auth/me`
- `GET /api/payments`, `POST /api/payments`, `PUT /api/payments/:id`, `DELETE /api/payments/:id`
- `GET /api/admin/payments`

## Deployment (Vercel / Netlify)

1. Push the `frontend/` folder as its own GitHub repository.
2. **Vercel**:
   - Framework Preset: `Vite` (`npm run build`, output `dist`)
   - Environment Variable: `VITE_API_BASE_URL=https://your-backend-url/api`
   - `vercel.json` rewrites all routes (`/(.*) -> /index.html`) so client routes (`/payments`, `/admin`, `/login`) work on refresh.
3. **Netlify**:
   - Build command: `npm run build`, Publish directory: `dist`
   - Environment Variable: `VITE_API_BASE_URL=https://your-backend-url/api`
   - Both `netlify.toml` and `public/_redirects` configure the SPA redirect (`/* -> /index.html 200`).
4. Ensure your live frontend origin is listed in the backend's `CORS_ORIGINS` env variable.
