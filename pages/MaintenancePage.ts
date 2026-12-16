import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { PageName } from "./emum/PageName";

export class MaintenancePage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async openAdministratorAccess() {
        await this.page.getByRole('link', { name: PageName.Maintenance, exact: true }).click();
        await expect(this.page.getByRole('heading', { name: 'Administrator Access' })).toBeVisible();
    }

    async submitInvalidAdministratorPassword() {
        await this.page.locator('input[name="password"]').fill('invalid-password-for-test');
        await this.page.getByRole('button', { name: 'Confirm', exact: true }).click();
    }

    async expectAccessDenied() {
        await expect(this.page.getByText('Invalid credentials', { exact: true })).toBeVisible();
        await expect(this.page.getByRole('heading', { name: 'Administrator Access' })).toBeVisible();
    }
}
