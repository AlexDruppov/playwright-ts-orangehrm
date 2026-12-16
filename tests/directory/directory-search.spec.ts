import { test } from '../../fixtures/fixture';

test('filters directory cards by job title', async ({ dashboardPage, directoryPage }) => {
    await dashboardPage.expectDashboardVisible();
    await directoryPage.openDirectory();
    await directoryPage.searchByJobTitle('Software Engineer');
});
