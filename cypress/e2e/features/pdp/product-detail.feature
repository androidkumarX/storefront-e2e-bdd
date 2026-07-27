@smoke
Feature: Product detail page
  The product page is where the buying decision happens; name, price,
  and the add-to-cart action must all be present.

  Scenario: Opening a product from the grid shows its full detail
    Given I am on the homepage
    When I open the first product in the listing
    Then the product title is visible
    And the product price is visible
    And the add to cart button is visible
