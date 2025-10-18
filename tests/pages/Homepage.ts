
import { Page } from '@playwright/test';

export class Homepage {
  private page: Page;
  private product: string;

  constructor(page: Page) {
    this.page = page;
    this.product = "(//a[@href='prod.html?idp_=3'])[2]";
  }

  async homepage(): Promise<void> {
    // You can also use `getByRole` if applicable
    // await this.page.getByRole('link', { name: 'Iphone 6 32gb' }).click();

    await this.page.locator(this.product).click();
  }
}