import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class PimPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    get headingAttachments() { return this.page.getByRole('heading', { name: 'Attachments' }) }
    get fileInput() { return this.page.locator('input.oxd-file-input') }
    get createLoginToggle() { return this.page.locator('.user-form-header', { hasText: 'Create Login Details' }).locator('.oxd-switch-input') }
    get createLoginCheckbox() { return this.page.locator('.user-form-header', { hasText: 'Create Login Details' }).locator('input[type="checkbox"]') }

    async checkCandidateProfile(label: string, value: string) {
        const container = this.getFieldContainer(label)
        const input = container.locator('input');
        await expect(input).toHaveValue(value, { timeout: 7000 })
    }

    async checkHeadingAttachments() {
        await expect(this.headingAttachments).toBeVisible()
    }


    async checkApplicationStage(label: string, value: string) {
        const date = this.page.locator(`//div[label[text()='${label}']]//following-sibling::div//p`)
        await expect(date).toHaveText(value)
    }

    async checkCandidateProfileInput(locator: Locator, value: string) {
        await expect(locator).toHaveValue(value)
    }

    async clickProfileLink(link: string) {
        await this.page.getByRole('link', { name: link }).click()
    }

    async clickCreateLoginToggle() {
        const isOn = await this.createLoginCheckbox.isChecked();
        if (!isOn) {
            await this.createLoginToggle.click()
        }
    }

    async checkFullName(fullName: string) {
        await expect(this.page.getByRole('heading', { name: fullName })).toBeVisible()
    }

    async checkUserProfileName(fullName: string) {
        await expect(this.page.getByText(fullName)).toBeVisible();
    }

    async selectLoginStatus(status: string) {
        await this.page.getByText(status).click()
    }

    async firstEmployeeWithId() {
        const rows = this.page.locator('.oxd-table-card');
        await expect(rows.first()).toBeVisible();
        const rowCount = await rows.count();

        for (let index = 0; index < rowCount; index++) {
            const cells = rows.nth(index).locator('.oxd-table-cell');
            const id = (await cells.nth(1).innerText()).trim();
            if (!id) continue;

            return {
                id,
                firstName: (await cells.nth(2).innerText()).trim(),
                lastName: (await cells.nth(3).innerText()).trim(),
            };
        }

        throw new Error('Employee list has no employee with an ID to search for.');
    }

    async expectSingleEmployeeRow() {
        await expect(this.page.locator('.oxd-table-card')).toHaveCount(1);
    }

    async expectNoEmployeeRows() {
        await expect(this.page.locator('.oxd-table-card')).toHaveCount(0);
    }

    async expectEmployeeIdFilterValue(value: string) {
        await expect(this.getFieldContainer('Employee Id').locator('input')).toHaveValue(value);
    }

    async openFirstEmployeeDeleteConfirmation() {
        const row = this.page.locator('.oxd-table-card').first();
        await expect(row).toBeVisible();
        const employeeId = (await row.locator('.oxd-table-cell').nth(1).innerText()).trim();
        await row.getByRole('button').nth(1).click();
        await expect(this.deleteConfirmBtn).toBeVisible();
        return employeeId;
    }

    async cancelEmployeeDeletion() {
        await this.page.getByRole('button', { name: 'No, Cancel', exact: true }).click();
    }

    async expectEmployeeRowVisible(employeeId: string) {
        await this.checkTableCellValue(employeeId);
    }
}
