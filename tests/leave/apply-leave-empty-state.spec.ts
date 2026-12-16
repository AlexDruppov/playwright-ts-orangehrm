import { test } from '../../fixtures/fixture';

test('shows the no-balance state instead of an unavailable leave request form', async ({ dashboardPage, leavePage }) => {
    await dashboardPage.expectDashboardVisible();
    await leavePage.openApplyLeave();
    await leavePage.expectNoLeaveBalanceState();
});
