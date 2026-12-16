import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";


export class LoginPage extends BasePage {

    constructor(page: Page) {
        super(page);
    }

    get usernameInput() { return this.page.locator("[name='username']") }
    get passwordInput() { return this.page.locator("[name='password']") }
    get loginBtn() { return this.page.getByRole('button', { name: 'Login' }) }

    async navigate() {
        await this.page.goto('/');
    }

    async navigateToProtectedDashboard() {
        await this.page.goto('/web/index.php/dashboard/index');
    }

    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginBtn.click();
    }

    async expectLoginPageVisible() {
        await expect(this.page).toHaveURL(/\/auth\/login/);
        await expect(this.page.getByRole('heading', { name: 'Login' })).toBeVisible();
    }

    async expectRequiredFieldMessage(label: string) {
        const field = this.page.locator('.oxd-input-group').filter({
            has: this.page.getByText(label, { exact: true })
        });
        await expect(field.getByText('Required', { exact: true })).toBeVisible();
    }

    async errorMessage(message: string) {
        const locator = this.page.getByText(message);
        await expect(locator).toBeVisible();
    }
}