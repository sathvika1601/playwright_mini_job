import { test } from '@playwright/test';
import { loadEmployeeData } from '../utils/testData';
import { LoginPage } from '../pages/login.page';
import { DashboardPage } from '../pages/dashboard.page';
import { PimPage } from '../pages/pim.page';
import { EmployeePage } from '../pages/employee.page';

const employeeData = loadEmployeeData();

test.describe('OrangeHRM Employee Management', () => {
    test.only('Add Job Title', async ({ page }) => {
        const loginPage = new LoginPage(page);
        const dashboardPage = new DashboardPage(page);
        const pimPage = new PimPage(page);
        const employeePage = new EmployeePage(page);

        await loginPage.goto();
        await loginPage.login(employeeData.login.username, employeeData.login.password);
        await page.waitForTimeout(10 * 1000);

        await dashboardPage.goToAdmin();
        await pimPage.job();

        await page.waitForTimeout(10 * 1000);

        await pimPage.goToJobTitles();

        await page.waitForTimeout(10 * 1000);

        await employeePage.openJob();
        await page.waitForTimeout(10 * 1000);

        await employeePage.addJob(employeeData.job.jobTitle, employeeData.job.jobDesc);
        await page.waitForTimeout(10 * 1000);
        await employeePage.logout();
    });
});
