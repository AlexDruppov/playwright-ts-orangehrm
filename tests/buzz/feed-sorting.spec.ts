import { test } from '../../fixtures/fixture';

test('switches among Buzz feed sort modes without posts', async ({ dashboardPage, buzzPage }) => {
    await dashboardPage.expectDashboardVisible();
    await buzzPage.openNewsfeed();

    for (const sort of ['Most Recent', 'Most Liked', 'Most Commented'] as const) {
        await buzzPage.selectFeedSort(sort);
        await buzzPage.expectEmptyFeed();
    }
});
