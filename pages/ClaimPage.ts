import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { PageName } from "./emum/PageName";

export class ClaimPage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async openSubmitClaim() {
        await this.switchPage(PageName.Claim);
        await this.page.getByRole('link', { name: 'Submit Claim', exact: true }).click();
        await expect(this.page.getByRole('heading', { name: 'Create Claim Request' })).toBeVisible();
    }

    async submitClaimForm() {
        await this.page.getByRole('button', { name: 'Create', exact: true }).click();
    }

    async expectRequiredClaimField(label: string) {
        await expect(this.getFieldContainer(label).getByText('Required', { exact: true })).toBeVisible();
    }
}
