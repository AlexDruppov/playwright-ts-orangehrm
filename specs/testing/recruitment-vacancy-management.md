# Recruitment Vacancy Management Test Plan

## Application Overview

Existing tests create active and closed vacancies and delete a vacancy. The UI also supports vacancy filters and row actions; required-field validation, editing, filter reset/no-match behavior, and activation/deactivation after creation are not covered. Use unique vacancy names and delete only test-created records.

## Test Scenarios

### 1. Vacancy Management

**Seed:** `tests/seed.spec.ts`

#### 1.1. Require vacancy name, job title, and hiring manager

**File:** `tests/recruitment/vacancy-validation.spec.ts`

**Steps:**
  1. Open Add Vacancy and save with required fields missing, then fill only a subset of required fields.
    - expect: Required validation identifies missing fields and no vacancy is created.

#### 1.2. Filter and reset vacancy search

**File:** `tests/recruitment/vacancy-search.spec.ts`

**Steps:**
  1. Search by job title, vacancy name, hiring manager, and status.
    - expect: The results match the selected criteria.
  2. Reset filters and search for a unique nonexistent vacancy.
    - expect: The default list returns after reset and unmatched criteria show an empty state.

#### 1.3. Update vacancy details and status

**File:** `tests/recruitment/vacancy-edit.spec.ts`

**Steps:**
  1. Edit a test-created vacancy and change its description or hiring manager.
    - expect: The edited values appear in the vacancy list and edit form.
  2. Toggle the vacancy from active to closed and back.
    - expect: The displayed status and selectable vacancy label reflect each saved state.
