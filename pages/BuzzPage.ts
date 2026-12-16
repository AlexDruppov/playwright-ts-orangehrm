import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { PageName } from "./emum/PageName";

export class BuzzPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async openNewsfeed() {
        await this.switchPage(PageName.Buzz);
        await expect(this.page.getByText('Buzz Newsfeed', { exact: true })).toBeVisible();
    }

    async selectFeedSort(sort: 'Most Recent' | 'Most Liked' | 'Most Commented') {
        await this.page.getByRole('button', { name: new RegExp(`${sort} Posts`) }).click();
    }

    async expectEmptyFeed() {
        await expect(this.page.getByText('No Posts Available', { exact: true })).toBeVisible();
    }
}
