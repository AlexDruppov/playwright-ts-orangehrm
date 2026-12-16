import { expect, Page } from "@playwright/test";

export class DataTable {
    constructor(private page: Page) {}

    async checkCellValue(element: string, ...values: string[]) {
        const row = this.page.locator('.oxd-table-card').filter({ hasText: element });
        await expect(row).toBeVisible();

        for (const value of values) {
            await expect(row.getByText(value, { exact: true })).toBeVisible();
        }
    }

    async checkNoRecordsFound() {
        const message = this.page.locator('span.oxd-text--span').filter({ hasText: 'No Records Found' });
        await expect(message).toBeVisible();
    }
}
