import { test } from '../../fixtures/fixture';

test('opens personal attendance records and displays its empty state', async ({ dashboardPage, timePage }) => {
    await dashboardPage.expectDashboardVisible();
    await timePage.openMyAttendanceRecords();
    await timePage.expectAttendanceRecordsOrEmptyState();
});
