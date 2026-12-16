import { test } from '../../fixtures/fixture';

test('rejects invalid credentials for a critical maintenance function', async ({ dashboardPage, maintenancePage }) => {
    await dashboardPage.expectDashboardVisible();
    await maintenancePage.openAdministratorAccess();
    await maintenancePage.submitInvalidAdministratorPassword();
    await maintenancePage.expectAccessDenied();
});
