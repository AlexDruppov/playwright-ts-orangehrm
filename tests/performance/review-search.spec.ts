import { test } from '../../fixtures/fixture';

test('shows the empty review result state when no reviews are configured', async ({ dashboardPage, performancePage }) => {
    await dashboardPage.expectDashboardVisible();
    await performancePage.openManageReviews();
    await performancePage.expectReviewResultsEmpty();
});
