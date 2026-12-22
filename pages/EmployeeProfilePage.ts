import { Page } from '@playwright/test';

export class EmployeeProfilePage {
  constructor(private readonly page: Page) {}

  async waitForProfile(): Promise<void> {
    await this.page.getByRole('heading', { name: 'Personal Details', level: 6 }).waitFor({
      state: 'visible',
    });
  }
}
