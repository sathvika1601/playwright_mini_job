import { Page, expect } from '@playwright/test';

export class EmployeePage {
    constructor(private page: Page) { }
    async openJob() {
        await this.page.locator(".oxd-button").click();
    }
    async addJob(jobTitle: string, jobDesc: string) {
        const jobExists = await this.page.locator(`text=${jobTitle}`)
            .isVisible()
            .catch(() => false);
        const finalJobTitle = jobExists ? `${jobTitle}_${Date.now()}` : jobTitle;
        await this.page.locator(".oxd-input").last().fill(finalJobTitle);
        await this.page.getByPlaceholder("Type description here").fill(jobDesc);
        await this.page.locator('button[type="submit"]').click();

    }
    async logout() {
        await this.page.locator('span.oxd-userdropdown-tab').click();
        await this.page.locator('a[href="/web/index.php/auth/logout"]').click();
    }
}
