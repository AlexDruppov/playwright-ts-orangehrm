import { test } from '../../fixtures/fixture';

test('requires employee and leave type before assigning leave', async ({ dashboardPage, leavePage }) => {
    await dashboardPage.expectDashboardVisible();
    await leavePage.openAssignLeave();
    await leavePage.submitLeaveAssignment();

    await leavePage.expectLeaveAssignmentRequiredField('Employee Name');
    await leavePage.expectLeaveAssignmentRequiredField('Leave Type');
});
