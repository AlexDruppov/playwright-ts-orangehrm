import { expect, Locator, Page } from "@playwright/test";

export class Calendar {
    constructor(private page: Page) {}

    get monthSelectorButton() { return this.page.locator('.oxd-calendar-selector-month .oxd-text') }
    get yearSelectorButton() { return this.page.locator('.oxd-calendar-selector-year .oxd-text') }

    async selectDate(input: Locator, date: { month: string, year: string, day: string }): Promise<string> {
        const { month, year, day } = date;
        await input.click();
        await expect(this.monthSelectorButton).toBeVisible();
        await this.monthSelectorButton.click();

        const monthOption = this.page.locator(`//li[.='${month}']`);
        await expect(monthOption).toBeVisible();
        await monthOption.click();

        await this.yearSelectorButton.click();
        const yearOption = this.page.locator(`//li[.='${year}']`);
        await expect(yearOption).toBeVisible();
        await yearOption.click();

        const dayElement = this.page.getByText(day, { exact: true });
        await expect(dayElement).toBeVisible();
        await dayElement.click();

        await this.expectDate(input, month, year, day);
        return input.inputValue();
    }

    private async expectDate(input: Locator, month: string, year: string, day: string) {
        const monthMap: Record<string, string> = {
            January: '01', February: '02', March: '03', April: '04',
            May: '05', June: '06', July: '07', August: '08',
            September: '09', October: '10', November: '11', December: '12',
        };
        const expected = `${year}-${monthMap[month]}-${day.padStart(2, '0')}`;
        await expect(input).toHaveValue(expected);
    }
}
