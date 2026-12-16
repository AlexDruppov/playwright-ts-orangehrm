# Claim Management Test Plan

## Application Overview

Claim exposes Submit Claim, My Claims, Employee Claims, Assign Claim, and Configuration. Employee Claims supports employee, reference ID, event, status, date, and inclusion filters; Submit Claim requires an event and currency. No Claim tests exist. Configure test events/currencies and use disposable claim data.

## Test Scenarios

### 1. Claim Management

**Seed:** `tests/seed.spec.ts`

#### 1.1. Validate required claim details

**File:** `tests/claim/claim-validation.spec.ts`

**Steps:**
  1. Open Submit Claim and attempt to create a claim without an event or currency.
    - expect: Required validation is shown and no claim is created.

#### 1.2. Submit and inspect a claim

**File:** `tests/claim/submit-claim.spec.ts`

**Steps:**
  1. Create a claim using a configured event and currency with a unique remark.
    - expect: The claim is created and appears under My Claims with a reference ID and initial status.
  2. Open the claim and add a valid expense item with amount and description.
    - expect: The expense and updated total are displayed on the claim.

#### 1.3. Search and process employee claims

**File:** `tests/claim/employee-claims.spec.ts`

**Steps:**
  1. Search by employee, reference ID, event, status, and date range.
    - expect: Only matching claims are shown and reset restores the default list.
  2. Approve or reject a disposable submitted claim.
    - expect: The final claim status is visible in Employee Claims and My Claims.
