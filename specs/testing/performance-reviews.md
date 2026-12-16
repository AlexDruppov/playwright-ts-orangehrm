# Performance Reviews Test Plan

## Application Overview

Performance > Manage Reviews exposes employee, job title, sub-unit, inclusion, review status, and date filters; the current review list shows no records. Menus also expose review configuration and employee trackers. No Performance tests exist. Use isolated employees and review periods.

## Test Scenarios

### 1. Performance Reviews and Trackers

**Seed:** `tests/seed.spec.ts`

#### 1.1. Filter performance reviews

**File:** `tests/performance/review-search.spec.ts`

**Steps:**
  1. Search reviews by employee, job title, sub-unit, review status, and date range.
    - expect: Only matching reviews appear; unmatched filters show the empty state.
  2. Reset filters.
    - expect: The default review list and filter values are restored.

#### 1.2. Create and complete a performance review

**File:** `tests/performance/review-lifecycle.spec.ts`

**Steps:**
  1. Create a review for a disposable test employee with valid period and due date.
    - expect: The review appears with the expected employee, period, and initial status.
  2. Open the review, enter ratings/comments, and submit or complete it.
    - expect: The updated review status and saved evaluation details are visible.

#### 1.3. Create and view an employee tracker

**File:** `tests/performance/employee-trackers.spec.ts`

**Steps:**
  1. Create a tracker for a dedicated employee and add a measurable log entry.
    - expect: The tracker and log entry appear in the employee tracker view.
  2. Search the tracker by employee and verify an empty result for a different employee.
    - expect: The tracker list is filtered to the selected employee.
