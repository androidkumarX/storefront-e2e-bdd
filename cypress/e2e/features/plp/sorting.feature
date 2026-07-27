@regression
Feature: Product listing - sorting
  Price sorting is the core promise of any product listing; the order
  shown must match the order claimed.

  Scenario: Sorting by price orders products cheapest first
    Given I am on the homepage
    When I sort the listing by "Price (Low - High)"
    Then the visible product prices are in ascending order

  Scenario: Sorting by name orders products alphabetically
    Given I am on the homepage
    When I sort the listing by "Name (A - Z)"
    Then the visible product names are in alphabetical order
