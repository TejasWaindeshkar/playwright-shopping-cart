# Shopping Cart - Add and Remove Products Test Plan

## Application Overview

Test the Scripted QA Shopping page at https://www.scriptedqa.com/, reached through the displayed demo sign-in flow. The Shopping page lists product cards with category, name, price, and Add to Cart buttons, plus a Checkout Items count; the cart view displays item, price, quantity, line total, grand total, Clear Cart, and Back to Shopping. Validate adding products, duplicate-product quantity aggregation, cart count, confirmation feedback, and removal of selected items from both Shopping and cart views. Run each scenario independently in a fresh browser context with application storage cleared and an empty cart. At login, use only demo credentials displayed by the application. Observation: the current Shopping page shows Add to Cart controls but no remove control; the current cart shows Clear Cart but no row-level remove control. The two removal cases are intended feature checks and must be reported as failed if no item-specific removal action is available; clearing the whole cart is not an acceptable substitute.

## Test Scenarios

### 1. Shopping Cart Product Management

**Seed:** `tests/seed.spec.ts`

#### 1.1. Add one product and verify confirmation, cart count, and product details

**File:** `tests/shopping-cart/add-single-product.spec.ts`

**Steps:**
  1. Create a fresh browser context with application storage cleared and navigate to https://www.scriptedqa.com/.
    - expect: The sign-in page is displayed and no prior session or cart state is reused.
  2. Read the demo username and password displayed on the login page, enter them, and submit Sign In.
    - expect: Sign-in succeeds and the authenticated home page is displayed.
  3. Open Shopping from the Categories navigation.
    - expect: The Products page is displayed and Checkout Items shows 0.
  4. Locate the Laptop product card and verify its displayed price is $1000. Click its Add to Cart button once.
    - expect: A visible success confirmation is shown for the added product, as required by AC5.
    - expect: The cart count changes from 0 to 1.
    - expect: The Laptop add button reflects one unit if the UI exposes a quantity in its label.
  5. Click Checkout Items to open the cart.
    - expect: The cart contains one Laptop line with unit price $1000.00 and quantity x1.
    - expect: The Laptop line total and grand total are both $1000.00.
    - expect: No unrelated product is present.

#### 1.2. Add the same product repeatedly and verify its quantity is aggregated

**File:** `tests/shopping-cart/add-same-product-multiple-times.spec.ts`

**Steps:**
  1. Start a fresh browser context with cleared application storage and an empty cart, sign in using credentials displayed on the login page, and open Shopping.
    - expect: The Products page is displayed and Checkout Items shows 0.
  2. Click the Laptop Add to Cart button twice.
    - expect: Each successful addition shows an appropriate success confirmation.
    - expect: The cart count reaches 2, reflecting two units rather than two distinct products.
    - expect: The Laptop add button indicates quantity 2 if the UI exposes the quantity in its label.
  3. Open the cart using Checkout Items.
    - expect: Exactly one Laptop line is present with unit price $1000.00 and quantity x2.
    - expect: The Laptop line total and grand total are $2000.00.
    - expect: The item has not been represented as two separate duplicate rows.

#### 1.3. Add distinct products and verify cart count, names, prices, and totals

**File:** `tests/shopping-cart/add-multiple-distinct-products.spec.ts`

**Steps:**
  1. Start a fresh browser context with cleared application storage and an empty cart, sign in using credentials displayed on the login page, and open Shopping.
    - expect: The Products page is displayed and Checkout Items shows 0.
  2. Add Laptop ($1000) once, then add Mango ($1) once from its product card.
    - expect: A success confirmation is shown for each successful addition.
    - expect: Checkout Items shows 2, representing the total number of units.
    - expect: The selected products remain distinguishable in the cart.
  3. Open the cart using Checkout Items.
    - expect: The cart contains Laptop at $1000.00 with quantity x1 and Mango at $1.00 with quantity x1.
    - expect: Each line total is correct and the grand total is $1001.00.
    - expect: No unselected products appear.

#### 1.4. Prevent an unauthenticated user from reaching Shopping and adding products

**File:** `tests/shopping-cart/reject-invalid-sign-in-for-shopping.spec.ts`

**Steps:**
  1. Create a fresh browser context with cleared application storage and navigate to https://www.scriptedqa.com/.
    - expect: The sign-in page is displayed with no authenticated session.
  2. Enter an invalid username and password and submit Sign In.
    - expect: Authentication is rejected with visible error feedback.
    - expect: The user remains on the sign-in page and does not reach the authenticated home or Shopping page.
  3. Attempt to navigate directly to https://www.scriptedqa.com/shopping.
    - expect: The application continues to require authentication and does not expose product Add to Cart controls to the unauthenticated user.

#### 1.5. Remove a selected product from the Shopping page without affecting other cart items

**File:** `tests/shopping-cart/remove-product-from-shopping.spec.ts`

**Steps:**
  1. Start a fresh browser context with cleared application storage, sign in using credentials displayed on the login page, and open Shopping.
    - expect: The Products page is displayed and the cart count is 0.
  2. Add Laptop once and Mango once. Confirm Checkout Items shows 2.
    - expect: Both products are in the cart and can be individually identified in the Shopping product list.
  3. On the Shopping page, locate the Laptop product card and use its product-specific Remove from Cart control. Do not use a whole-cart clear action.
    - expect: A product-specific removal control is available for Laptop. If no such control exists, mark this case FAIL: selected-product removal is unavailable from the Shopping page.
    - expect: Laptop is removed from the cart and the count decreases by one to 1.
    - expect: Mango remains selected and its quantity remains 1.
    - expect: Any removal confirmation or feedback is displayed if provided by the application.
  4. Open Checkout Items to verify the resulting cart.
    - expect: The cart contains Mango only, with the correct name, unit price, quantity, and total.
    - expect: Laptop is absent and the cart count matches the remaining one unit.

#### 1.6. Remove one specific product from the cart and retain other products

**File:** `tests/shopping-cart/remove-specific-product-from-cart.spec.ts`

**Steps:**
  1. Start a fresh browser context with cleared application storage, sign in using credentials displayed on the login page, and open Shopping.
    - expect: The Products page is displayed and the cart count is 0.
  2. Add Laptop once and Mango once, then open Checkout Items to display the cart.
    - expect: The cart shows separate Laptop and Mango rows, each with quantity x1, and the expected grand total of $1001.00.
  3. Use the row-specific Remove/Delete control on the Mango row. Do not use Clear Cart.
    - expect: A row-specific removal action is available for Mango. If no such control exists, mark this case FAIL: item-level cart removal is unavailable; Clear Cart does not satisfy this requirement.
    - expect: Mango is removed while Laptop remains with quantity x1 and line total $1000.00.
    - expect: The cart count decreases from 2 to 1 and the grand total becomes $1000.00.
    - expect: Any removal confirmation or feedback is displayed if provided by the application.
  4. Return to Shopping and reopen the cart if needed to verify state consistency.
    - expect: Mango remains absent after navigating between Shopping and cart.
    - expect: Laptop remains present and unchanged.
    - expect: Cart count and totals remain consistent.
