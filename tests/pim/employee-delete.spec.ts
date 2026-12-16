import { test } from '../../fixtures/fixture';
import { PageName } from '../../pages/emum/PageName';

test('cancels employee deletion and preserves the selected employee', async ({ dashboardPage, pimPage }) => {
    await dashboardPage.expectDashboardVisible();
    await pimPage.switchPage(PageName.PIM);

    const employeeId = await pimPage.openFirstEmployeeDeleteConfirmation();
    await pimPage.cancelEmployeeDeletion();
    await pimPage.expectEmployeeRowVisible(employeeId);
});
