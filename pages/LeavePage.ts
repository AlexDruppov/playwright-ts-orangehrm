import { expect, Page } from "@playwright/test";
import { BasePage } from "./BasePage";
import { PageName } from "./emum/PageName";
import { TabName } from "./emum/TabName";

export class LeavePage extends BasePage {
    constructor(page: Page) {
        super(page);
    }

    async openApplyLeave() {
        await this.switchPage(PageName.Leave);
        await this.switchTab(TabName.Apply);
        await expect(this.page.getByRole('heading', { name: 'Apply Leave' })).toBeVisible();
    }

    async expectNoLeaveBalanceState() {
        await expect(this.page.getByText('No Leave Types with Leave Balance', { exact: true })).toBeVisible();
        await expect(this.page.getByRole('button', { name: 'Apply', exact: true })).toHaveCount(0);
    }

    async openAssignLeave() {
        await this.switchPage(PageName.Leave);
        await this.page.getByRole('link', { name: 'Assign Leave', exact: true }).click();
        await expect(this.page.getByRole('heading', { name: 'Assign Leave' })).toBeVisible();
    }

    async submitLeaveAssignment() {
        await this.page.getByRole('button', { name: 'Assign', exact: true }).click();
    }

    async expectLeaveAssignmentRequiredField(label: string) {
        await expect(this.getFieldContainer(label).getByText('Required', { exact: true })).toBeVisible();
    }
}
