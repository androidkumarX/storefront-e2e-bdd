@smoke
Feature: Homepage
  The storefront homepage is the main entry point; its navigation and
  merchandised sections must render for every visitor.

  Scenario: Top navigation shows the catalog categories
    Given I am on the homepage
    Then the top navigation is visible
    And the navigation contains the "Women" category
    And the navigation contains the "Men" category
    And the navigation contains the "Gear" category

  Scenario: Merchandised products render on the homepage
    Given I am on the homepage
    Then at least 4 product cards are visible
