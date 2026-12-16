# PIM Employee Management Test Plan

## Application Overview

Existing PIM tests cover employee creation with and without credentials, selected required fields, and password rules. The Employee Information screen also exposes name/ID, employment status, current/former employee, supervisor, job title, and sub-unit filters, plus employee profile and row actions. New scenarios should target those uncovered flows and use isolated employees.

## Test Scenarios

### 1. PIM Employee Management

**Seed:** `tests/seed.spec.ts`

#### 1.1. Search and reset employee filters

**File:** `tests/pim/employee-search.spec.ts`

**Steps:**
  1. Search employees by employee ID and employee name.
    - expect: The results contain the matching employee and do not contain unrelated employees.
  2. Filter by employment status, supervisor, job title, and sub-unit.
    - expect: Each filter narrows the employee list as expected.
  3. Reset the filters and search for a nonexistent employee ID.
    - expect: The default list is restored after reset and the nonexistent ID produces an empty state.

#### 1.2. Edit employee job details

**File:** `tests/pim/employee-edit.spec.ts`

**Steps:**
  1. Open a dedicated test employee profile and update a job field such as job title or sub-unit.
    - expect: The saved profile displays the updated value.
  2. Return to Employee Information and search by the test employee ID.
    - expect: The employee row reflects the saved job details.

#### 1.3. Confirm employee deletion safely

**File:** `tests/pim/employee-delete.spec.ts`

**Steps:**
  1. Search for a disposable test employee and open its delete action.
    - expect: A confirmation dialog identifies the destructive action.
  2. Cancel deletion and verify the row remains, then confirm deletion in a separate test run.
    - expect: Cancel leaves the record intact; confirmation removes only the disposable employee.
