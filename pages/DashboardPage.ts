import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./BasePage";

export class DashboardPage extends BasePage {
    readonly dashboardPageHeading: Locator;

    constructor(page: Page) {
        super(page);
        this.dashboardPageHeading = page.getByRole('heading', { name: 'Dashboard' });
    }

    async expectDashboardVisible() {
        await expect(this.dashboardPageHeading).toBeVisible();
    }

    async expectCoreWidgetsVisible() {
        const widgetNames = [
            'Time at Work',
            'My Actions',
            'Quick Launch',
            'Buzz Latest Posts',
            'Employees on Leave Today',
            'Employee Distribution by Sub Unit',
            'Employee Distribution by Location',
        ];

        for (const widgetName of widgetNames) {
            await expect(this.page.getByText(widgetName, { exact: true })).toBeVisible();
        }
    }
}