@smoke
Feature: Product detail page
  The product page is where the buying decision happens; name, price,
  availability, and the add-to-cart action must all be present.

  Scenario: Opening a product from a listing shows its full detail
    Given I am on the "Men Tops" listing page
    When I open the first product in the listing
    Then the product title is visible
    And the product price is visible
    And the product availability is shown
    And the add to cart button is visible
