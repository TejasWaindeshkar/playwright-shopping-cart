const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');
const { LoginPage } = require('../pages/login-page');
const { ShoppingPage } = require('../pages/shopping-page');
const { CartPage } = require('../pages/cart-page');
const { products: productCatalog } = require('../utils/shopping-test-data');
const { addProductToSelection, calculateGrandTotal } = require('../utils/cart-calculations');

function recordAddedProduct(world, productName, quantity = 1) {
  const product = productCatalog[productName];
  if (!product) {
    throw new Error(`No product test data is configured for ${productName}.`);
  }
  addProductToSelection(world.selectedProducts, productName, quantity, product.formattedPrice);
}

Given('I start a fresh shopping session', async function () {
  this.loginPage = new LoginPage(this.page);
  this.shoppingPage = new ShoppingPage(this.page);
  this.cartPage = new CartPage(this.page);
  this.selectedProducts = new Map();
  await this.loginPage.openFreshSession();
  await expect(this.loginPage.signInHeading).toBeVisible();
});

When('I sign in with the demo credentials', async function () {
  await this.loginPage.signInWithDisplayedDemoCredentials();
  await expect(this.loginPage.homeHeading).toBeVisible();
});

When('I open the Shopping page', async function () {
  await this.shoppingPage.openFromNavigation();
});

Then('the product list is visible and the cart count is {int}', async function (count) {
  await expect(this.shoppingPage.productsHeading).toBeVisible();
  await expect(this.shoppingPage.cartCount).toHaveText(String(count));
});

When('I add {string} to the cart', async function (productName) {
  await this.shoppingPage.addProduct(productName);
  recordAddedProduct(this, productName);
});

When('I add {string} to the cart {int} times', async function (productName, quantity) {
  for (let index = 0; index < quantity; index += 1) {
    await this.shoppingPage.addProduct(productName);
  }
  recordAddedProduct(this, productName, quantity);
});

When('I add the following products to the cart:', async function (table) {
  for (const product of table.hashes()) {
    const testData = productCatalog[product.name];
    if (!testData || product.unitPrice !== testData.unitPrice) {
      throw new Error(`The feature data for ${product.name} does not match configured product test data.`);
    }
    await expect(this.shoppingPage.productPrice(product.name)).toHaveText(product.unitPrice);
    for (let index = 0; index < Number(product.quantity); index += 1) {
      await this.shoppingPage.addProduct(product.name);
    }
    recordAddedProduct(this, product.name, Number(product.quantity));
  }
});

Then('the add confirmation for {string} is visible', async function (productName) {
  await expect(this.shoppingPage.successConfirmation(productName)).toBeVisible();
});

Then('the cart count is {int}', async function (count) {
  if (this.page.url().endsWith('/cart')) {
    await expect(this.cartPage.productRows).toHaveCount(count);
    return;
  }
  await expect(this.shoppingPage.cartCount).toHaveText(String(count));
});

When('I open the cart', async function () {
  await this.shoppingPage.openCart();
});

Then('the cart contains {string} with unit price {string}, quantity {string}, and line total {string}', async function (productName, unitPrice, quantity, lineTotal) {
  await expect(this.cartPage.productRow(productName)).toBeVisible();
  await expect(this.cartPage.productPrice(productName)).toHaveText(unitPrice);
  await expect(this.cartPage.productQuantity(productName)).toHaveText(quantity);
  await expect(this.cartPage.productTotal(productName)).toHaveText(lineTotal);
});

Then('the grand total is {string}', async function (total) {
  expect(calculateGrandTotal(this.selectedProducts)).toBe(total);
  await expect(this.cartPage.grandTotal).toHaveText(total);
});

Then('the cart contains {int} distinct product rows', async function (count) {
  await expect(this.cartPage.productRows).toHaveCount(count);
});

When('I submit invalid sign-in credentials', async function () {
  await this.loginPage.submitInvalidCredentials();
});

Then('the invalid-sign-in error is visible', async function () {
  await expect(this.loginPage.loginError).toBeVisible();
});

Then('I remain on the sign-in page', async function () {
  await expect(this.loginPage.signInHeading).toBeVisible();
});

When('I try to open Shopping without signing in', async function () {
  await this.loginPage.attemptDirectShoppingNavigation();
});

Then('product add controls are not available', async function () {
  await expect(this.shoppingPage.productAddButtons).toHaveCount(0);
});

When('I remove {string} from the cart on the Shopping page', async function (productName) {
  await this.shoppingPage.removeProductFromShopping(productName);
  this.selectedProducts.delete(productName);
});

Then('{string} is absent and {string} remains in the cart', async function (removedName, retainedName) {
  if (!this.page.url().endsWith('/cart')) {
    await this.shoppingPage.openCart();
  }
  await expect(this.cartPage.productRow(removedName)).toHaveCount(0);
  await expect(this.cartPage.productRow(retainedName)).toBeVisible();
});

When('I remove {string} from the cart', async function (productName) {
  await this.cartPage.removeProduct(productName);
  this.selectedProducts.delete(productName);
});

When('I return to Shopping and reopen the cart', async function () {
  await this.cartPage.returnToShopping();
  await this.shoppingPage.openCart();
});
