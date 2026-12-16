# Employee Directory Test Plan

## Application Overview

The Directory page shows employee cards and filters by employee name, job title, and location; the explored instance displayed 187 records and an expandable employee card. No Directory tests exist. Cover filter behavior and safe card expansion without changing employee data.

## Test Scenarios

### 1. Employee Directory

**Seed:** `tests/seed.spec.ts`

#### 1.1. Search directory by employee and organization fields

**File:** `tests/directory/directory-search.spec.ts`

**Steps:**
  1. Filter by an employee name, job title, and location.
    - expect: Only matching employee cards are displayed and each card shows the correct employee identity.
  2. Reset filters and search for a nonexistent employee.
    - expect: The directory resets to the default list and shows an empty state for no match.

#### 1.2. Expand and collapse an employee card

**File:** `tests/directory/employee-card.spec.ts`

**Steps:**
  1. Expand an employee directory card.
    - expect: Additional employee information is displayed for the selected card.
  2. Collapse the card and expand a different employee.
    - expect: Only the selected employee's details are shown and the card state remains consistent.
