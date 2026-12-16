import { test } from '../../fixtures/fixture';

test('renders the configured dashboard widgets', async ({ dashboardPage }) => {
    await dashboardPage.expectDashboardVisible();
    await dashboardPage.expectCoreWidgetsVisible();
});
