# Admin System Users Test Plan

## Application Overview

Admin > User Management > System Users has filters for username, role, employee, and status, a results table with edit/delete actions, and an Add User form requiring role, employee, status, username, and matching passwords. No Admin tests currently exist. Use isolated test users and Page Object fixtures.

## Test Scenarios

### 1. Admin System Users

**Seed:** `tests/seed.spec.ts`

#### 1.1. Filter and reset system user results

**File:** `tests/admin/system-user-search.spec.ts`

**Steps:**
  1. Search system users by username and then by role, employee name, and status.
    - expect: Each search shows only matching users.
  2. Reset the search form.
    - expect: All filters are cleared and the default results are restored.
  3. Search for a nonexistent username.
    - expect: The table displays the no-records state.

#### 1.2. Validate required and matching account fields

**File:** `tests/admin/system-user-validation.spec.ts`

**Steps:**
  1. Open Add User and submit with required fields empty.
    - expect: Required errors are shown for role, employee, status, username, password, and confirmation.
  2. Enter mismatched passwords and submit.
    - expect: Password mismatch is reported and the user is not created.

#### 1.3. Create, edit, and deactivate a system user

**File:** `tests/admin/system-user-lifecycle.spec.ts`

**Steps:**
  1. Create a user linked to a test employee with a selected role and enabled status.
    - expect: The new username appears in System Users with the expected role, employee, and status.
  2. Edit the test user and change its status or role.
    - expect: The updated values appear in the results table.
  3. Delete the test user and cancel once, then confirm deletion in a separate run.
    - expect: Cancel preserves the user; confirmed deletion removes only the test user.
