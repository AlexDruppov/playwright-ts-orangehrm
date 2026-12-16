import { test } from '../../fixtures/fixture';

test('requires an event and currency before creating a claim', async ({ dashboardPage, claimPage }) => {
    await dashboardPage.expectDashboardVisible();
    await claimPage.openSubmitClaim();
    await claimPage.submitClaimForm();

    await claimPage.expectRequiredClaimField('Event');
    await claimPage.expectRequiredClaimField('Currency');
});
