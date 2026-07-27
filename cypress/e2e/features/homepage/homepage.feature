@smoke
Feature: Homepage
  The storefront homepage is the main entry point; its navigation and
  product grid must render for every visitor.

  Scenario: Header navigation shows the primary destinations
    Given I am on the homepage
    Then the top navigation is visible
    And the navigation contains the "Home" link
    And the navigation contains the "Categories" link
    And the navigation contains the "Contact" link

  Scenario: The product grid renders
    Given I am on the homepage
    Then at least 8 product cards are visible
