import { test } from '../../fixtures/fixture';
import { PageName } from '../../pages/emum/PageName';

test('requires candidate first and last names', async ({ dashboardPage, recruitmentPage }) => {
    await dashboardPage.expectDashboardVisible();
    await recruitmentPage.switchPage(PageName.Recruitment);
    await recruitmentPage.clickBtn('Add');
    await recruitmentPage.clickBtn('Save');

    await recruitmentPage.checkFirstNameInputValidation();
    await recruitmentPage.checkLastNameInputValidation();
});
