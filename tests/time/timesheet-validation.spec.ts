import { test } from '../../fixtures/fixture';

test('requires an employee before viewing a timesheet', async ({ dashboardPage, timePage }) => {
    await dashboardPage.expectDashboardVisible();
    await timePage.openTimesheets();
    await timePage.expectNoPendingTimesheets();
    await timePage.submitTimesheetEmployeeSelection();
    await timePage.expectEmployeeSelectionRequired();
});
