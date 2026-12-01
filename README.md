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

Requires Node.js 20+ and npm.

```bash
npm install
```

Create `.env` in the project root:

```env
VITE_API_URL=https://your-api.example.com
VITE_DEFAULT_TIMEOUT_MS=10000
```

`VITE_API_URL` is required. The timeout defaults to 10 seconds. Vite exposes `VITE_` variables in the browser, so do not put secrets in them.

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

Auth endpoints are configured in `src/config/constants.js`: `POST /auth/login`, `POST /auth/signup`, and `GET /auth/me`. The API client reads `accessToken` from the saved user record and sends it as a bearer token. Request failures are converted to `ApiError`; 400 and 401 responses also show a toast.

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

- Login currently uses demo credentials in `src/services/auth.js`; the entered email and password are not sent. Replace this behavior when connecting your own API.
- Sign-up sends the entered email as the API username.
- Auth data is stored in browser storage for this starter. Choose a production-appropriate session strategy before deploying.
