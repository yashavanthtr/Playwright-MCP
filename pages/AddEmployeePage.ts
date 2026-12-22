import { Page } from '@playwright/test';

export class AddEmployeePage {
  constructor(private readonly page: Page) {}

  async addEmployee(firstName: string, lastName: string, employeeId: string): Promise<void> {
    await this.page.getByRole('textbox', { name: 'First Name' }).fill(firstName);
    await this.page.getByRole('textbox', { name: 'Last Name' }).fill(lastName);
    await this.page.getByRole('textbox', { name: '', exact: true }).fill(employeeId);
    const saveButton = this.page.getByRole('button', { name: 'Save' });
    await saveButton.waitFor({ state: 'visible' });
    await Promise.all([
      this.page.waitForURL(/\/pim\/viewPersonalDetails\/empNumber\/\d+/),
      saveButton.click(),
    ]);
  }
}
