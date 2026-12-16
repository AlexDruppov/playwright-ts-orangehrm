import { test } from '../../fixtures/fixture';
import { faker } from '@faker-js/faker';

test('filters system users by username and resets the search', async ({ dashboardPage, adminPage }) => {
    await dashboardPage.expectDashboardVisible();
    await adminPage.openSystemUsers();
    await adminPage.searchSystemUsersByUsername(`missing-${faker.string.alphanumeric(12)}`);
    await adminPage.checkNoRecordsFoundMessage();

    await adminPage.resetSystemUserSearch();
    await adminPage.expectUsernameSearchValue('');
});
