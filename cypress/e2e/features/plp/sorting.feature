@regression
Feature: Product listing - sorting
  Price sorting is the core promise of any product listing; the order
  shown must match the order claimed.

  Scenario: Sorting a category by price orders products cheapest first
    Given I am on the "Men Tops" listing page
    When I sort the listing by "Price"
    Then the visible product prices are in ascending order

  Scenario: Sorting by product name orders products alphabetically
    Given I am on the "Men Tops" listing page
    When I sort the listing by "Product Name"
    Then the visible product names are in alphabetical order
