import { Page } from '@playwright/test';

export class PimPage {
  constructor(private readonly page: Page) {}

  async openAddEmployee(): Promise<void> {
    await this.page.getByRole('link', { name: 'Add Employee' }).click();
  }
}
