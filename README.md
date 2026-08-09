# Instaviv E2E Tests (Playwright + TypeScript)

Covers 3 pages: **Login**, **Dashboard/Home**, and a placeholder for your **3rd page**
(add it to `pages/` + `tests/` the same way once you tell me which page it is).

## 1. Setup

```bash
npm install
npm run install:browsers   # downloads the Chromium binary Playwright needs
cp .env.example .env       # already done for you; edit if creds change
```

`.env` holds your test credentials — it's git-ignored, never commit it:
```
BASE_URL=https://web.instaviv.in
TEST_EMAIL=ai3@dataviv.in
TEST_PASSWORD=Dataviv@123
```

## 2. IMPORTANT — confirm the real selectors first

I wrote `pages/LoginPage.ts` and `pages/DashboardPage.ts` using resilient, best-guess
locators (`getByLabel`, `getByPlaceholder`, `getByRole`) since I can't render your
app's JS from my side. Before trusting the suite, record the real selectors:

```bash
npm run codegen
```

This opens a browser + Playwright's Inspector. Click through login → dashboard →
logout, and it will print the exact locators it sees. Copy anything that differs
from what's currently in `pages/LoginPage.ts` / `pages/DashboardPage.ts`.

Things you'll likely need to adjust:
- The post-login redirect URL (`/dashboard`, `/home`, etc.) — used in
  `DashboardPage.expectLoaded()` and `auth.setup.ts`.
- The exact error-message text/selector shown on a failed login.
- Whether empty-field validation is native HTML5, a custom toast, or inline text.

## 3. Run the tests

```bash
npm test              # headless, runs auth.setup.ts then all specs
npm run test:headed   # watch it run in a real browser window
npm run test:ui       # Playwright's interactive UI mode (great for debugging)
npm run report        # open the HTML report after a run
```

## 4. Project structure

```
pages/                 Page Object Model — one class per page
  LoginPage.ts
  DashboardPage.ts
tests/
  auth.setup.ts        Logs in once, saves session to playwright/.auth/user.json
  login.spec.ts        Positive + negative login flows
  dashboard.spec.ts     Reuses saved session, tests dashboard + logout
playwright.config.ts   baseURL, projects, reporters, retries
.env                   Credentials (git-ignored)
```

## 5. Adding your 3rd page

1. Create `pages/YourPage.ts` following the same pattern as `DashboardPage.ts`.
2. Create `tests/yourpage.spec.ts`, reusing the saved session:
   ```ts
   test.use({ storageState: 'playwright/.auth/user.json' });
   ```
3. Run `npm run codegen` again but navigate to that specific page to grab its
   real selectors.

## 6. CI note

`playwright.config.ts` already reads `CI` env var for retries. To run in GitHub
Actions, add a workflow step running `npm ci && npx playwright install --with-deps
&& npm test`.
