import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { PageName } from "./emum/PageName";

export class PerformancePage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async openManageReviews() {
        await this.switchPage(PageName.Performance);
        await expect(this.page.getByRole('heading', { name: /Manage Reviews/ })).toBeVisible();
    }

    async expectReviewResultsEmpty() {
        const emptyState = this.page.locator('span.oxd-text--span').filter({ hasText: 'No Records Found' });
        await expect(emptyState).toBeVisible();
    }
}
