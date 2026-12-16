# Timesheet Workflow Test Plan

## Application Overview

Time > Timesheets opens a Select Employee screen with a View action and a Timesheets Pending Action list; the observed pending list is empty. No tests cover timesheets. Tests require a dedicated employee, configured project/activity, and an isolated period with no pre-existing timesheet.

## Test Scenarios

### 1. Timesheets

**Seed:** `tests/seed.spec.ts`

#### 1.1. Create a timesheet for an employee

**File:** `tests/time/timesheet-creation.spec.ts`

**Steps:**
  1. Select a dedicated test employee and open the relevant timesheet period.
    - expect: The timesheet grid shows the selected employee, period, and available project/activity fields.
  2. Enter valid hours against a configured project/activity and save.
    - expect: The entered hours persist in the correct day and total.

#### 1.2. Submit and review a timesheet

**File:** `tests/time/timesheet-submit.spec.ts`

**Steps:**
  1. Submit a complete timesheet for approval.
    - expect: The timesheet status changes to a submitted/pending state and appears in pending actions.
  2. Approve or reject the submitted timesheet from the reviewer flow.
    - expect: The final status is reflected in the employee and reviewer views.

#### 1.3. Reject invalid timesheet entries

**File:** `tests/time/timesheet-validation.spec.ts`

**Steps:**
  1. Attempt to submit an empty timesheet and an invalid hours value.
    - expect: Validation prevents submission and identifies the invalid or missing entry.
