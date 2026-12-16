import { test } from '../../fixtures/fixture';
import { PageName } from '../../pages/emum/PageName';
import { TabName } from '../../pages/emum/TabName';

test('requires core vacancy details before saving', async ({ dashboardPage, recruitmentPage }) => {
    await dashboardPage.expectDashboardVisible();
    await recruitmentPage.switchPage(PageName.Recruitment);
    await recruitmentPage.switchTab(TabName.Vacancies);
    await recruitmentPage.clickBtn('Add');
    await recruitmentPage.clickBtn('Save');

    await recruitmentPage.checkInputValidation('Vacancy Name', 'Required');
    await recruitmentPage.checkInputValidation('Job Title', 'Required');
    await recruitmentPage.checkInputValidation('Hiring Manager', 'Required');
});
