import { Page, expect } from '@playwright/test';

export class PimPage {
    constructor(private page: Page) { }

    async job() {
        await this.page.locator(".oxd-topbar-body-nav-tab-item").nth(1).click();
    }
    async goToJobTitles(){
        await this.page.locator(".oxd-topbar-body-nav-tab-link").first().click();
    }
}
