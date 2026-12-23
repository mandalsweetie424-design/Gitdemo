const { expect } = require('@playwright/test');

class ProductPage {
  constructor(page) {
    this.page = page;
    this.productsTitle = page.getByText('Products', { exact: true });
    this.inventoryItems = page.locator('.inventory_item');
  }

  async verifyProductsAreDisplayed() {
    await expect(this.page).toHaveURL('https://www.saucedemo.com/inventory.html');
    await expect(this.productsTitle).toBeVisible();
    await expect(this.inventoryItems).toHaveCount(6);
  }
}

module.exports = { ProductPage };
