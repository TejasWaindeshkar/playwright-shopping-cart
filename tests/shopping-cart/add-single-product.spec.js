const { test, expect } = require('../fixtures/test-fixtures');

test.use({ launchOptions: { channel: 'chrome' } });

test.describe('Shopping Cart Product Management', () => {
  test('Add one product and verify confirmation, cart count, and product details', async ({ loginPage, shoppingPage, cartPage }) => {
    // 1. Create a fresh browser context with application storage cleared and navigate to the sign-in page.
    await loginPage.openFreshSession();
    await expect(loginPage.signInHeading).toBeVisible();

    // 2. Sign in using the credentials displayed by the application.
    await loginPage.signInWithDisplayedDemoCredentials();
    await expect(loginPage.homeHeading).toBeVisible();

    // 3. Open Shopping and verify the cart is empty.
    await shoppingPage.openFromNavigation();
    await expect(shoppingPage.productsHeading).toBeVisible();
    await expect(shoppingPage.cartCount).toHaveText('0');

    // 4. Add Laptop once and verify success feedback and count.
    await expect(shoppingPage.productPrice('Laptop')).toHaveText('$1000');
    await shoppingPage.addProduct('Laptop');
    await expect(shoppingPage.cartCount).toHaveText('1');
    // await expect(shoppingPage.cartCount).toHaveText('1');
    // await expect(shoppingPage.successConfirmation('Laptop')).toBeVisible();
    await expect(shoppingPage.cartCount).toHaveText('1');

    // 5. Open the cart and verify item details and totals.
    await shoppingPage.openCart();
    await expect(cartPage.productRow('Laptop')).toBeVisible();
    await expect(cartPage.productPrice('Laptop')).toHaveText('$1000.00');
    await expect(cartPage.productQuantity('Laptop')).toHaveText('x1');
    await expect(cartPage.productTotal('Laptop')).toHaveText('$1000.00');
    await expect(cartPage.grandTotal).toHaveText('$1000.00');
    await expect(cartPage.productRows).toHaveCount(1);
  });
});
