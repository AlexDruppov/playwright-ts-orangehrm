# My Info Self-Service Test Plan

## Application Overview

The My Info profile contains Personal Details, Contact Details, Emergency Contacts, Dependents, Immigration, Job, Salary, Report-to, Qualifications, and Memberships tabs, plus attachments. No tests cover this self-service area. Use a dedicated test employee/profile and restore any modified baseline values after each scenario.

## Test Scenarios

### 1. My Info Self-Service

**Seed:** `tests/seed.spec.ts`

#### 1.1. View and update personal details

**File:** `tests/my-info/personal-details.spec.ts`

**Steps:**
  1. Open My Info and verify the Personal Details form is populated for the signed-in employee.
    - expect: The signed-in employee's name and personal fields are shown.
  2. Update a reversible field, save, and reopen the tab.
    - expect: The saved value persists and the employee identity remains unchanged.

#### 1.2. Validate and save contact details

**File:** `tests/my-info/contact-details.spec.ts`

**Steps:**
  1. Open Contact Details and submit required fields empty.
    - expect: Required-field messages identify missing contact data.
  2. Enter valid test address/contact data and save.
    - expect: The saved contact details persist after reopening the tab.

#### 1.3. Manage emergency contacts and dependents

**File:** `tests/my-info/related-records.spec.ts`

**Steps:**
  1. Add a disposable emergency contact and dependent.
    - expect: Both records appear in their respective lists with the entered values.
  2. Edit each record, then cancel a delete and confirm deletion of the disposable records.
    - expect: Edits persist, cancel preserves data, and confirmed deletion removes only test records.

#### 1.4. Navigate profile information tabs

**File:** `tests/my-info/profile-tabs.spec.ts`

**Steps:**
  1. Visit Immigration, Job, Salary, Report-to, Qualifications, and Memberships tabs.
    - expect: Each tab loads its own section and displays either data or an explicit empty state.
