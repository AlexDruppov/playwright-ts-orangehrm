# Authentication and Session Test Plan

## Application Overview

OrangeHRM login and session flows. Existing tests use an authenticated dashboard fixture and cover a newly created disabled account, but do not directly cover invalid credentials, required-field errors, or logout/session protection. Use Page Object fixtures from fixtures/fixture.ts and the shared test automation patterns.

## Test Scenarios

### 1. Authentication and Session

**Seed:** `tests/seed.spec.ts`

#### 1.1. Reject invalid credentials

**File:** `tests/authentication/invalid-credentials.spec.ts`

**Steps:**
  1. From the authenticated seed state, open the user menu and log out.
    - expect: The login page is displayed.
  2. Enter a valid username with an incorrect password and submit the login form.
    - expect: An authentication error is shown and the user remains unauthenticated.

#### 1.2. Require username and password

**File:** `tests/authentication/required-fields.spec.ts`

**Steps:**
  1. Log out from the seeded dashboard.
    - expect: The login page is displayed.
  2. Submit the login form with both fields empty, then test each field empty individually.
    - expect: Required-field validation appears for each missing credential.

#### 1.3. End the session on logout

**File:** `tests/authentication/logout.spec.ts`

**Steps:**
  1. Open the profile menu and choose Logout.
    - expect: The browser is redirected to the login page.
  2. Navigate to a protected dashboard URL without signing in.
    - expect: The application redirects back to the login page.
