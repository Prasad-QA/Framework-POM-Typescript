import { Page, Dialog } from '@playwright/test';

export class CartPage {
  private page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async addCart(): Promise<void> {
    await this.page.getByText('Add to cart ').click();

    this.page.on('dialog', (dialog: Dialog) => dialog.accept());

    await this.page.getByRole('link', { name: 'Home' }).click();
    await this.page.getByRole('link', { name: 'Cart' }).click();
  }
}