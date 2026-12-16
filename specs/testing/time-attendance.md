# Time and Attendance Test Plan

## Application Overview

Time > Attendance includes My Records, Punch In/Out, Employee Records, and Configuration. The observed Punch In page has a server-provided date/time, a note field, and an In action. No tests cover attendance. Punch actions mutate records, so use a dedicated test employee and avoid shared accounts or repeated non-idempotent punches.

## Test Scenarios

### 1. Time Attendance

**Seed:** `tests/seed.spec.ts`

#### 1.1. Record a complete punch-in and punch-out

**File:** `tests/time/punch-in-out.spec.ts`

**Steps:**
  1. Open Punch In/Out and record the displayed state before acting.
    - expect: The current date/time and available In or Out action are consistent with the employee's attendance state.
  2. Punch in with a unique note, then punch out after the UI changes state.
    - expect: The page transitions from In to Out and the resulting attendance record contains the expected timestamps and note.

#### 1.2. View personal attendance records

**File:** `tests/time/my-attendance-records.spec.ts`

**Steps:**
  1. Open Attendance > My Records and search a bounded date range containing the test punch.
    - expect: The punch record appears with the matching date and in/out times.
  2. Search a range with no records.
    - expect: An explicit empty state is shown.

#### 1.3. Filter employee attendance records

**File:** `tests/time/employee-attendance-search.spec.ts`

**Steps:**
  1. Open Employee Records and search by employee and date range.
    - expect: Only the selected employee's records for that range appear.
  2. Enter an invalid/reversed range and reset the search.
    - expect: Invalid dates are rejected and reset restores the default filter state.
