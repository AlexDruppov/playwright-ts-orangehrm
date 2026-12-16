import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { PageName } from "./emum/PageName";

export class DirectoryPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async openDirectory() {
        await this.switchPage(PageName.Directory);
        await expect(this.page.getByRole('button', { name: 'Search', exact: true })).toBeVisible();
    }

    async searchByJobTitle(jobTitle: string) {
        await this.selectElement('Job Title', jobTitle);
        await this.clickBtn('Search');
        await expect(this.page.getByText(jobTitle, { exact: true }).last()).toBeVisible();
    }
}
