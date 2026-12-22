import { test, expect } from '@playwright/test';
import { AddEmployeePage } from '../pages/AddEmployeePage';
import { DashboardPage } from '../pages/DashboardPage';
import { EmployeeProfilePage } from '../pages/EmployeeProfilePage';
import { LoginPage } from '../pages/LoginPage';
import { PimPage } from '../pages/PimPage';

test.describe('PIM functionality', () => {
  test('adds an employee and displays their profile', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const dashboardPage = new DashboardPage(page);
    const pimPage = new PimPage(page);
    const addEmployeePage = new AddEmployeePage(page);
    const employeeProfilePage = new EmployeeProfilePage(page);

    await loginPage.goto();
    await loginPage.login('Admin', 'admin123');

    await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index$/);
    await dashboardPage.openPim();

    await expect(page).toHaveURL(/\/pim\/viewEmployeeList$/);
    await pimPage.openAddEmployee();

    await expect(page).toHaveURL(/\/pim\/addEmployee$/);
    await addEmployeePage.addEmployee(
      'John123',
      'Doe456',
      String(Date.now()).slice(-6),
    );

    await employeeProfilePage.waitForProfile();
    await expect(
      page.getByRole('heading', { name: 'John123 Doe456', level: 6 }),
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { name: 'Personal Details', level: 6 }),
    ).toBeVisible();
  });
});
