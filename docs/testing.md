# Testing

The boilerplate includes Vitest for focused unit tests and Playwright for browser smoke tests.

## Commands

```bash
npm run test
npm run test:watch
npm run test:e2e
npm run test:all
```

## Unit Tests

Unit tests live in `tests/unit`. Use them for pure helpers, templates, and small server utilities that do not need a browser.

Current coverage:

- Welcome email rendering and HTML escaping.

## E2E Tests

E2E tests live in `tests/e2e`. Playwright starts the Next.js dev server on port `3100` by default. Override with `PLAYWRIGHT_PORT` when needed.

Current coverage:

- Landing page smoke test.
- Sign in page render test.
- Sign up page render test.

Install Playwright browsers once if your machine does not already have them:

```bash
npx playwright install chromium
```

For authenticated browser flows, use a dedicated test Supabase project or local Supabase CLI environment. Avoid using production Supabase or Stripe credentials in tests.

## Current Notes

Playwright may require browser binaries to be installed locally:

```bash
npx playwright install chromium
```

If a sandbox blocks browser process startup, run E2E tests in a normal local terminal or CI environment.
