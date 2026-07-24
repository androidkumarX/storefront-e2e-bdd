Feature: Catalog search
  Search is the highest-intent path to a product; results must be relevant
  and the empty state must be honest.

  @smoke
  Scenario: Searching for an existing product returns results
    Given I am on the homepage
    When I search for "jacket"
    Then the search results page shows results for "jacket"
    And every result card shows a name and a price

  @regression
  Scenario: Searching for a nonsense term shows the empty state
    Given I am on the homepage
    When I search for "xyzzyplugh"
    Then the search empty state is shown

  @mobile
  Scenario: Search works on a mobile viewport
    Given I am using a mobile viewport
    And I am on the homepage
    When I search for "jacket"
    Then the search results page shows results for "jacket"
