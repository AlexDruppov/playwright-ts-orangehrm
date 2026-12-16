import { expect, Page } from "@playwright/test";
import { PageName } from "../emum/PageName";
import { TabName } from "../emum/TabName";

export class Navigation {
    constructor(private page: Page) {}

    async switchPage(pageName: PageName) {
        const menuLink = this.page.getByRole('link', { name: pageName });
        await menuLink.click();
        await expect(this.page.locator('.oxd-topbar-header-title')).toContainText(pageName);
    }

    async switchTab(tab: TabName) {
        const tabLink = this.page.getByRole('link', { name: tab });
        await tabLink.waitFor({ state: 'visible', timeout: 2000 });
        await tabLink.click();
    }

    async logout() {
        const userDropdown = this.page.locator('.oxd-userdropdown-tab');
        await userDropdown.click();
        const logoutButton = this.page.getByRole('menuitem', { name: 'Logout' });
        await logoutButton.waitFor({ state: 'visible', timeout: 5000 });
        await logoutButton.click();
        await expect(this.page).toHaveURL(/\/auth\/login/);
    }
}

