import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { PageName } from "./emum/PageName";

export class MyInfoPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async openProfile() {
        await this.page.getByRole('link', { name: PageName.MyInfo, exact: true }).click();
        await expect(this.page.getByRole('link', { name: 'Personal Details', exact: true })).toBeVisible();
    }

    async visitProfileTab(tabName: string) {
        const previousUrl = this.page.url();
        await this.page.getByRole('link', { name: tabName, exact: true }).click();
        await expect(this.page).not.toHaveURL(previousUrl);
        await expect(this.page.getByRole('tab', { name: tabName })).toBeVisible();
    }
}
