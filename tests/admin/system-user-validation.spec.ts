import { test } from '../../fixtures/fixture';

test.describe('System user validation', () => {
    test('requires all mandatory fields before saving a system user', async ({ dashboardPage, adminPage }) => {
        await dashboardPage.expectDashboardVisible();
        await adminPage.openSystemUsers();
        await adminPage.openAddUserForm();
        await adminPage.submitAddUserForm();

        for (const field of ['User Role', 'Employee Name', 'Status', 'Username', 'Password']) {
            await adminPage.expectRequiredFieldError(field);
        }
        await adminPage.expectPasswordMismatchError();
        await adminPage.expectAddUserFormVisible();
    });

    test('rejects mismatched password confirmation', async ({ dashboardPage, adminPage }) => {
        await dashboardPage.expectDashboardVisible();
        await adminPage.openSystemUsers();
        await adminPage.openAddUserForm();
        await adminPage.fillUserPasswords('SecurePass#123', 'SecurePass#456');
        await adminPage.submitAddUserForm();

        await adminPage.expectPasswordMismatchError();
        await adminPage.expectAddUserFormVisible();
    });
});
