# React Base

A reusable starting point for React applications with authentication screens, protected routing, form validation, and a shared API client.

![Sign-in page](./public/login-screenshot.png)

## What's Included

- Login, sign-up, dashboard, and logout flow
- Protected dashboard route and session/local-storage auth state
- Axios client with bearer-token attachment and normalized API errors
- Reusable `useForm` hook, form fields, and auth validation
- Shared toast notifications and online/offline feedback
- React Router, HeroUI, Tailwind CSS, and Vite

## Get Started

Requires Node.js 20.19+, 22.13+, or 24+ and npm.

```bash
npm install
cp .env.example .env
```

Set these values in `.env`:

```env
VITE_APP_NAME="React Base"
VITE_API_URL=https://api.example.com
VITE_DEFAULT_TIMEOUT_MS=10000
```

Replace the example API URL with your backend's base URL (include any required prefix, such as `/api`). The request timeout defaults to 10 seconds. `VITE_APP_NAME` controls the in-app brand and document title.

Vite exposes `VITE_` variables in the browser. Use them only for public configuration; never put API secrets or private keys in `.env`.

```bash
npm run dev
npm run build
npm run lint
```

## Routes

| Path | Page |
| --- | --- |
| `/login` | Sign in |
| `/signup` | Create account |
| `/dashboard` | Protected dashboard |
| `/` or unknown path | Redirect to `/login` |

The authentication endpoints are configured in `src/config/constants.js`. The starter sends `POST /auth/login` and `POST /auth/signup` with `{ "email": "...", "password": "..." }`. Both endpoints are expected to return a JSON object containing an `accessToken`; optional `email`, `firstName`, and `lastName` fields are used by the dashboard and welcome message.

The API client sends the saved `accessToken` as a bearer token. If your backend uses different paths, request fields, or response shapes, update `src/config/constants.js` and `src/services/auth.js` to match it. Failed requests are normalized to `ApiError` and auth forms show the returned error message.

## Toast Service

Use the shared service instead of calling HeroUI toast APIs directly. `Toast.Provider` is mounted in `App.jsx`.

```jsx
import { toaster } from "./services/toaster";

toaster.success("Profile saved", {
  description: "Your changes are up to date.",
});

toaster.error("Unable to save", {
  description: "Please try again.",
  timeout: 5000,
});
```

The service also provides `warning`, `info`, and `default`. Options support `description`, `timeout` (milliseconds), an `icon` component, and an `action` with `label` and `onPress`. `toaster.close(id)` dismisses a toast by the ID returned from a notification call.

## Project Structure

```text
src/
├── components/       Auth layout, form field, protected route
├── config/           API endpoint constants
├── features/auth/    Login and sign-up validation
├── hooks/            useForm and online-status hooks
├── lib/              Axios client and validation helpers
├── pages/            Login, sign-up, dashboard
├── services/         Authentication and toast services
├── App.jsx           Routes and toast provider
└── main.jsx          React entry point
public/               Static assets and app screenshot
```

## Notes

- The app requires a backend that implements the documented auth contract; no demo credentials or mock API are included.
- “Remember me” stores auth data in `localStorage`; otherwise it uses `sessionStorage`. This is a simple starter strategy, not a substitute for a production security review. Consider secure, `HttpOnly`, `SameSite` cookies and your backend's session guidance for production.
- The dashboard displays profile fields returned by the auth API and stored in the browser. Extend it to fetch additional profile data if your app needs that.
