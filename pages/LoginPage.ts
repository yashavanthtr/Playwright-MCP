import { Page } from '@playwright/test';

export class LoginPage {
  constructor(private readonly page: Page) {}

  async goto(): Promise<void> {
    await this.page.goto(
      'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login',
      { waitUntil: 'domcontentloaded' },
    );
  }

  async login(username: string, password: string): Promise<void> {
    await this.page.getByRole('textbox', { name: 'Username' }).fill(username, { force: true });
    await this.page.getByRole('textbox', { name: 'Password' }).fill(password, { force: true });
    await this.page.getByRole('button', { name: 'Login' }).click();
  }

  invalidCredentialsMessage() {
    return this.page.getByText('Invalid credentials', { exact: true });
  }
}
