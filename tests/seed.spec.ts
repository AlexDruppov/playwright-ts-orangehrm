import { test } from '../fixtures/fixture';

test('seed', async ({ dashboardPage }) => {
  await dashboardPage.expectDashboardVisible();
});
