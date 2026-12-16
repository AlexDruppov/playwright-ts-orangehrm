import { test } from '../../fixtures/fixture';

test('logout blocks access to the protected dashboard', async ({ dashboardPage, loginPage }) => {
    await dashboardPage.expectDashboardVisible();
    await dashboardPage.logout();
    await loginPage.expectLoginPageVisible();

    await loginPage.navigateToProtectedDashboard();
    await loginPage.expectLoginPageVisible();
});
