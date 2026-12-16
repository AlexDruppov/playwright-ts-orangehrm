# Dashboard Widgets Test Plan

## Application Overview

The current seed test checks only that the Dashboard heading is visible. The explored dashboard also exposes Time at Work, My Actions, Quick Launch, Buzz Latest Posts, Employees on Leave Today, and employee distribution widgets. Validate display and empty states without assuming seeded records. Use Page Object fixtures and project automation patterns.

## Test Scenarios

### 1. Dashboard Widgets

**Seed:** `tests/seed.spec.ts`

#### 1.1. Render dashboard widgets and empty states

**File:** `tests/dashboard/dashboard-widgets.spec.ts`

**Steps:**
  1. Open the dashboard from the side navigation.
    - expect: The dashboard heading and configured widget headings are visible.
  2. Inspect My Actions and Buzz Latest Posts when there is no content.
    - expect: Each widget displays a clear empty state instead of a broken or blank panel.

#### 1.2. Collapse and restore dashboard widgets

**File:** `tests/dashboard/widget-controls.spec.ts`

**Steps:**
  1. Collapse a dashboard widget using its header control.
    - expect: The widget content collapses while its heading remains visible.
  2. Expand the same widget again.
    - expect: The original widget content is restored.

#### 1.3. Navigate from dashboard shortcuts

**File:** `tests/dashboard/navigation.spec.ts`

**Steps:**
  1. Use an available Quick Launch shortcut.
    - expect: The corresponding application module opens.
  2. Return to the dashboard.
    - expect: The dashboard loads without losing the authenticated session.
