import { test } from '../../fixtures/fixture';
import { faker } from '@faker-js/faker';
import { PageName } from '../../pages/emum/PageName';

test.describe('Employee search', () => {
    test('searches by employee ID and resets the filter', async ({ dashboardPage, pimPage }) => {
        await dashboardPage.expectDashboardVisible();
        await pimPage.switchPage(PageName.PIM);

        const employee = await pimPage.firstEmployeeWithId();
        await pimPage.fillInput('Employee Id', employee.id);
        await pimPage.clickBtn('Search');

        await pimPage.checkTableCellValue(employee.id, employee.firstName, employee.lastName);
        await pimPage.expectSingleEmployeeRow();
        await pimPage.clickBtn('Reset');
        await pimPage.expectEmployeeIdFilterValue('');
    });

    test('searches by employee name and shows an empty result for unmatched employee IDs', async ({ dashboardPage, pimPage }) => {
        await dashboardPage.expectDashboardVisible();
        await pimPage.switchPage(PageName.PIM);

        const employee = await pimPage.firstEmployeeWithId();
        await pimPage.fillAutocompleteField('Employee Name', employee.firstName);
        await pimPage.clickBtn('Search');

        await pimPage.checkTableCellValue(employee.id, employee.firstName, employee.lastName);
        await pimPage.expectSingleEmployeeRow();
        await pimPage.clickBtn('Reset');
        await pimPage.fillInput('Employee Id', faker.string.numeric(16));
        await pimPage.clickBtn('Search');
        await pimPage.expectNoEmployeeRows();
    });
});
