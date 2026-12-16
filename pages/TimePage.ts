import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { PageName } from "./emum/PageName";

export class TimePage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async openTimesheets() {
        await this.switchPage(PageName.Time);
        await expect(this.page.getByRole('heading', { name: '/ Timesheets', exact: true })).toBeVisible();
    }

    async expectNoPendingTimesheets() {
        await expect(this.page.getByRole('heading', { name: 'Timesheets Pending Action' })).toBeVisible();
        const emptyState = this.page.locator('span.oxd-text--span').filter({ hasText: 'No Records Found' });
        await expect(emptyState).toBeVisible();
    }

    async submitTimesheetEmployeeSelection() {
        await this.page.getByRole('button', { name: 'View', exact: true }).click();
    }

    async expectEmployeeSelectionRequired() {
        await expect(this.getFieldContainer('Employee Name').getByText('Required', { exact: true })).toBeVisible();
    }

    async openMyAttendanceRecords() {
        await this.switchPage(PageName.Time);
        await this.page.getByRole('listitem').filter({ hasText: 'Attendance' }).click();
        await this.page.getByRole('menuitem', { name: 'My Records', exact: true }).click();
        await expect(this.page).toHaveURL(/attendance\/viewMyAttendanceRecord/);
    }

    async expectAttendanceRecordsOrEmptyState() {
        const emptyState = this.page.locator('span.oxd-text--span').filter({ hasText: 'No Records Found' });
        await expect(emptyState).toBeVisible();
    }
}
