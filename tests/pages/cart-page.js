class CartPage {
  constructor(page) {
    this.page = page;
    this.grandTotal = page.getByText('Grand Total', { exact: true }).locator('..').getByText(/^\$\d/);
    this.productRows = page.getByText(/^x\d+$/).locator('xpath=../..');
  }

  productRow(productName) {
    return this.page.getByText(productName, { exact: true }).locator('xpath=../..');
  }

  productPrice(productName) {
    return this.productRow(productName).getByText(/^\$\d/).first();
  }

  productQuantity(productName) {
    return this.productRow(productName).getByText(/^x\d+$/);
  }

  productTotal(productName) {
    return this.productRow(productName).getByText(/^\$\d/).last();
  }

  async removeProduct(productName) {
    const row = this.productRow(productName);
    const removeButton = row.getByRole('button', { name: /Remove|Delete/i });
    if (await removeButton.count() === 0) {
      throw new Error(`No row-specific remove control is available for ${productName} in the cart.`);
    }
    await removeButton.click();
  }

  async returnToShopping() {
    await this.page.getByRole('button', { name: 'Back to Shopping' }).click();
  }
}

module.exports = { CartPage };
