# Recruitment Candidate Management Test Plan

## Application Overview

Existing tests cover creating a candidate, Reject/Shortlist actions, scheduling an interview, and the Shortlist-to-Hire workflow. Candidate form validation, list filters, editing, attachments, and deletion are not covered. Preserve the existing lifecycle tests and use unique candidate data for new scenarios.

## Test Scenarios

### 1. Candidate Management

**Seed:** `tests/seed.spec.ts`

#### 1.1. Validate required candidate fields

**File:** `tests/recruitment/candidate-validation.spec.ts`

**Steps:**
  1. Open Recruitment > Candidates > Add and submit without the required candidate details.
    - expect: Required field messages are displayed and the candidate is not created.
  2. Enter a malformed email/contact value and submit.
    - expect: Invalid values are rejected with field-level validation.

#### 1.2. Filter candidates by available criteria

**File:** `tests/recruitment/candidate-search.spec.ts`

**Steps:**
  1. Search candidates using a unique keyword, candidate name, status, and application date range.
    - expect: Only candidates matching all submitted filters are displayed.
  2. Reset filters and search for a nonexistent candidate.
    - expect: Filters reset and the no-records state is shown for an unmatched search.

#### 1.3. Edit candidate details and attachment

**File:** `tests/recruitment/candidate-edit.spec.ts`

**Steps:**
  1. Open a dedicated candidate record and update a reversible field such as email or notes.
    - expect: The saved value persists when the candidate profile is reopened.
  2. Attach a small supported file and inspect the attachment list.
    - expect: The uploaded file appears with the expected name and can be removed from the test record.

#### 1.4. Delete a disposable candidate

**File:** `tests/recruitment/candidate-delete.spec.ts`

**Steps:**
  1. Open the delete action for a disposable candidate and cancel the confirmation.
    - expect: The candidate remains in the list.
  2. Confirm deletion in a separate run and search for the candidate again.
    - expect: The disposable candidate is absent and unrelated records remain.
