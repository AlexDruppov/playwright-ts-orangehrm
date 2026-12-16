import { expect, Locator, Page } from "@playwright/test";
import { PageName } from "./emum/PageName";
import { TabName } from "./emum/TabName";
import { Calendar } from "./components/Calendar";
import { DataTable } from "./components/DataTable";
import { Navigation } from "./components/Navigation";

const TIMEOUT = {
    SHORT: 1000,
    MEDIUM: 2000,
    VERY_LONG: 10000
};

export class BasePage {
    readonly page: Page;
    private readonly calendar: Calendar;
    private readonly dataTable: DataTable;
    private readonly navigation: Navigation;

    constructor(page: Page) {
        this.page = page;
        this.calendar = new Calendar(page);
        this.dataTable = new DataTable(page);
        this.navigation = new Navigation(page);
    }

    get toastMessage() { return this.page.locator('.oxd-toast'); }
    get editButton() { return this.page.locator("//button//i[contains(@class, 'bi-pencil-fill')]") }
    get deletebtn() { return this.page.locator("//button//i[contains(@class, 'bi-trash')]") }
    get deleteConfirmBtn() { return this.page.getByRole('button', { name: 'Yes, Delete' }) }
    get firstNameInput() { return this.page.locator('input[name="firstName"]') }
    get lastNameInput() { return this.page.locator('input[name="lastName"]') }


    // --- Navigation
    async switchPage(pageName: PageName) {
        await this.navigation.switchPage(pageName);
    }

    async switchTab(tab: TabName) {
        await this.navigation.switchTab(tab);
    }

    async logout() {
        await this.navigation.logout();
    }

    // --- General actions ---
    // - Button - 
    async clickBtn(btn: string) {
        const button = this.page.getByRole('button', { name: `${btn}` });
        await button.click();
        if (btn === 'Save') {
            await this.verifySuccessNotification();
            await this.waitForLoader()
        }
        return this;
    }
    async clickEditButton() {
        await this.editButton.click();
    }
    async clickDeleteBtn() {
        await this.deletebtn.click()
        await this.deleteConfirmBtn.click()
        await this.verifySuccessNotification()
    }
    // - Input and Select
    protected getFieldContainer(label: string) {
        return this.page.locator('.oxd-input-group').filter({
            has: this.page.locator('label').getByText(label, { exact: true })
        });
    }
    async fillInput(label: string, value: string) {
        const container = this.getFieldContainer(label);
        const input = container.locator('input, textarea');
        await expect(input).toBeVisible();
        await input.fill(value);
        return this;
    }
    async fillFirstName(value: string) {
        await this.firstNameInput.fill(value)
    }
    async fillLastName(value: string) {
        await this.lastNameInput.fill(value)
    }

    async selectElement(label: string, value: string): Promise<string | null> {
        const container = this.getFieldContainer(label);
        const select = container.locator('.oxd-select-wrapper');
        await select.click();
        const option = this.page.getByRole('listbox').getByRole('option', { name: value, exact: true });
        await expect(option).toBeVisible({ timeout: TIMEOUT.VERY_LONG });
        await option.click();
        return await select.textContent();
    }

    async selectRandomElement(label: string): Promise<string> {
        const container = this.getFieldContainer(label);
        await container.locator('.oxd-select-wrapper').click();
        const listbox = this.page.getByRole('listbox');
        const options = listbox.getByRole('option')
            .filter({ hasNotText: '-- Select --' })
            .filter({ hasNotText: 'No Records Found' })
            .filter({ hasNotText: 'Searching...' });
        await expect(options.first()).toBeVisible();
        const count = await options.count();
        if (count === 0) throw new Error(`Options not found for ${label}`);
        const randomIndex = Math.floor(Math.random() * count);
        const option = options.nth(randomIndex);
        const value = (await option.textContent())?.trim() || '';
        await option.click();
        return value;
    }
    async fillAutocompleteField(label: string, value: string): Promise<string> {
        const container = this.getFieldContainer(label)
        const input = container.locator('input');
        await input.fill(value)
        const option = this.page.getByRole('listbox').getByRole('option').filter({ hasText: value }).first();
        await expect(option).toBeVisible({ timeout: TIMEOUT.VERY_LONG });
        await option.click();

        return input.inputValue();
    }

    // --- Expectations and Verifications ---
    protected async waitForLoader() {
        const loader = this.page.locator('.oxd-loading-spinner');
        await loader.first().waitFor({ state: 'visible', timeout: TIMEOUT.SHORT }).catch(() => { });
        await loader.first().waitFor({ state: 'hidden', timeout: TIMEOUT.VERY_LONG }).catch(() => { });
    }

    async verifySuccessNotification() {
        const toast = this.toastMessage;
        await Promise.race([
            toast.waitFor({ state: 'visible' }),
            toast.waitFor({ state: 'hidden' })
        ])
        if (await toast.isVisible()) {
            await expect(toast).toContainText('Success');
            await toast.waitFor({ state: 'hidden', timeout: TIMEOUT.MEDIUM })
        }
    }

    async selectDate(label: string, date: { month: string, year: string, day: string }): Promise<string> {
        const input = this.getFieldContainer(label).locator('input');
        return this.calendar.selectDate(input, date);
    }

    async checkTableCellValue(element: string, ...values: string[]) {
        await this.dataTable.checkCellValue(element, ...values);
    }

    async checkNoRecordsFoundMessage() {
        await this.dataTable.checkNoRecordsFound();
    }
    async checkInputFieldValidation(input: Locator, expectedMessage: string = 'Required') {
        await expect(input).toHaveClass(/oxd-input--error/);
        const errorMessage = 'xpath=./parent::div/following-sibling::span'
        const messageLocator = input.locator(errorMessage);
        await expect(messageLocator).toHaveText(expectedMessage)
    }
    
    async checkFirstNameInputValidation() {
        await this.checkInputFieldValidation(this.firstNameInput);
    }
    
    async checkLastNameInputValidation() {
        await this.checkInputFieldValidation(this.lastNameInput);
    }
    async checkInputValidation(label: string, message: string) {
        const container = this.getFieldContainer(label);
        const messageLocator = container.locator('span');
        await expect(messageLocator).toHaveText(message);
    }
}