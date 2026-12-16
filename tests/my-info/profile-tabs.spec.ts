import { test } from '../../fixtures/fixture';

test('navigates through the employee profile information tabs', async ({ dashboardPage, myInfoPage }) => {
    await dashboardPage.expectDashboardVisible();
    await myInfoPage.openProfile();

    for (const tab of ['Immigration', 'Job', 'Salary', 'Report-to', 'Qualifications', 'Memberships']) {
        await myInfoPage.visitProfileTab(tab);
    }
});
