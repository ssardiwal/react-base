# React Base

A React authentication starter built with Vite, React Router, HeroUI, Tailwind CSS, and Axios.

## Features

- Login and sign-up pages
- Reusable form fields with validation and password visibility controls
- Loading states and success/error notifications
- Authentication state persisted in session storage or local storage
- Axios request and response interceptors
- Automatic bearer token attachment
- Online/offline status notifications
- Dashboard and basic logout flow
- Responsive light and dark styles

## Tech Stack

- React 19
- Vite 8
- React Router 7
- HeroUI 3
- Tailwind CSS 4
- Axios
- Gravity UI Icons
- ESLint 10

## Getting Started

### Prerequisites

- Node.js 20 or newer
- npm

### Installation

```bash
npm install
```

### Environment

Create an `.env` file in the project root:

```env
VITE_API_URL=https://your-api.example.com
VITE_DEFAULT_TIMEOUT_MS=10000
```

| Variable | Required | Description |
| --- | --- | --- |
| `VITE_API_URL` | Yes | Base URL passed to the Axios client |
| `VITE_DEFAULT_TIMEOUT_MS` | No | Request timeout in milliseconds; defaults to `10000` |

Values prefixed with `VITE_` are included in the browser bundle and must not contain secrets.

### Run Locally

```bash
npm run dev
```

Vite prints the local URL in the terminal, usually `http://localhost:5173`.

### Production Build

```bash
npm run build
npm run preview
```

## Scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the development server |
| `npm run build` | Create a production build |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Routes

| Route | Page |
| --- | --- |
| `/` | Redirects to `/login` |
| `/login` | Login form |
| `/signup` | Sign-up form |
| `/dashboard` | Dashboard |
| Any unknown route | Redirects to `/login` |

The dashboard route is currently not protected by a route guard even though `isAuthenticated()` is available.

## Project Structure

```text
src/
├── components/       Reusable UI components
├── config/           API endpoint configuration
├── features/auth/    Authentication validation schemas
├── hooks/            Form and browser status hooks
├── lib/              Shared validation and API client
├── pages/            Route-level login, sign-up, and dashboard pages
└── services/         Authentication and toast services
```

## Authentication

`src/services/auth.js` manages the current user record under the `userDetails` storage key.

- Session storage is used by default.
- Local storage is used when a remember-me option is enabled.
- The API response is saved after login or sign-up.
- Request authentication is read from `accessToken` and sent as a bearer token.
- `getUserDetails(keyName)` reads session storage first, then local storage.
- `isAuthenticated()` returns whether a user record is available.
- `logout(navigate)` clears session state and optionally navigates to `/login`.

Both login and sign-up call the configured API. The endpoint paths are:

```text
POST /auth/login
POST /auth/signup
GET  /auth/me
```

Endpoint values can be changed in `src/config/constants.js`.

## Validation

The shared validator in `src/lib/validation.js` supports required fields, email format, and minimum length rules.

Login validates:

- Email is required and has a valid format
- Password is required and has at least 8 characters

Sign-up additionally validates that password confirmation is provided and matches the password.

## Current Implementation Notes

- Login currently supplies demo credentials to the login endpoint in `src/services/auth.js`; it does not yet pass the email and password values entered by the user.
- Sign-up posts the entered email and password to `/auth/signup`.
- Remember-me UI is not currently rendered on the auth pages, so session storage is the active default.
- Dashboard calls `/auth/me` on mount to validate or refresh the signed-in session.
- The dashboard route is public until a protected-route wrapper is implemented.
- User data is stored in browser storage for this starter and may need to be replaced with a production-safe session strategy.

## Styling

Global Tailwind and HeroUI styles are loaded in `src/index.css`. The app includes a small fade-up animation for auth cards and disables that animation when reduced motion is requested.
