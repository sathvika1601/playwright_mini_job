import { Page } from '@playwright/test';

export class DashboardPage {
    constructor(private page: Page) { }

    async goToAdmin() {
        await this.page.locator('a[href="/web/index.php/admin/viewAdminModule"]').click();
    }
}
