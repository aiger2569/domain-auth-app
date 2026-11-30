# Domain Auth App

A cross-platform React Native + Web application with Google OAuth login restricted to a specific email domain. Built with Expo (SDK 58) and Firebase, deployed on Netlify.

## Live Demo

🔗 **[https://domain-auth-app.netlify.app](https://domain-auth-app.netlify.app)**

> Only accounts with an `@hbplus.fit` Google email can sign in. Attempting login with any other domain shows: *"Access restricted. Please login using your official domain email."*

---

## Features

- **Google Sign-In** — OAuth popup (web) / native Google Sign-In (mobile)
- **Domain restriction** — enforced at both client and Firestore server level
- **Protected routes** — `/dashboard` redirects to login if unauthenticated; login redirects to dashboard if already signed in
- **Role-based display** — Admin or User role shown on the dashboard (stored in Firestore)
- **User profile storage** — profile created/updated in Firestore on every login
- **Logout** — clears auth state and redirects to login
- **Loading states & error handling** — spinner during auth, inline error banner on failure
- **Privacy notice page** — accessible without login

---

## Authentication Flow

User clicks "Login with Google"
│
▼
Google OAuth popup (web) / native sign-in (mobile)
│
▼
Firebase Auth receives credential
│
▼
Client checks email domain
├─ Not @hbplus.fit → sign out + show error
└─ @hbplus.fit ✓
│
▼
Firestore rule validates email via server-side regex
├─ Mismatch → write rejected (security backstop)
└─ Match ✓
│
▼
User profile loaded or created in /users/{uid}
│
▼
Redirect to Dashboard


### Domain Restriction — Two Layers

| Layer | Where | How |
|-------|-------|-----|
| **Client** | `src/features/auth/domain.ts` | `isAllowedEmail()` checks email ends with `@hbplus.fit` |
| **Server** | `firestore.rules` | Regex `^[^@]+@hbplus[.]fit$` on every write — rejects even if client is bypassed |

---

## Project Structure

src/
app/
_layout.tsx # Root layout — Stack.Protected guards for auth/unauth routes
index.tsx # Login page
dashboard.tsx # Protected dashboard (role, name, photo, logout)
privacy.tsx # Privacy notice (public)
components/
Button.tsx
Card.tsx
ErrorBanner.tsx
Loader.tsx
features/
auth/
AuthProvider.tsx # Auth context + session state
domain.ts # isAllowedEmail()
errors.ts # Error message constants
firebaseAuth.ts # Mobile Firebase auth
firebaseAuth.web.ts # Web Firebase auth (signInWithPopup)
googleSignIn.ts # Mobile Google Sign-In
googleSignIn.web.ts # Web Google Sign-In
users/
userRepo.ts # loadOrCreateProfile — Firestore read/write
lib/
firebase.ts # Firebase app init
theme/
index.ts # Shared colours, spacing, typography
firestore.rules # Security rules (domain regex)
netlify.toml # Build config + SPA redirect rule


---

## Getting Started

### Prerequisites

- Node.js 18+
- A Firebase project with **Authentication** (Google provider) and **Firestore** enabled
- A Google OAuth Web Client ID (from Google Cloud Console)

### Setup

1. **Clone the repo**
   ```bash
   git clone https://github.com/aiger2569/domain-auth-app.git
   cd domain-auth-app
   npm install
   ```

2. **Configure environment variables**
   ```bash
   cp .env.example .env
   ```
   Fill in `.env` with your Firebase and Google OAuth values (see `.env.example`).

3. **Add authorized domains in Firebase**
   Firebase Console → Authentication → Settings → Authorized domains.
   Add: `localhost`, your Codespace host, and your Netlify domain.

4. **Publish Firestore rules**
   Firebase Console → Firestore → Rules → paste `firestore.rules` → Publish.

5. **Run on web**
   ```bash
   npx expo start --web
   ```

6. **Run on Android**
   - Register your Android app in Firebase Console (package: `com.aiger2569.domainauth`)
   - Download `google-services.json` → place at project root
   - Build with EAS: `npx eas-cli@latest build -p android --profile preview`

---

## Deployment — Netlify

Auto-deploys from the `main` branch.

| Setting | Value |
|---------|-------|
| Build command | `npx expo export -p web --clear` |
| Publish directory | `dist` |
| Node version | 24 |

The `netlify.toml` includes a catch-all redirect so refreshing `/dashboard` works as a SPA.

---

## Security

- **Protected routes** — `Stack.Protected` with `redirectTo` prevents direct URL access to `/dashboard` without authentication
- **State management** — Auth state in `AuthProvider` context; never stored in localStorage
- **Token handling** — Firebase Auth SDK manages tokens internally
- **Server-side enforcement** — Firestore rules reject writes from non-`@hbplus.fit` accounts
- **Secrets** — `.env` is gitignored; only `EXPO_PUBLIC_*` variables used

---

## Built With

| Technology | Role |
|------------|------|
| Expo SDK 58 | Cross-platform framework |
| React Native 0.88 | Mobile runtime |
| React Native for Web | Web rendering |
| Expo Router | File-based routing + protected routes |
| Firebase Auth | Google OAuth + session management |
| Cloud Firestore | User profile storage + security rules |
| @react-native-google-signin/google-signin | Native Google Sign-In (Android/iOS) |
| TypeScript | Type safety |
| Netlify | Web hosting + CI/CD |

---