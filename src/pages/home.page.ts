import { expect, Locator, Page } from "@playwright/test";
import { BasePage } from "./base.page";

export class HomePage extends BasePage{
    private readonly welcomeMessage: Locator;
    private readonly dropDownBtn: Locator;
    private readonly cockpitView: Locator;
    private readonly customerDataView: Locator;
    private readonly serviceView: Locator;

    constructor(page: Page) {
        super(page);
        
        this.welcomeMessage = page.locator('//strong[contains(text(),"Willkommen")]');
        //this.welcomeMessage = page.locator('//strong[contains(text(),"Willkommen Manisha")]');
        this.dropDownBtn = page.locator('//div[@class="action view-menu"]/span');
        // this.cockpitOption = page.locator('//div[@role="menu"]/div/div[text()="Cockpit"]');
        // this.customerDataOption = page.locator('//div[@role="menu"]/div/div[text()="Customer Data"]');
        // this.serviceOption = page.locator('//div[@role="menu"]/div/div[text()="Service"]');
        //this.dropDownBtn = page.getByRole('button', { pressed: true }).filter({ hasText: '' });
        this.cockpitView = page.getByRole('menuitem', { name: 'Cockpit' });
        this.customerDataView = page.getByRole('menuitem', { name: 'Customer Data' });
        this.serviceView = page.getByRole('menuitem', { name: 'Service' });

    }

    async navigateToDashboard() {
        const environmentName = (process.env.TEST_ENV || 'fait').trim().toLowerCase();
        const dashboardUrl =
        process.env[`DASHBOARD_URL_${environmentName}`] ||
        process.env[`DASHBOARD_URL_${environmentName.toUpperCase()}`] ||
        process.env.DASHBOARD_URL_FAIT;

        if (!dashboardUrl) {
        throw new Error('DASHBOARD_URL is not set in .env — check your environment configuration.');
        }
        await this.navigateTo(dashboardUrl);
    }

    async verifyWelcomeMessage(expectedName?: string) {
    if (expectedName) {
        const namedWelcome = this.page.locator(`//strong[contains(text(),"Willkommen ${expectedName}")]`);
        await expect(namedWelcome).toBeVisible({ timeout: 30000 });
    } else {
        await expect(this.welcomeMessage).toBeVisible({ timeout: 30000 });
    }
}
    async clickDropDown() {
        await this.dropDownBtn.click();
    }
    async clickCockpitView() {
        await this.cockpitView.click();
    }
    async clickCustomerDataView() {
        await this.customerDataView.click();
    }
    async clickServiceView() {
        await this.serviceView.click();
    }
}