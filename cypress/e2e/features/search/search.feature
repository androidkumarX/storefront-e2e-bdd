Feature: Catalog search
  Search is the highest-intent path to a product; results must be relevant
  and the empty state must be honest.

  @smoke
  Scenario: Searching for an existing product returns matching results
    Given I am on the homepage
    When I search for "pliers"
    Then at least 1 search result is shown
    And the results include a product named "Pliers"

  @regression
  Scenario: Searching for a nonsense term returns no products
    Given I am on the homepage
    When I search for "xyzzyplugh"
    Then no search results are shown

  @mobile
  Scenario: Search works on a mobile viewport
    Given I am using a mobile viewport
    And I am on the homepage
    When I search for "pliers"
    Then at least 1 search result is shown
