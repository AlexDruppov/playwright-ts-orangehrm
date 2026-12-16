# Maintenance Access Test Plan

## Application Overview

Maintenance opens a critical Administrator Access prompt requiring the current password before the purge-employee area. No Maintenance tests exist. This is destructive functionality: test only with disposable records in an isolated database, and cover cancellation/invalid credentials without executing broad purges against shared data.

## Test Scenarios

### 1. Maintenance Access Guard

**Seed:** `tests/seed.spec.ts`

#### 1.1. Require reauthentication for maintenance access

**File:** `tests/maintenance/access-guard.spec.ts`

**Steps:**
  1. Open Maintenance from the side navigation.
    - expect: The Administrator Access dialog explains that credentials are required for a critical function.
  2. Cancel the prompt and reopen Maintenance with an incorrect password.
    - expect: Cancel returns without accessing the purge screen; invalid credentials are rejected.

#### 1.2. Protect records behind purge confirmation

**File:** `tests/maintenance/purge-confirmation.spec.ts`

**Steps:**
  1. In an isolated test database, create a disposable employee and open the purge flow with valid administrator credentials.
    - expect: The purge form requires explicit selection and confirmation for the disposable record.
  2. Cancel the confirmation, then verify the employee still exists.
    - expect: No data is removed when the confirmation is canceled.
  3. Only in an isolated disposable environment, confirm purging the dedicated test record.
    - expect: The targeted test record is removed and unrelated records remain unchanged.
