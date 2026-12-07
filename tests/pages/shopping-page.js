class ShoppingPage {
  constructor(page) {
    this.page = page;
    this.productsHeading = page.getByRole('heading', { name: 'Products' });
    this.checkoutButton = page.getByRole('button', { name: /Checkout Items:/ });
    this.productAddButtons = page.getByRole('button', { name: /Add to Cart/ });
  }

  get cartCount() {
    return this.checkoutButton.getByText(/^\d+$/);
  }

  productCard(productName) {
    return this.page.getByRole('img', { name: productName }).locator('xpath=../..');
  }

  productPrice(productName) {
    return this.productCard(productName).getByText(/^\$\d/).first();
  }

  productAddButton(productName) {
    return this.productCard(productName).getByRole('button', { name: /Add to Cart/ });
  }

  productRemoveButton(productName) {
    return this.productCard(productName).getByRole('button', { name: /Remove( from Cart)?/i });
  }

  successConfirmation(productName) {
    return this.page.getByRole('status').filter({ hasText: productName });
  }

  async openFromNavigation() {
    await this.page.getByRole('link', { name: 'Shopping' }).click();
  }

  async addProduct(productName) {
    await this.productAddButton(productName).click();
  }

  async openCart() {
    await this.checkoutButton.click();
  }

  async removeProductFromShopping(productName) {
    const removeButton = this.productRemoveButton(productName);
    if (await removeButton.count() === 0) {
      throw new Error(`No product-specific remove control is available for ${productName} on Shopping.`);
    }
    await removeButton.click();
  }
}

module.exports = { ShoppingPage };
