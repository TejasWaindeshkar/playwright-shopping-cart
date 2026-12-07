Feature: Shopping Cart Product Management
  As a customer
  I want to add and remove selected products
  So that I can manage the products I plan to purchase

  Scenario: Add one product and verify confirmation, cart count, and product details
    Given I start a fresh shopping session
    When I sign in with the demo credentials
    And I open the Shopping page
    Then the product list is visible and the cart count is 0
    When I add "Laptop" to the cart
    Then the add confirmation for "Laptop" is visible
    And the cart count is 1
    When I open the cart
    Then the cart contains "Laptop" with unit price "$1000.00", quantity "x1", and line total "$1000.00"
    And the grand total is "$1000.00"

  Scenario: Add the same product repeatedly and verify its quantity is aggregated
    Given I start a fresh shopping session
    When I sign in with the demo credentials
    And I open the Shopping page
    Then the product list is visible and the cart count is 0
    When I add "Laptop" to the cart 2 times
    Then the cart count is 2
    When I open the cart
    Then the cart contains "Laptop" with unit price "$1000.00", quantity "x2", and line total "$2000.00"
    And the grand total is "$2000.00"
    And the cart contains 1 distinct product rows

  Scenario: Add distinct products and verify cart count, names, prices, and totals
    Given I start a fresh shopping session
    When I sign in with the demo credentials
    And I open the Shopping page
    And I add the following products to the cart:
      | name   | quantity | unitPrice |
      | Laptop | 1        | $1000     |
      | Mango  | 1        | $1        |
    Then the cart count is 2
    When I open the cart
    Then the cart contains "Laptop" with unit price "$1000.00", quantity "x1", and line total "$1000.00"
    And the cart contains "Mango" with unit price "$1.00", quantity "x1", and line total "$1.00"
    And the grand total is "$1001.00"
    And the cart contains 2 distinct product rows

  Scenario: Prevent an unauthenticated user from reaching Shopping and adding products
    Given I start a fresh shopping session
    When I submit invalid sign-in credentials
    Then the invalid-sign-in error is visible
    And I remain on the sign-in page
    When I try to open Shopping without signing in
    Then I remain on the sign-in page
    And product add controls are not available

  Scenario: Remove a selected product from the Shopping page without affecting other cart items
    Given I start a fresh shopping session
    When I sign in with the demo credentials
    And I open the Shopping page
    And I add the following products to the cart:
      | name   | quantity | unitPrice |
      | Laptop | 1        | $1000     |
      | Mango  | 1        | $1        |
    Then the cart count is 2
    When I remove "Laptop" from the cart on the Shopping page
    Then the cart count is 1
    And "Laptop" is absent and "Mango" remains in the cart
    Then the cart contains "Mango" with unit price "$1.00", quantity "x1", and line total "$1.00"
    And the cart contains 1 distinct product rows

  Scenario: Remove one specific product from the cart and retain other products
    Given I start a fresh shopping session
    When I sign in with the demo credentials
    And I open the Shopping page
    And I add the following products to the cart:
      | name   | quantity | unitPrice |
      | Laptop | 1        | $1000     |
      | Mango  | 1        | $1        |
    When I open the cart
    Then the grand total is "$1001.00"
    When I remove "Mango" from the cart
    Then the cart count is 1
    And the grand total is "$1000.00"
    And "Mango" is absent and "Laptop" remains in the cart
    When I return to Shopping and reopen the cart
    Then the cart contains "Laptop" with unit price "$1000.00", quantity "x1", and line total "$1000.00"
    And the cart contains 1 distinct product rows
