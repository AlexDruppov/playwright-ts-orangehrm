import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { PageName } from "./emum/PageName";

export class AdminPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    private get addUserButton() {
        return this.page.getByRole('button', { name: /Add/ });
    }

    private get saveButton() {
        return this.page.getByRole('button', { name: 'Save', exact: true });
    }

    async openSystemUsers() {
        await this.switchPage(PageName.Admin);
        await expect(this.addUserButton).toBeVisible();
    }

    async openAddUserForm() {
        await this.addUserButton.click();
        await expect(this.page.getByRole('heading', { name: 'Add User' })).toBeVisible();
    }

    async submitAddUserForm() {
        await this.saveButton.click();
    }

    async fillUserPasswords(password: string, confirmation: string) {
        await this.fillInput('Password', password);
        await this.fillInput('Confirm Password', confirmation);
    }

    async expectRequiredFieldError(label: string) {
        await expect(this.getFieldContainer(label).getByText('Required', { exact: true })).toBeVisible();
    }

    async expectPasswordMismatchError() {
        await expect(
            this.getFieldContainer('Confirm Password').getByText('Passwords do not match', { exact: true })
        ).toBeVisible();
    }

    async expectAddUserFormVisible() {
        await expect(this.page.getByRole('heading', { name: 'Add User' })).toBeVisible();
    }

    async searchSystemUsersByUsername(username: string) {
        await this.fillInput('Username', username);
        await this.clickBtn('Search');
    }

    async resetSystemUserSearch() {
        await this.clickBtn('Reset');
    }

    async expectUsernameSearchValue(value: string) {
        await expect(this.getFieldContainer('Username').locator('input')).toHaveValue(value);
    }
}
