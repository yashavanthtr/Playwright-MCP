import { test, expect } from '@playwright/test';
import { DashboardPage } from '../pages/DashboardPage';
import { LoginPage } from '../pages/LoginPage';

type LoginDataset = {
  name: string;
  username: string;
  password: string;
  expected: 'dashboard' | 'invalid-credentials';
};

const loginDataset: LoginDataset[] = [
  {
    name: 'valid administrator credentials',
    username: 'Admin',
    password: 'admin123',
    expected: 'dashboard',
  },
  {
    name: 'unknown user credentials',
    username: 'fakeuser',
    password: 'fakepass',
    expected: 'invalid-credentials',
  },
  {
    name: 'invalid ESS credentials',
    username: 'ESSUser1',
    password: 'ess123',
    expected: 'invalid-credentials',
  },
];

test.describe('Data-driven login functionality', () => {
  test.describe.configure({ mode: 'serial' });

  for (const dataset of loginDataset) {
    test(`logs in or rejects credentials: ${dataset.name}`, async ({ page }) => {
      const loginPage = new LoginPage(page);
      const dashboardPage = new DashboardPage(page);

      await loginPage.goto();
      await loginPage.login(dataset.username, dataset.password);

      if (dataset.expected === 'dashboard') {
        await expect(page).toHaveURL(/\/web\/index\.php\/dashboard\/index$/);
        await expect(
          page.getByRole('heading', { name: 'Dashboard', level: 6 }),
        ).toBeVisible();

        await dashboardPage.logout();
        await expect(page).toHaveURL(/\/web\/index\.php\/auth\/login$/);
        await expect(page.getByRole('textbox', { name: 'Username' })).toBeVisible();
      } else {
        await expect(loginPage.invalidCredentialsMessage()).toBeVisible();
      }
    });
  }
});
