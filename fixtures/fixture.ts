import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { DashboardPage } from '../pages/DashboardPage';
import { PimPage } from '../pages/PIMpage';
import { RecruitmentPage } from '../pages/RecruitmentPage';
import { AdminPage } from '../pages/AdminPage';
import { LeavePage } from '../pages/LeavePage';
import { MyInfoPage } from '../pages/MyInfoPage';
import { TimePage } from '../pages/TimePage';
import { PerformancePage } from '../pages/PerformancePage';
import { DirectoryPage } from '../pages/DirectoryPage';
import { ClaimPage } from '../pages/ClaimPage';
import { BuzzPage } from '../pages/BuzzPage';
import { MaintenancePage } from '../pages/MaintenancePage';

type PageObjectFixtures = {
    dashboardPage: DashboardPage;
    pimPage: PimPage;
    loginPage: LoginPage;
    recruitmentPage: RecruitmentPage;
    adminPage: AdminPage;
    leavePage: LeavePage;
    myInfoPage: MyInfoPage;
    timePage: TimePage;
    performancePage: PerformancePage;
    directoryPage: DirectoryPage;
    claimPage: ClaimPage;
    buzzPage: BuzzPage;
    maintenancePage: MaintenancePage;
};

export const test = base.extend<PageObjectFixtures>({
    dashboardPage: async ({ loginPage }, use) => {
        await loginPage.navigate();
        const username = process.env.USER || 'Admin';
        const password = process.env.PASSWORD || 'Admin@_123';
        await loginPage.login(username, password);
        await use(new DashboardPage(loginPage.page));
    },
    pimPage: async ({ page }, use) => {
        await use(new PimPage(page));
    },
    loginPage: async ({ page }, use) => {
        await use(new LoginPage(page));
    },
    recruitmentPage: async ({ page }, use) => {
        await use(new RecruitmentPage(page));
    },
    adminPage: async ({ page }, use) => {
        await use(new AdminPage(page));
    },
    leavePage: async ({ page }, use) => {
        await use(new LeavePage(page));
    },
    myInfoPage: async ({ page }, use) => {
        await use(new MyInfoPage(page));
    },
    timePage: async ({ page }, use) => {
        await use(new TimePage(page));
    },
    performancePage: async ({ page }, use) => {
        await use(new PerformancePage(page));
    },
    directoryPage: async ({ page }, use) => {
        await use(new DirectoryPage(page));
    },
    claimPage: async ({ page }, use) => {
        await use(new ClaimPage(page));
    },
    buzzPage: async ({ page }, use) => {
        await use(new BuzzPage(page));
    },
    maintenancePage: async ({ page }, use) => {
        await use(new MaintenancePage(page));
    },
});

export { expect } from '@playwright/test';
