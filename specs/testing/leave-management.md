# Leave Management Test Plan

## Application Overview

Leave List exposes date range, status, leave type, employee, sub-unit, and past-employee filters; Apply Leave currently displays 'No Leave Types with Leave Balance'; Assign Leave requires employee, leave type, and date range. No leave tests exist. Successful request scenarios require a pre-provisioned leave type and balance in an isolated test environment.

## Test Scenarios

### 1. Leave Management

**Seed:** `tests/seed.spec.ts`

#### 1.1. Show the no-balance apply state

**File:** `tests/leave/apply-leave-empty-state.spec.ts`

**Steps:**
  1. Open Leave > Apply in a user with no eligible leave balance.
    - expect: The page clearly reports that no leave types have a leave balance and does not offer a submit action.

#### 1.2. Assign leave with valid balance

**File:** `tests/leave/assign-leave.spec.ts`

**Steps:**
  1. Select a disposable employee and leave type with available balance, then set a valid date range and comments.
    - expect: The balance and requested days are shown consistently before assignment.
  2. Assign the leave and inspect Leave List or My Leave.
    - expect: The new leave entry appears with the expected employee, dates, type, and initial status.

#### 1.3. Validate leave request fields and date ranges

**File:** `tests/leave/leave-validation.spec.ts`

**Steps:**
  1. Submit an assignment with required employee, leave type, and dates missing.
    - expect: Required validation appears and no leave request is created.
  2. Enter an end date earlier than the start date or a range exceeding available balance.
    - expect: The invalid range/balance is rejected and no request is saved.

#### 1.4. Filter leave records by date and status

**File:** `tests/leave/leave-list-filters.spec.ts`

**Steps:**
  1. Search seeded leave records by employee, leave type, status, and date range.
    - expect: Only matching leave rows are displayed.
  2. Reset filters and search for a range with no records.
    - expect: Filters reset correctly and the empty state is displayed when appropriate.
